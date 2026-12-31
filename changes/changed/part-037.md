# Changed — Bundle Modifications Report (Part 037 / 104)

- **Updated at**: `2027-01-01T00:49 JST`
- **Part**: `37 / 104` (**274** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 036](part-036.md) · [Part 038 →](part-038.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/334.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/334.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae)

#### 21. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1327-L1336` → after: `L668-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L668-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L668-L670) · [Before (L1327-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L1327-L1336)

```diff
-       this.options = Wx({
-         vy: 65536,
-         windowBits: 15,
-         to: ""
-       }, mm || {});
-       const xm = this.options;
-       xm.raw && xm.windowBits >= 0 && xm.windowBits < 16 && (xm.windowBits = -xm.windowBits, 0 === xm.windowBits && (xm.windowBits = -15)), !(xm.windowBits >= 0 && xm.windowBits < 16) || mm && mm.windowBits || (xm.windowBits += 32), xm.windowBits > 15 && xm.windowBits < 48 && 0 = … [truncated]
-       let Qm = WQ.inflateInit2(this.strm, xm.windowBits);
-       if (Qm !== CQ) throw new Error(jm[Qm]);
-       if (this.header = new jQ, WQ.inflateGetHeader(this.strm, this.header), xm.dictionary && ("string" === typeof xm.dictionary ? xm.dictionary = Lx(xm.dictionary) : "[object ArrayBuffer]" === qQ.call(xm.dictionary) && (xm.dictionary = new Uint8Array(xm.dictionary)), xm.raw && ( … [truncated]
+       const pU = sp(UU),
+         aU = hp(UU.heading);
+       return [pU, aU, qp(pU, aU)]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1340-L1342` → after: `L674-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L674-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L674-L678) · [Before (L1340-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L1340-L1342)

```diff
-       const Qm = new aa(xm);
-       if (Qm.push(mm), Qm.err) throw Qm.DK || jm[Qm.err];
-       return Qm.result
+       const aU = Tp(Tp(fp([Math.sin(UU.heading), 0, Math.cos(UU.heading)], pU.forward), fp(hp(UU.heading), pU.right)), [0, pU.up, 0]);
+       return {
+         ...UU,
+         position: Tp(UU.position, aU)
+       }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1344-L1368` → after: `L680-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L680-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L680-L687) · [Before (L1344-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L1344-L1368)

```diff
-     aa.prototype.push = function(mm, xm) {
-       const Qm = this.strm,
-         am = this.options.vy,
-         Xm = this.options.dictionary;
-       let Om, nm, gm;
-       if (this.ended) return !1;
-       for (nm = xm === ~~xm ? xm : !0 === xm ? LQ : zQ, "[object ArrayBuffer]" === qQ.call(mm) ? Qm.input = new Uint8Array(mm) : Qm.input = mm, Qm.next_in = 0, Qm.avail_in = Qm.input.length;;) {
-         for (0 === Qm.avail_out && (Qm.output = new Uint8Array(am), Qm.next_out = 0, Qm.avail_out = am), Om = WQ.inflate(Qm, nm), Om === HQ && Xm && (Om = WQ.inflateSetDictionary(Qm, Xm), Om === CQ ? Om = WQ.inflate(Qm, nm) : Om === xa && (Om = HQ)); Qm.avail_in > 0 && Om === RQ  … [truncated]
-         switch (Om) {
-           case ma:
-           case xa:
-           case HQ:
-           case Qa:
-             return this.onEnd(Om), this.ended = !0, !1
-         }
-         if (gm = Qm.avail_out, Qm.next_out && (0 === Qm.avail_out || Om === RQ))
- ... (9 more removed lines; see GitHub link above)
+ 
+     function rp(UU, pU, aU, EU) {
+       let cU = 0,
+         XU = 1 / 0;
+       for (const vU of [0, 1, 2]) {
+         if (0 === pU[vU]) {
+           if (UU[vU] < 0 || UU[vU] > aU[vU]) return null;
+           continue
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1371-L1407` → after: `L693-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L693-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/334.js#L693-L708) · [Before (L1371-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/334.js#L1371-L1407)

```diff
-       return !0
-     }, aa.prototype.onData = function(mm) {
-       this.chunks.push(mm)
-     }, aa.prototype.onEnd = function(mm) {
-       mm === CQ && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = jx(this.chunks)), this.chunks = [], this.err = mm, this.DK = this.strm.DK
-     };
-     var Oa = {
-       Inflate: aa,
-       inflate: Xa,
-       inflateRaw: function(mm, xm) {
-         return (xm = xm || {}).raw = !0, Xa(mm, xm)
-       },
-       ungzip: Xa,
-       constants: qm
-     };
-     const {
- ... (21 more removed lines; see GitHub link above)
+       if (cU > XU) return null;
+       const dU = [0, 1, 2].map((EU => Math.min(aU[EU] - 1, Math.max(0, Math.floor(UU[EU] + pU[EU] * cU))))),
+         HU = [0, 1, 2].map((UU => Math.sign(pU[UU]))),
+         sU = [0, 1, 2].map((aU => {
+           if (0 === HU[aU]) return 1 / 0;
+           return ((HU[aU] > 0 ? dU[aU] + 1 : dU[aU]) - UU[aU]) / pU[aU]
+         })),
+         hU = [0, 1, 2].map((UU => 0 === HU[UU] ? 1 / 0 : Math.abs(1 / pU[UU])));
+       let DU = null;
+       for (;;) {
+         const UU = EU(dU[0], dU[1], dU[2]);
+         if (UU >= 1) return dU;
+         UU > 0 && (DU = [dU[0], dU[1], dU[2]]);
+         const pU = sU[0] < sU[1] ? sU[0] < sU[2] ? 0 : 2 : sU[1] < sU[2] ? 1 : 2;
+         if (sU[pU] > XU) return DU;
+         if (dU[pU] += HU[pU], sU[pU] += hU[pU], dU[pU] < 0 || dU[pU] >= aU[pU]) return DU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/335.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/335.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L4` → after: `L4-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L4-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/335.js#L4-L180) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/335.js#L4)

```diff
-   43160: (mm, xm, Qm) => {
+   44990: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => EU,
+       d: () => cU
+     });
+     const EU = "The world isn't loaded, so no blocks can be seen.",
+       cU = "The world isn't loaded, so nothing in it can be seen."
+   },
+   43628: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => WU,
+       f: () => fU
+     });
+     var EU = aU(4892),
+       cU = aU(2010),
+       XU = aU(76),
+ ... (161 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L6-L17` → after: `L182-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L182-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/335.js#L182-L1218) · [Before (L6-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/335.js#L6-L17)

```diff
-       default: () => Dm
-     });
-     Qm(43151);
-     var am = Qm(54),
-       Xm = Qm(2045),
-       Om = Qm(1469),
-       nm = Qm(1805),
-       gm = Qm(1460),
-       Ym = Qm(7894),
-       cm = Qm(2007),
-       Km = Qm(1523);
-     let ym;
+       startWasmPadGameplay: () => ha
+     });
+     var EU = aU(13978);
+     var cU = aU(31),
+       XU = aU(13878),
+       dU = aU(13888),
+       HU = aU(13233),
+       sU = aU(13268),
+       hU = aU(13248),
+       DU = aU(13205);
+     const vU = function(UU, pU) {
+       let {
+         yawBoost: aU = 1,
+         aiming: EU = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const cU = (0, DU.h)((0, DU.l)(UU, pU.lookDeadzone), pU.lookCurve),
+ ... (1021 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L21` → after: `L1222-L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1222-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/335.js#L1222-L1295) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/335.js#L21)

```diff
-       void 0 === ym && (ym = null !== (mm = window.bloxdGiftCardCode) && void 0 !== mm ? mm : null, delete window.bloxdGiftCardCode);
+       null === (UU = EU) || void 0 === UU || UU()
+     }
+   },
+   44930: (UU, pU, aU) => {
+     aU.d(pU, {
+       A: () => lU,
+       B: () => YU,
+       F: () => PU,
+       H: () => RU,
+       L: () => qU,
+       O: () => ZU,
+       S: () => TU,
+       T: () => fU,
+       X: () => VU,
+       _: () => FU,
+       c: () => cU,
+ ... (58 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L25-L26` → after: `L1301-L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1301-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/335.js#L1301-L1341) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/335.js#L25-L26)

```diff
-     function Fm() {
-       ym = null
+     function hU(UU) {
+       return UU
+     }
+     let DU;
+ 
+     function vU(UU) {
+       return null === UU || "object" !== typeof UU ? UU : [dU(UU.policy), dU(UU.WH)]
+     }
+ 
+     function AU(UU) {
+       return null === UU || "object" !== typeof UU ? UU : [XU(UU.Md, hU), XU(UU.pH, hU)]
+     }
+ 
+     function nU(UU) {
+       return null === (pU = UU) || "object" !== typeof pU ? pU : [dU(pU.KH), dU(pU.VH)];
+       var pU
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L28-L29` → after: `L1343-L1468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1343-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/335.js#L1343-L1468) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/335.js#L28-L29)

```diff
-     var bm = Qm(39589),
-       Vm = Qm(1375);
+ 
+     function rU(UU) {
+       return null === (pU = UU) || "object" !== typeof pU ? pU : [dU(pU.rX), dU(pU.TX)];
+       var pU
+     }
+ 
+     function TU(UU) {
+       return null === (pU = UU) || "object" !== typeof pU ? pU : [dU(pU.rs)];
+       var pU
+     }
+ 
+     function fU(UU) {
+       return dU(UU)
+     }
+ 
+     function WU(UU) {
+ ... (110 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L32-L56` → after: `L1471-L1501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1471-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/335.js#L1471-L1501) · [Before (L32-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/335.js#L32-L56)

```diff
-       const {
-         t: mm
-       } = (0, Om.A)(), [xm] = (0, am.useState)(em);
-       return (0, am.useEffect)((() => Fm), []), (0, Vm.jsxs)(Ym.d, {
-         children: [(0, Vm.jsxs)("main", {
-           className: "GiftCardPageBody GiftCardRedeemPage",
-           children: [(0, Vm.jsx)("header", {
-             className: "GiftCardPageHeader",
-             children: (0, Vm.jsx)("h1", {
-               className: "FullyFancyText",
-               children: mm("giftCard:heading")
-             })
-           }), (0, Vm.jsx)(Km.e, {
-             level: 2,
-             surface: "panel",
-             className: "GiftCardRedeemPanel",
- ... (9 more removed lines; see GitHub link above)
+       if (null !== XU) return XU;
+       const UU = [],
+         pU = [],
+         aU = [],
+         dU = [];
+       for (const XU of Object.keys(cU.p))(0, EU.e)(XU) ? UU.push(XU) : (0, EU.h)(XU) && pU.push(XU), (0, EU.g)(XU) && aU.push(XU), (XU.includes(" Bed Head") || XU.includes(" Strongbed Head")) && dU.push(XU);
+       return XU = {
+         leafBeds: UU,
+         woolBeds: pU,
+         strongBeds: aU,
+         beds: [...UU, ...pU, ...aU],
+         bedHeads: dU
+       }, XU
+     }
+     const HU = {
+       get leafBeds() {
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L59` → after: `L1504-L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L1504-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/335.js#L1504-L1536) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/335.js#L59)

```diff
-   43151: () => {}
+   43636: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => dU,
+       h: () => cU,
+       k: () => sU,
+       m: () => XU,
+       o: () => hU,
+       r: () => EU,
+       u: () => HU
+     });
+     let EU = function(UU) {
+         return UU[UU.DEFAULT = 0] = "DEFAULT", UU[UU.BOAT = 1] = "BOAT", UU[UU.GLIDER = 2] = "GLIDER", UU[UU.BALLOON = 3] = "BALLOON", UU[UU.SLEEPING = 4] = "SLEEPING", UU[UU.RIDING_MOB = 5] = "RIDING_MOB", UU[UU.CAR = 6] = "CAR", UU[UU.HOVERCRAFT = 7] = "HOVERCRAFT", UU
+       }({}),
+       cU = function(UU) {
+         return UU[UU.WOOD = 0] = "WOOD", UU[UU.OBSIDIAN = 1] = "OBSIDIAN", UU[UU.SPEED = 2] = "SPEED", UU
+       }({}),
+ ... (17 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/336.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/336.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L4)

```diff
-   43276: (mm, xm, Qm) => {
+   43656: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L6)

```diff
-       d: () => cm
+       c: () => lE,
+       ungzip: () => qE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L12-L18` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L11-L12) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L12-L18)

```diff
-       return new Promise(((xm, Qm) => {
-         mm.onsuccess = () => {
-           xm(mm.result)
-         }, mm.onerror = () => {
-           Qm(mm.error)
-         }
-       }))
+       let pU = UU.length;
+       for (; --pU >= 0;) UU[pU] = 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L21-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L34-L35) · [Before (L21-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L21-L35)

```diff
-     function nm(mm) {
-       return new Promise(((xm, Qm) => {
-         mm.oncomplete = () => {
-           xm()
-         }, mm.onerror = () => {
-           Qm(mm.error)
-         }, mm.onabort = () => {
-           var xm;
-           Qm(null !== (xm = mm.error) && void 0 !== xm ? xm : new Error("IndexedDB transaction aborted"))
-         }
-       }))
-     }
- 
-     function gm(mm) {
-       return IDBKeyRange.bound([mm], [mm, []])
+     function CU(UU, pU, aU, EU, cU) {
+       this.static_tree = UU, this.extra_bits = pU, this.extra_base = aU, this.elems = EU, this.max_length = cU, this.has_stree = UU && UU.length
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L39` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L40) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L39)

```diff
-       return IDBKeyRange.bound([mm, xm], [mm, xm, []])
+       this.dyn_tree = UU, this.max_code = 0, this.stat_desc = pU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L41-L52` → after: `L42-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L42-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L42-L80) · [Before (L41-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L41-L52)

```diff
-     class cm {
-       constructor() {
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
-       }
-       get working() {
-         return !this.failed
-       }
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
+     EU(bU);
+     const qU = UU => UU < 256 ? MU[UU] : MU[256 + (UU >>> 7)],
+       lU = (UU, pU) => {
+         UU.pending_buf[UU.pending++] = 255 & pU, UU.pending_buf[UU.pending++] = pU >>> 8 & 255
+       },
+       RU = (UU, pU, aU) => {
+         UU.bi_valid > 16 - aU ? (UU.bi_buf |= pU << UU.bi_valid & 65535, lU(UU, UU.bi_buf), UU.bi_buf = pU >> 16 - UU.bi_valid, UU.bi_valid += aU - 16) : (UU.bi_buf |= pU << UU.bi_valid & 65535, UU.bi_valid += aU)
+       },
+       FU = (UU, pU, aU) => {
+         RU(UU, aU[2 * pU], aU[2 * pU + 1])
+       },
+       PU = (UU, pU) => {
+         let aU = 0;
+         do {
+           aU |= 1 & UU, UU >>>= 1, aU <<= 1
+         } while (--pU > 0);
+ ... (23 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L54-L83` → after: `L82-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L82-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L82-L177) · [Before (L54-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L54-L83)

```diff
-       }
-       putRecording(mm) {
-         this.write(["recordings"], (xm => {
-           xm.objectStore("recordings").put(mm)
-         }))
-       }
-       putVideoSequence(mm, xm, Qm) {
-         this.write(["recordings", "videoSequences"], (am => {
-           am.objectStore("recordings").put(mm), am.objectStore("videoSequences").put({
-             recordingId: mm.recordingId,
-             segmentId: xm,
-             sequence: Qm
-           })
-         }))
-       }
-       appendVideo(mm, xm) {
- ... (14 more removed lines; see GitHub link above)
+       },
+       xU = (UU, pU, aU) => {
+         const EU = new Array(16);
+         let cU, XU, dU = 0;
+         for (cU = 1; cU <= HU; cU++) EU[cU] = dU = dU + aU[cU - 1] << 1;
+         for (XU = 0; XU <= pU; XU++) {
+           let pU = UU[2 * XU + 1];
+           0 !== pU && (UU[2 * XU] = PU(EU[pU]++, pU))
+         }
+       },
+       zU = () => {
+         let UU, pU, aU, EU, cU;
+         const vU = new Array(16);
+         for (aU = 0, EU = 0; EU < 28; EU++)
+           for (VU[EU] = aU, UU = 0; UU < 1 << sU[EU]; UU++) KU[aU++] = EU;
+         for (KU[aU - 1] = EU, cU = 0, EU = 0; EU < 16; EU++)
+ ... (80 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L85-L170` → after: `L179-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L179-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L179-L396) · [Before (L85-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L85-L170)

```diff
-         }))
-       }
-       removeVideoChunks(mm, xm) {
-         this.write(["videoChunks"], (Qm => {
-           Qm.objectStore("videoChunks").delete(Ym(mm, xm))
-         }))
-       }
-       removeVideo(mm, xm) {
-         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Qm => {
-           Qm.objectStore("videoHeaders").delete([mm, xm]), Qm.objectStore("videoChunks").delete(Ym(mm, xm)), Qm.objectStore("videoSequences").delete([mm, xm]), Qm.objectStore("videoProgress").delete([mm, xm])
-         }))
-       }
-       putTelemetry(mm) {
-         this.write(["telemetry"], (xm => {
-           xm.objectStore("telemetry").put(mm)
-         }))
- ... (70 more removed lines; see GitHub link above)
+       },
+       eU = UU => {
+         let pU;
+         for (iU(UU, UU.dyn_ltree, UU.l_desc.max_code), iU(UU, UU.dyn_dtree, UU.d_desc.max_code), SU(UU, UU.bl_desc), pU = 18; pU >= 3 && 0 === UU.bl_tree[2 * vU[pU] + 1]; pU--);
+         return UU.opt_len += 3 * (pU + 1) + 5 + 5 + 4, pU
+       },
+       QU = (UU, pU, aU, EU) => {
+         let cU;
+         for (RU(UU, pU - 257, 5), RU(UU, aU - 1, 5), RU(UU, EU - 4, 4), cU = 0; cU < EU; cU++) RU(UU, UU.bl_tree[2 * vU[cU] + 1], 3);
+         jU(UU, UU.dyn_ltree, pU - 1), jU(UU, UU.dyn_dtree, aU - 1)
+       },
+       tU = UU => {
+         let pU, aU = 4093624447;
+         for (pU = 0; pU <= 31; pU++, aU >>>= 1)
+           if (1 & aU && 0 !== UU.dyn_ltree[2 * pU]) return 0;
+         if (0 !== UU.dyn_ltree[18] || 0 !== UU.dyn_ltree[20] || 0 !== UU.dyn_ltree[26]) return 1;
+ ... (202 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L172-L203` → after: `L398-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L398-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L398-L405) · [Before (L172-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L172-L203)

```diff
-       }
-       async deleteRecording(mm) {
-         const xm = (await this.open()).transaction([...Xm], "readwrite");
-         xm.objectStore("recordings").delete(mm);
-         for (const Qm of Xm.slice(1)) xm.objectStore(Qm).delete(gm(mm));
-         await nm(xm)
-       }
-       async forgetSent(mm, xm) {
-         const Qm = (await this.open()).transaction([...Xm], "readwrite"),
-           {
-             recordingId: am
-           } = mm;
-         Qm.objectStore("recordings").put(mm);
-         for (const Xm of xm.videoSegmentIds) Qm.objectStore("videoHeaders").delete([am, Xm]), Qm.objectStore("videoChunks").delete(Ym(am, Xm)), Qm.objectStore("videoSequences").delete([am, Xm]), Qm.objectStore("videoProgress").delete([am, Xm]);
-         for (const Xm of xm.telemetrySequences) Qm.objectStore("telemetry").delete([am, Xm]);
-         for (const Xm of xm.domSequences) Qm.objectStore("dom").delete([am, Xm]);
- ... (16 more removed lines; see GitHub link above)
+         return UU.insert = UU.strstart < 2 ? UU.strstart : 2, pU === sp ? (Yp(UU, !0), 0 === UU.strm.avail_out ? 3 : 4) : UU.last_lit && (Yp(UU, !1), 0 === UU.strm.avail_out) ? 1 : 2
+       },
+       ep = (UU, pU) => {
+         let aU, EU, cU;
+         for (;;) {
+           if (UU.lookahead < lp) {
+             if (ip(UU), UU.lookahead < lp && pU === Xp) return 1;
+             if (0 === UU.lookahead) break
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L205-L223` → after: `L407-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L407-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L407-L415) · [Before (L205-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L205-L223)

```diff
-         };
-         null === this.db ? this.open().then(am, (mm => {
-           this.fail(mm)
-         })) : am(this.db)
-       }
-       fail(mm) {
-         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", mm), this.dropTails())
-       }
-       dropTails() {
-         if (null === this.db || 0 === this.tailRecordings.size) return;
-         const mm = mm => {
-           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", mm)
-         };
-         try {
-           const xm = this.db.transaction(["domTail"], "readwrite");
-           for (const mm of this.tailRecordings) xm.objectStore("domTail").delete(gm(mm));
- ... (3 more removed lines; see GitHub link above)
+           if (aU = 0, UU.lookahead >= 3 && (UU.ins_h = zp(UU, UU.ins_h, UU.window[UU.strstart + 3 - 1]), aU = UU.prev[UU.strstart & UU.w_mask] = UU.head[UU.ins_h], UU.head[UU.ins_h] = UU.strstart), UU.prev_length = UU.match_length, UU.prev_match = UU.match_start, UU.match_length  … [truncated]
+             cU = UU.strstart + UU.lookahead - 3, EU = Ep(UU, UU.strstart - 1 - UU.prev_match, UU.prev_length - 3), UU.lookahead -= UU.prev_length - 1, UU.prev_length -= 2;
+             do {
+               ++UU.strstart <= cU && (UU.ins_h = zp(UU, UU.ins_h, UU.window[UU.strstart + 3 - 1]), aU = UU.prev[UU.strstart & UU.w_mask] = UU.head[UU.ins_h], UU.head[UU.ins_h] = UU.strstart)
+             } while (0 !== --UU.prev_length);
+             if (UU.match_available = 0, UU.match_length = 2, UU.strstart++, EU && (Yp(UU, !1), 0 === UU.strm.avail_out)) return 1
+           } else if (UU.match_available) {
+             if (EU = Ep(UU, 0, UU.window[UU.strstart - 1]), EU && Yp(UU, !1), UU.strstart++, UU.lookahead--, 0 === UU.strm.avail_out) return 1
+           } else UU.match_available = 1, UU.strstart++, UU.lookahead--
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L225-L260` → after: `L417-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L417-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L417-L425) · [Before (L225-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L225-L260)

```diff
-       }
-       open() {
-         return this.opening ??= new Promise(((mm, xm) => {
-           const Qm = indexedDB.open(am.k, 5);
-           Qm.onupgradeneeded = mm => {
-             const xm = Qm.result;
-             mm.oldVersion < 1 && (xm.createObjectStore("recordings", {
-               keyPath: "recordingId"
-             }), xm.createObjectStore("videoHeaders", {
-               keyPath: ["recordingId", "segmentId"]
-             }), xm.createObjectStore("videoChunks", {
-               keyPath: ["recordingId", "segmentId", "index"]
-             }), xm.createObjectStore("videoSequences", {
-               keyPath: ["recordingId", "segmentId"]
-             }), xm.createObjectStore("telemetry", {
-               keyPath: ["recordingId", "sequence"]
- ... (20 more removed lines; see GitHub link above)
+         return UU.match_available && (EU = Ep(UU, 0, UU.window[UU.strstart - 1]), UU.match_available = 0), UU.insert = UU.strstart < 2 ? UU.strstart : 2, pU === sp ? (Yp(UU, !0), 0 === UU.strm.avail_out ? 3 : 4) : UU.last_lit && (Yp(UU, !1), 0 === UU.strm.avail_out) ? 1 : 2
+       },
+       Qp = (UU, pU) => {
+         let aU, EU, cU, XU;
+         const dU = UU.window;
+         for (;;) {
+           if (UU.lookahead <= qp) {
+             if (ip(UU), UU.lookahead <= qp && pU === Xp) return 1;
+             if (0 === UU.lookahead) break
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L262-L299` → after: `L427-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L427-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L427-L436) · [Before (L262-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L262-L299)

```diff
-         })), this.opening
-       }
-     }
-   },
-   43246: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => Ym,
-       e: () => Om,
-       h: () => gm
-     });
-     var am = Qm(43233);
-     const Xm = new TextEncoder;
- 
-     function Om(mm, xm) {
-       return new Blob([Xm.encode(`${JSON.stringify(mm)}\n`), xm], {
-         type: "text/plain"
- ... (22 more removed lines; see GitHub link above)
+           if (UU.match_length = 0, UU.lookahead >= 3 && UU.strstart > 0 && (cU = UU.strstart - 1, EU = dU[cU], EU === dU[++cU] && EU === dU[++cU] && EU === dU[++cU])) {
+             XU = UU.strstart + qp;
+             do {} while (EU === dU[++cU] && EU === dU[++cU] && EU === dU[++cU] && EU === dU[++cU] && EU === dU[++cU] && EU === dU[++cU] && EU === dU[++cU] && EU === dU[++cU] && cU < XU);
+             UU.match_length = qp - (XU - cU), UU.match_length > UU.lookahead && (UU.match_length = UU.lookahead)
+           }
+           if (UU.match_length >= 3 ? (aU = Ep(UU, 1, UU.match_length - 3), UU.lookahead -= UU.match_length, UU.strstart += UU.match_length, UU.match_length = 0) : (aU = Ep(UU, 0, UU.window[UU.strstart]), UU.lookahead--, UU.strstart++), aU && (Yp(UU, !1), 0 === UU.strm.avail_out)) … [truncated]
+         }
+         return UU.insert = 0, pU === sp ? (Yp(UU, !0), 0 === UU.strm.avail_out ? 3 : 4) : UU.last_lit && (Yp(UU, !1), 0 === UU.strm.avail_out) ? 1 : 2
+       },
+       tp = (UU, pU) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L301-L307` → after: `L438-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L438-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L438-L443) · [Before (L301-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L301-L307)

```diff
-         try {
-           const mm = xm.byteLength <= am.e ? await am.g.fetch(this.relay.url, Ym, gm.size, Qm) : await fetch(this.relay.url, Ym);
-           if (!mm.ok) throw new Error(`HTTP ${mm.status}`);
-           if (cm = await mm.json(), "refused" !== cm.outcome && ("forwarded" !== cm.outcome || !Number.isInteger(cm.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(cm)}`)
-         } catch (Km) {
-           if (!0 === (null === nm || void 0 === nm ? void 0 : nm.aborted)) throw Km;
-           return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Km), this.skipUntilMs = this.nowMs() + 12e4, null
+         for (;;) {
+           if (0 === UU.lookahead && (ip(UU), 0 === UU.lookahead)) {
+             if (pU === Xp) return 1;
+             break
+           }
+           if (UU.match_length = 0, aU = Ep(UU, 0, UU.window[UU.strstart]), UU.lookahead--, UU.strstart++, aU && (Yp(UU, !1), 0 === UU.strm.avail_out)) return 1
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L309-L323` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L445-L446) · [Before (L309-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L309-L323)

```diff
-         return "refused" === cm.outcome ? (console.info(`Session replay's part joiner refused to relay (${cm.reason}); uploading straight to storage.`), this.refused = !0, null) : cm.status
-       }
-       beacon(mm, xm, Qm, am) {
-         if (this.goesDirect(xm, Qm)) return null;
-         const Xm = Om({
-           token: this.token,
-           contentType: Qm,
-           target: mm
-         }, xm);
-         return am.sendUploadBeacon(this.relay.url, Xm, Xm.size)
-       }
-       goesDirect(mm, xm) {
-         return this.refused || this.nowMs() < this.skipUntilMs || mm.byteLength > this.relay.maxBytes || "video/mp4" === xm
-       }
-     }
+         return UU.insert = 0, pU === sp ? (Yp(UU, !0), 0 === UU.strm.avail_out ? 3 : 4) : UU.last_lit && (Yp(UU, !1), 0 === UU.strm.avail_out) ? 1 : 2
+       };
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L325-L326` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L448-L449) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L325-L326)

```diff
-     function gm(mm) {
-       return void 0 === (null === mm || void 0 === mm ? void 0 : mm.relay) ? null : new nm(mm.token, mm.relay)
+     function Jp(UU, pU, aU, EU, cU) {
+       this.good_length = UU, this.max_lazy = pU, this.nice_length = aU, this.max_chain = EU, this.func = cU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L328-L334` → after: `L451-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L451-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L451-L461) · [Before (L328-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L328-L334)

```diff
-     class Ym {
-       constructor() {
-         this.relays = new Map
-       }
-       for (mm) {
-         let xm = this.relays.get(mm.recordingId);
-         return void 0 === xm && (xm = gm(mm.partJoiner), this.relays.set(mm.recordingId, xm)), xm
+     const yp = [new Jp(0, 0, 0, 0, ((UU, pU) => {
+       let aU = 65535;
+       for (aU > UU.pending_buf_size - 5 && (aU = UU.pending_buf_size - 5);;) {
+         if (UU.lookahead <= 1) {
+           if (ip(UU), 0 === UU.lookahead && pU === Xp) return 1;
+           if (0 === UU.lookahead) break
+         }
+         UU.strstart += UU.lookahead, UU.lookahead = 0;
+         const EU = UU.block_start + aU;
+         if ((0 === UU.strstart || UU.strstart >= EU) && (UU.lookahead = UU.strstart - EU, UU.strstart = EU, Yp(UU, !1), 0 === UU.strm.avail_out)) return 1;
+         if (UU.strstart - UU.block_start >= UU.w_size - lp && (Yp(UU, !1), 0 === UU.strm.avail_out)) return 1
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L336-L347` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L463-L464) · [Before (L336-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L336-L347)

```diff
-     }
-   },
-   43252: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => bm,
-       f: () => Fm,
-       g: () => Ym
-     });
-     var am = Qm(43233),
-       Xm = Qm(1493),
-       Om = Qm(43249);
-     const nm = 1024;
+       return UU.insert = 0, pU === sp ? (Yp(UU, !0), 0 === UU.strm.avail_out ? 3 : 4) : (UU.strstart > UU.block_start && (Yp(UU, !1), UU.strm.avail_out), 1)
+     })), new Jp(4, 4, 8, 4, jp), new Jp(4, 5, 16, 8, jp), new Jp(4, 6, 32, 32, jp), new Jp(4, 4, 16, 16, ep), new Jp(8, 16, 32, 32, ep), new Jp(8, 16, 128, 128, ep), new Jp(8, 32, 128, 256, ep), new Jp(32, 128, 258, 1024, ep), new Jp(32, 258, 258, 4096, ep)];
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L349-L385` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L466-L467) · [Before (L349-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L349-L385)

```diff
-     function gm(mm) {
-       return 6e4 + Math.ceil(mm / 16384 * 1e3)
-     }
- 
-     function Ym(mm, xm, Qm) {
-       const Xm = new FormData;
-       let Om = xm.byteLength + nm;
-       for (const [nm, gm] of Object.entries(mm.fields)) Xm.append(nm, gm), Om += (0, am.i)(nm) + (0, am.i)(gm);
-       return Xm.append("file", new Blob([xm], {
-         type: Qm
-       })), {
-         form: Xm,
-         byteLength: Om
-       }
-     }
- 
- ... (21 more removed lines; see GitHub link above)
+     function kp() {
+       this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = Wp, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, thi … [truncated]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L387-L388` → after: `L469-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L469-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L469-L476) · [Before (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L387-L388)

```diff
-     class Fm {
-       constructor(mm) {
+     const op = UU => {
+         if (!UU || !UU.state) return Ip(UU, Ap);
+         UU.total_in = UU.total_out = 0, UU.data_type = fp;
+         const pU = UU.state;
+         return pU.pending = 0, pU.pending_out = 0, pU.wrap < 0 && (pU.wrap = -pU.wrap), pU.status = pU.wrap ? 42 : Fp, UU.adler = 2 === pU.wrap ? 0 : 1, pU.last_flush = Xp, Up(pU), Dp
+       },
+       gp = UU => {
+         const pU = op(UU);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L390-L461` → after: `L478-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L478-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L478-L543) · [Before (L390-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L390-L461)

```diff
-         let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = mm, this.deadline = void 0, this.relay = void 0, this.deadline = Qm.deadline, this.relay = null !== (xm = Qm.relay) && void 0 !== xm ? xm : null
-       }
-       requestPutUrl(mm) {
-         return this.presign(mm)
-       }
-       requestPostTargets(mm) {
-         return this.presign(mm)
-       }
-       async presign(mm) {
-         const xm = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
-             "Content-Type": "application/json"
-           },
-           body: JSON.stringify(mm),
- ... (56 more removed lines; see GitHub link above)
+         return pU === Dp && ((aU = UU.state).window_size = 2 * aU.w_size, xp(aU.head), aU.max_lazy_match = yp[aU.level].max_lazy, aU.good_match = yp[aU.level].good_length, aU.nice_match = yp[aU.level].nice_length, aU.max_chain_length = yp[aU.level].max_chain, aU.strstart = 0, aU. … [truncated]
+       },
+       mp = (UU, pU, aU, EU, cU, XU) => {
+         if (!UU) return Ap;
+         let dU = 1;
+         if (pU === Kp && (pU = 6), EU < 0 ? (dU = 0, EU = -EU) : EU > 15 && (dU = 2, EU -= 16), cU < 1 || cU > 9 || aU !== Wp || EU < 8 || EU > 15 || pU < 0 || pU > 9 || XU < 0 || XU > rp) return Ip(UU, Ap);
+         8 === EU && (EU = 9);
+         const HU = new kp;
+         return UU.state = HU, HU.strm = UU, HU.wrap = dU, HU.gzhead = null, HU.w_bits = EU, HU.w_size = 1 << HU.w_bits, HU.w_mask = HU.w_size - 1, HU.hash_bits = cU + 7, HU.hash_size = 1 << HU.hash_bits, HU.hash_mask = HU.hash_size - 1, HU.hash_shift = ~~((HU.hash_bits + 3 - 1) / … [truncated]
+       };
+     var wp = {
+       deflateInit: (UU, pU) => mp(UU, pU, Wp, 15, 8, Tp),
+       deflateInit2: mp,
+       deflateReset: gp,
+       deflateResetKeep: op,
+       deflateSetHeader: (UU, pU) => UU && UU.state ? 2 !== UU.state.wrap ? Ap : (UU.state.gzhead = pU, Dp) : Ap,
+ ... (50 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L463-L472` → after: `L545-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L545-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L545-L561) · [Before (L463-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L463-L472)

```diff
-       }
-       async requestPostTargets(mm) {
-         return {
-           targets: Array.from({
-             length: mm.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
+         return pU !== sp ? Dp : cU.wrap <= 0 ? vp : (2 === cU.wrap ? (Np(cU, 255 & UU.adler), Np(cU, UU.adler >> 8 & 255), Np(cU, UU.adler >> 16 & 255), Np(cU, UU.adler >> 24 & 255), Np(cU, 255 & UU.total_in), Np(cU, UU.total_in >> 8 & 255), Np(cU, UU.total_in >> 16 & 255), Np(cU … [truncated]
+       },
+       deflateEnd: UU => {
+         if (!UU || !UU.state) return Ap;
+         const pU = UU.state.status;
+         return 42 !== pU && 69 !== pU && 73 !== pU && 91 !== pU && pU !== Rp && pU !== Fp && pU !== Pp ? Ip(UU, Ap) : (UU.state = null, pU === Fp ? Ip(UU, np) : Dp)
+       },
+       deflateSetDictionary: (UU, pU) => {
+         let aU = pU.length;
+         if (!UU || !UU.state) return Ap;
+         const EU = UU.state,
+           cU = EU.wrap;
+         if (2 === cU || 1 === cU && 42 !== EU.status || EU.lookahead) return Ap;
+         if (1 === cU && (UU.adler = oU(UU.adler, pU, aU, 0)), EU.wrap = 0, aU >= EU.w_size) {
+           0 === cU && (xp(EU.head), EU.strstart = 0, EU.block_start = 0, EU.insert = 0);
+           let UU = new Uint8Array(EU.w_size);
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L474-L526` → after: `L563-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L563-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L563-L572) · [Before (L474-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L474-L526)

```diff
-       }
-       put() {
-         return Promise.resolve()
-       }
-       post() {
-         return Promise.resolve()
-       }
-     }
-   },
-   43203: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => nm
-     });
-     var am = Qm(41921),
-       Xm = Qm.n(am);
- 
- ... (37 more removed lines; see GitHub link above)
+         const XU = UU.avail_in,
+           dU = UU.next_in,
+           HU = UU.input;
+         for (UU.avail_in = aU, UU.next_in = 0, UU.input = pU, ip(EU); EU.lookahead >= 3;) {
+           let UU = EU.strstart,
+             pU = EU.lookahead - 2;
+           do {
+             EU.ins_h = zp(EU, EU.ins_h, EU.window[UU + 3 - 1]), EU.prev[UU & EU.w_mask] = EU.head[EU.ins_h], EU.head[EU.ins_h] = UU, UU++
+           } while (--pU);
+           EU.strstart = UU, EU.lookahead = 2, ip(EU)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L528-L561` → after: `L574-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L574-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L574-L585) · [Before (L528-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L528-L561)

```diff
-         return this.worker.onmessage = mm => {
-           const {
-             id: xm,
-             bytes: Qm,
-             inflatedBytes: am
-           } = mm.data, Xm = this.waiting.get(xm);
-           this.waiting.delete(xm), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Xm || void 0 === Xm || Xm.resolve({
-             bytes: Qm,
-             inflatedBytes: am
-           })
-         }, this.worker.onerror = mm => {
-           this.broke(mm.message || "it didn't load")
-         }, this.worker.onmessageerror = () => {
-           this.broke("a reply couldn't be read")
-         }, this.worker
-       }
- ... (18 more removed lines; see GitHub link above)
+         return EU.strstart += EU.lookahead, EU.block_start = EU.strstart, EU.insert = EU.lookahead, EU.lookahead = 0, EU.match_length = EU.prev_length = 2, EU.match_available = 0, UU.next_in = dU, UU.input = HU, UU.avail_in = XU, EU.wrap = cU, Dp
+       },
+       deflateInfo: "pako deflate (from Nodeca project)"
+     };
+     const Op = (UU, pU) => Object.prototype.hasOwnProperty.call(UU, pU);
+     var Ua = function(UU) {
+         const pU = Array.prototype.slice.call(arguments, 1);
+         for (; pU.length;) {
+           const aU = pU.shift();
+           if (aU) {
+             if ("object" !== typeof aU) throw new TypeError(aU + "must be non-object");
+             for (const pU in aU) Op(aU, pU) && (UU[pU] = aU[pU])
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L563-L565` → after: `L587-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L587-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L587-L604) · [Before (L563-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L563-L565)

```diff
-           of this.waiting.values()) Qm(mm);
-         this.waiting.clear()
-       }
+         }
+         return UU
+       },
+       pa = UU => {
+         let pU = 0;
+         for (let EU = 0, cU = UU.length; EU < cU; EU++) pU += UU[EU].length;
+         const aU = new Uint8Array(pU);
+         for (let EU = 0, cU = 0, XU = UU.length; EU < XU; EU++) {
+           let pU = UU[EU];
+           aU.set(pU, cU), cU += pU.length
+         }
+         return aU
+       };
+     let aa = !0;
+     try {
+       String.fromCharCode.apply(null, new Uint8Array(1))
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L567-L572` → after: `L606-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L606-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L606-L663) · [Before (L567-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L567-L572)

```diff
-   },
-   43175: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => Xm
-     });
-     var am = Qm(43182);
+     const Ea = new Uint8Array(256);
+     for (let FE = 0; FE < 256; FE++) Ea[FE] = FE >= 252 ? 6 : FE >= 248 ? 5 : FE >= 240 ? 4 : FE >= 224 ? 3 : FE >= 192 ? 2 : 1;
+     Ea[254] = Ea[254] = 1;
+     const ca = (UU, pU) => {
+       if (pU < 65534 && UU.subarray && aa) return String.fromCharCode.apply(null, UU.length === pU ? UU : UU.subarray(0, pU));
+       let aU = "";
+       for (let EU = 0; EU < pU; EU++) aU += String.fromCharCode(UU[EU]);
+       return aU
+     };
+     var Xa = UU => {
+         if ("function" === typeof TextEncoder && TextEncoder.prototype.encode) return (new TextEncoder).encode(UU);
+         let pU, aU, EU, cU, XU, dU = UU.length,
+           HU = 0;
+         for (cU = 0; cU < dU; cU++) aU = UU.charCodeAt(cU), 55296 === (64512 & aU) && cU + 1 < dU && (EU = UU.charCodeAt(cU + 1), 56320 === (64512 & EU) && (aU = 65536 + (aU - 55296 << 10) + (EU - 56320), cU++)), HU += aU < 128 ? 1 : aU < 2048 ? 2 : aU < 65536 ? 3 : 4;
+         for (pU = new Uint8Array(HU), XU = 0, cU = 0; XU < HU; cU++) aU = UU.charCodeAt(cU), 55296 === (64512 & aU) && cU + 1 < dU && (EU = UU.charCodeAt(cU + 1), 56320 === (64512 & EU) && (aU = 65536 + (aU - 55296 << 10) + (EU - 56320), cU++)), aU < 128 ? pU[XU++] = aU : aU < 20 … [truncated]
+         return pU
+ ... (42 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L575-L578` → after: `L666-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L666-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L666-L681) · [Before (L575-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L575-L578)

```diff
-       const xm = (new TextEncoder).encode(mm);
-       return {
-         bytes: (0, am.c)(xm),
-         inflatedBytes: xm.byteLength
+       this.options = Ua({
+         level: Va,
+         method: Ca,
+         vA: 16384,
+         windowBits: 15,
+         memLevel: 8,
+         strategy: ba
+       }, UU || {});
+       let pU = this.options;
+       pU.raw && pU.windowBits > 0 ? pU.windowBits = -pU.windowBits : pU.gzip && pU.windowBits > 0 && pU.windowBits < 16 && (pU.windowBits += 16), this.err = 0, this.KH = "", this.ended = !1, this.chunks = [], this.strm = new sa, this.strm.avail_out = 0;
+       let aU = wp.deflateInit2(this.strm, pU.level, pU.method, pU.windowBits, pU.memLevel, pU.strategy);
+       if (aU !== Ma) throw new Error(wU[aU]);
+       if (pU.header && wp.deflateSetHeader(this.strm, pU.header), pU.dictionary) {
+         let UU;
+         if (UU = "string" === typeof pU.dictionary ? Xa(pU.dictionary) : "[object ArrayBuffer]" === ha.call(pU.dictionary) ? new Uint8Array(pU.dictionary) : pU.dictionary, aU = wp.deflateSetDictionary(this.strm, UU), aU !== Ma) throw new Error(wU[aU]);
+         this._dict_set = !0
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L589-L592` → after: `L685-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L685-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L685-L688) · [Before (L589-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L589-L592)

```diff
-     function Om() {
-       const mm = performance.now(),
-         xm = Date.now();
-       return Math.abs(xm - (mm + Xm)) > am && (Xm = xm - mm), mm + Xm
+     function Ta(UU, pU) {
+       const aU = new ra(pU);
+       if (aU.push(UU, !0), aU.err) throw aU.KH || wU[aU.err];
+       return aU.result
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L594-L610` → after: `L690-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L690-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L690-L853) · [Before (L594-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L594-L610)

```diff
-   },
-   43212: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => nm
-     });
-     var am = Qm(43219),
-       Xm = Qm(43224),
-       Om = Qm(1485);
- 
-     function nm() {
-       return {
-         segmentUploadUrl: `${Om.clientSideServerUrls.indexUrl}${am.n}`,
-         manifestUrl: `${Om.clientSideServerUrls.indexUrl}${am.k}`,
-         timeline: {
-           url: `${Om.clientSideServerUrls.indexUrl}${Xm.q}`,
-           maxEvents: Xm.e,
- ... (1 more removed lines; see GitHub link above)
+     ra.prototype.push = function(UU, pU) {
+       const aU = this.strm,
+         EU = this.options.vA;
+       let cU, XU;
+       if (this.ended) return !1;
+       for (XU = pU === ~~pU ? pU : !0 === pU ? na : Da, "string" === typeof UU ? aU.input = Xa(UU) : "[object ArrayBuffer]" === ha.call(UU) ? aU.input = new Uint8Array(UU) : aU.input = UU, aU.next_in = 0, aU.avail_in = aU.input.length;;)
+         if (0 === aU.avail_out && (aU.output = new Uint8Array(EU), aU.next_out = 0, aU.avail_out = EU), (XU === va || XU === Aa) && aU.avail_out <= 6) this.onData(aU.output.subarray(0, aU.next_out)), aU.avail_out = 0;
+         else {
+           if (cU = wp.deflate(aU, XU), cU === Ka) return aU.next_out > 0 && this.onData(aU.output.subarray(0, aU.next_out)), cU = wp.deflateEnd(this.strm), this.onEnd(cU), this.ended = !0, cU === Ma;
+           if (0 !== aU.avail_out) {
+             if (XU > 0 && aU.next_out > 0) this.onData(aU.output.subarray(0, aU.next_out)), aU.avail_out = 0;
+             else if (0 === aU.avail_in) break
+           } else this.onData(aU.output)
+         } return !0
+     }, ra.prototype.onData = function(UU) {
+       this.chunks.push(UU)
+ ... (148 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L613-L622` → after: `L856-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L856-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L856-L870) · [Before (L613-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L613-L622)

```diff
-     }
-   },
-   43233: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => Xm,
-       g: () => nm,
-       i: () => Om
-     });
-     var am = Qm(2253);
-     const Xm = 32768;
+       return 0 !== lU && (cU[nU + lU] = KU - fU << 24 | 64 << 16), HU.bits = rU, 0
+     };
+     const {
+       Z_FINISH: Za,
+       Z_BLOCK: xa,
+       Z_TREES: za,
+       Z_OK: Ba,
+       Z_STREAM_END: ua,
+       Z_NEED_DICT: Ya,
+       Z_STREAM_ERROR: Na,
+       Z_DATA_ERROR: La,
+       Z_MEM_ERROR: Ga,
+       Z_BUF_ERROR: Sa,
+       Z_DEFLATED: ia
+     } = OU, ja = 12, ea = 30, Qa = UU => (UU >>> 24 & 255) + (UU >>> 8 & 65280) + ((65280 & UU) << 8) + ((255 & UU) << 24);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L624-L625` → after: `L872-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L872-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L872-L873) · [Before (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L624-L625)

```diff
-     function Om(mm) {
-       return (new TextEncoder).encode(mm).byteLength
+     function ta() {
+       this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = … [truncated]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L627-L636` → after: `L875-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L875-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L875-L885) · [Before (L627-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L627-L636)

```diff
-     const nm = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
-       async fetch(mm, xm, Qm, Xm, Om) {
-         if (this.inFlightBytes + Qm > 49152) return await fetch(mm, xm);
-         this.inFlightBytes += Qm, this.countLabel(Xm, 1), null === Om || void 0 === Om || Om(!0);
-         const nm = () => {
-           this.inFlightBytes -= Qm, this.countLabel(Xm, -1)
-         };
+     const Ja = UU => {
+         if (!UU || !UU.state) return Na;
+         const pU = UU.state;
+         return UU.total_in = UU.total_out = pU.total = 0, UU.KH = "", pU.wrap && (UU.adler = 1 & pU.wrap), pU.mode = 1, pU.last = 0, pU.havedict = 0, pU.dmax = 32768, pU.head = null, pU.hold = 0, pU.bits = 0, pU.lencode = pU.lendyn = new Int32Array(852), pU.distcode = pU.distdyn  … [truncated]
+       },
+       ya = UU => {
+         if (!UU || !UU.state) return Na;
+         const pU = UU.state;
+         return pU.wsize = 0, pU.whave = 0, pU.wnext = 0, Ja(UU)
+       },
+       ka = (UU, pU) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L638-L646` → after: `L887-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L887-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L887-L912) · [Before (L638-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L638-L646)

```diff
-         try {
-           gm = await fetch(mm, {
-             ...xm,
-             keepalive: !0
-           })
-         } catch (cm) {
-           var Ym;
-           if (nm(), null !== (Ym = xm.signal) && void 0 !== Ym && Ym.aborted || (0, am.e)()) throw cm;
-           return console.info("Session replay keepalive request failed; retrying without keepalive.", cm), null === Om || void 0 === Om || Om(!1), await fetch(mm, xm)
+         if (!UU || !UU.state) return Na;
+         const EU = UU.state;
+         return pU < 0 ? (aU = 0, pU = -pU) : (aU = 1 + (pU >> 4), pU < 48 && (pU &= 15)), pU && (pU < 8 || pU > 15) ? Na : (null !== EU.window && EU.wbits !== pU && (EU.window = null), EU.wrap = aU, EU.wbits = pU, ya(UU))
+       },
+       oa = (UU, pU) => {
+         if (!UU) return Na;
+         const aU = new ta;
+         UU.state = aU, aU.window = null;
+         const EU = ka(UU, pU);
+         return EU !== Ba && (UU.state = null), EU
+       };
+     let ga, ma, wa = !0;
+     const Oa = UU => {
+         if (wa) {
+           ga = new Int32Array(512), ma = new Int32Array(32);
+           let pU = 0;
+ ... (10 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L648-L710` → after: `L914-L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L914-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L914-L1333) · [Before (L648-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L648-L710)

```diff
-         return nm(), gm
-       }
-       isInFlight(mm) {
-         var xm;
-         return (null !== (xm = this.inFlightLabels.get(mm)) && void 0 !== xm ? xm : 0) > 0
-       }
-       sendBeacon(mm, xm) {
-         const Qm = Om(xm);
-         return !(this.inFlightBytes + Qm > 57344) && this.beaconSent(navigator.sendBeacon(mm, new Blob([xm], {
-           type: "text/plain"
-         })), Qm)
-       }
-       sendUploadBeacon(mm, xm, Qm) {
-         return !(this.inFlightBytes + Qm > 40960) && this.beaconSent(navigator.sendBeacon(mm, xm), Qm)
-       }
-       countLabel(mm, xm) {
- ... (47 more removed lines; see GitHub link above)
+         UU.lencode = ga, UU.lenbits = 9, UU.distcode = ma, UU.distbits = 5
+       },
+       UE = (UU, pU, aU, EU) => {
+         let cU;
+         const XU = UU.state;
+         return null === XU.window && (XU.wsize = 1 << XU.wbits, XU.wnext = 0, XU.whave = 0, XU.window = new Uint8Array(XU.wsize)), EU >= XU.wsize ? (XU.window.set(pU.subarray(aU - XU.wsize, aU), 0), XU.wnext = 0, XU.whave = XU.wsize) : (cU = XU.wsize - XU.wnext, cU > EU && (cU =  … [truncated]
+       };
+     var pE = {
+       inflateReset: ya,
+       inflateReset2: ka,
+       inflateResetKeep: Ja,
+       inflateInit: UU => oa(UU, 15),
+       inflateInit2: oa,
+       inflate: (UU, pU) => {
+         let aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, nU, MU, KU, VU, bU, CU, rU, TU, fU, WU, qU, lU = 0;
+         const RU = new Uint8Array(4);
+ ... (404 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L712-L745` → after: `L1335-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1335-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L1335-L1345) · [Before (L712-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L712-L745)

```diff
-     function gm(mm, xm) {
-       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xm;
-       const {
-         domSegments: gm,
-         ...Ym
-       } = mm.manifest, cm = () => ({
-         ...mm,
-         manifest: {
-           ...Ym,
-           videoSegments: [],
-           telemetrySegments: [],
-           games: []
-         },
-         creatorGrants: []
-       }), Km = (0, am.i)(JSON.stringify(cm())), ym = [];
-       let em = {
- ... (18 more removed lines; see GitHub link above)
+     function AE(UU) {
+       this.options = Ua({
+         vA: 65536,
+         windowBits: 15,
+         to: ""
+       }, UU || {});
+       const pU = this.options;
+       pU.raw && pU.windowBits >= 0 && pU.windowBits < 16 && (pU.windowBits = -pU.windowBits, 0 === pU.windowBits && (pU.windowBits = -15)), !(pU.windowBits >= 0 && pU.windowBits < 16) || UU && UU.windowBits || (pU.windowBits += 32), pU.windowBits > 15 && pU.windowBits < 48 && 0 = … [truncated]
+       let aU = pE.inflateInit2(this.strm, pU.windowBits);
+       if (aU !== dE) throw new Error(wU[aU]);
+       if (this.header = new aE, pE.inflateGetHeader(this.strm, this.header), pU.dictionary && ("string" === typeof pU.dictionary ? pU.dictionary = Xa(pU.dictionary) : "[object ArrayBuffer]" === EE.call(pU.dictionary) && (pU.dictionary = new Uint8Array(pU.dictionary)), pU.raw && ( … [truncated]
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L748-L773` → after: `L1348-L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1348-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L1348-L1351) · [Before (L748-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L748-L773)

```diff
-     function Ym(mm) {
-       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xm;
-       return gm(mm, function(mm) {
-         var xm;
-         return [...mm.creatorGrants.map((mm => ({
-           list: "creatorGrants",
-           value: mm
-         }))), ...mm.manifest.games.map((mm => ({
-           list: "games",
-           value: mm
-         }))), ...mm.manifest.videoSegments.map((mm => ({
-           list: "videoSegments",
-           value: mm
-         }))), ...mm.manifest.telemetrySegments.map((mm => ({
-           list: "telemetrySegments",
-           value: mm
- ... (10 more removed lines; see GitHub link above)
+     function nE(UU, pU) {
+       const aU = new AE(pU);
+       if (aU.push(UU), aU.err) throw aU.KH || wU[aU.err];
+       return aU.result
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L775-L783` → after: `L1353-L1378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1353-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L1353-L1378) · [Before (L775-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L775-L783)

```diff
-   },
-   43249: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => am
-     });
-     class am extends Error {
-       constructor(mm, xm) {
-         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(mm), this.status = xm, this.storageCode = Qm
+     AE.prototype.push = function(UU, pU) {
+       const aU = this.strm,
+         EU = this.options.vA,
+         cU = this.options.dictionary;
+       let XU, dU, HU;
+       if (this.ended) return !1;
+       for (dU = pU === ~~pU ? pU : !0 === pU ? XE : cE, "[object ArrayBuffer]" === EE.call(UU) ? aU.input = new Uint8Array(UU) : aU.input = UU, aU.next_in = 0, aU.avail_in = aU.input.length;;) {
+         for (0 === aU.avail_out && (aU.output = new Uint8Array(EU), aU.next_out = 0, aU.avail_out = EU), XU = pE.inflate(aU, dU), XU === sE && cU && (XU = pE.inflateSetDictionary(aU, cU), XU === dE ? XU = pE.inflate(aU, dU) : XU === DE && (XU = sE)); aU.avail_in > 0 && XU === HE  … [truncated]
+         switch (XU) {
+           case hE:
+           case DE:
+           case sE:
+           case vE:
+             return this.onEnd(XU), this.ended = !0, !1
+         }
+         if (HU = aU.avail_out, aU.next_out && (0 === aU.avail_out || XU === HE))
+ ... (10 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L785-L817` → after: `L1380-L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R1380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L1380-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/336.js#L1380-L1416) · [Before (L785-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/336.js#L785-L817)

```diff
-     }
-   },
-   43224: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => Xm,
-       e: () => Om,
-       i: () => nm,
-       m: () => gm,
-       q: () => am
-     });
-     const am = "/index/replay/timeline",
-       Xm = 102400,
-       Om = 100,
-       nm = 64,
-       gm = 32768
-   },
- ... (17 more removed lines; see GitHub link above)
+       return !0
+     }, AE.prototype.onData = function(UU) {
+       this.chunks.push(UU)
+     }, AE.prototype.onEnd = function(UU) {
+       UU === dE && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = pa(this.chunks)), this.chunks = [], this.err = UU, this.KH = this.strm.KH
+     };
+     var ME = {
+       Inflate: AE,
+       inflate: nE,
+       inflateRaw: function(UU, pU) {
+         return (pU = pU || {}).raw = !0, nE(UU, pU)
+       },
+       ungzip: nE,
+       constants: OU
+     };
+     const {
+ ... (21 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/337.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/337.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/337.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/337.js#L4-L7)

```diff
-   44448: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => am,
-       f: () => Xm
+   43722: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       default: () => VU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L9-L64` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/337.js#L8-L17) · [Before (L9-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/337.js#L9-L64)

```diff
-     const am = "The world isn't loaded, so no blocks can be seen.",
-       Xm = "The world isn't loaded, so nothing in it can be seen."
-   },
-   44548: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       B: () => Gm,
-       F: () => Lm,
-       H: () => wm,
-       L: () => Bm,
-       P: () => Em,
-       R: () => vx,
-       V: () => Nm,
-       Z: () => lm,
-       _: () => pm,
-       ab: () => Um,
-       d: () => Ox,
- ... (40 more removed lines; see GitHub link above)
+     aU(43717);
+     var EU = aU(76),
+       cU = aU(2108),
+       XU = aU(1609),
+       dU = aU(1897),
+       HU = aU(1604),
+       sU = aU(8047),
+       hU = aU(2071),
+       DU = aU(1651);
+     let vU;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L71` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/337.js#L26) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/337.js#L71)

```diff
-       return Zm
+       vU = null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L75-L206` → after: `L32-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L32-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/337.js#L32-L56) · [Before (L75-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/337.js#L75-L206)

```diff
-       return rm
-     }
- 
-     function Um() {
-       return (0, nm.H)() && !rm
-     }
- 
-     function Nm(mm) {
-       let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (mm !== rm) {
-         rm = mm;
-         for (const mm of [...sm]) mm(rm);
-         xm && ax()
-       }
-     }
- 
- ... (116 more removed lines; see GitHub link above)
+       const {
+         t: UU
+       } = (0, XU.J)(), [pU] = (0, EU.useState)(AU);
+       return (0, EU.useEffect)((() => nU), []), (0, KU.jsxs)(sU.h, {
+         children: [(0, KU.jsxs)("main", {
+           className: "GiftCardPageBody GiftCardRedeemPage",
+           children: [(0, KU.jsx)("header", {
+             className: "GiftCardPageHeader",
+             children: (0, KU.jsx)("h1", {
+               className: "FullyFancyText",
+               children: UU("giftCard:heading")
+             })
+           }), (0, KU.jsx)(DU.e, {
+             level: 2,
+             surface: "panel",
+             className: "GiftCardRedeemPanel",
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L209-L732` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/337.js#L59) · [Before (L209-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/337.js#L209-L732)

```diff
-   43273: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => Vm,
-       g: () => um,
-       i: () => Pm,
-       k: () => Km,
-       l: () => bm,
-       n: () => Dm,
-       o: () => em,
-       p: () => cm,
-       r: () => Fm,
-       s: () => ym
-     });
-     var am = Qm(41929);
-     const Xm = {
-       memoryBytes: () => 0,
- ... (508 more removed lines; see GitHub link above)
+   43717: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/338.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/338.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L4)

```diff
-   43304: (mm, xm, Qm) => {
+   43817: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L6-L7)

```diff
-       e: () => Pv,
-       g: () => We
+       b: () => hU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L9-L131` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L8-L9) · [Before (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L9-L131)

```diff
-     const am = "0.9.4",
-       Xm = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: am
-       };
-     var Om = Xm;
-     const nm = "$early_access_features",
-       gm = "$active_feature_flags",
-       Ym = "$feature_flag_details",
-       cm = "$feature_flag_errors",
-       Km = "$feature_flag_evaluated_at",
-       ym = "$feature_flag_request_id",
-       em = "$minimal_flag_called_events",
-       Fm = "$enabled_feature_flags",
- ... (107 more removed lines; see GitHub link above)
+     var EU = aU(8092);
+     const cU = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L133-L134` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L11-L18) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L133-L134)

```diff
-     function eQ(mm, xm) {
-       return -1 !== mm.indexOf(xm)
+     function XU(UU) {
+       return new Promise(((pU, aU) => {
+         UU.onsuccess = () => {
+           pU(UU.result)
+         }, UU.onerror = () => {
+           aU(UU.error)
+         }
+       }))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L144-L159` → after: `L22-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L22-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L22-L29) · [Before (L144-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L144-L159)

```diff
-       var xm;
-       const Qm = [];
-       return null !== (xm = JSON.stringify(mm, (function(mm, xm) {
-         if ("bigint" == typeof xm) return xm.toString();
-         if ("function" != typeof xm && "symbol" != typeof xm) {
-           if (xm instanceof Error) return {
-             name: xm.name,
-             message: xm.message,
-             stack: xm.stack
-           };
-           if (xm && "object" == typeof xm) {
-             for (; Qm.length > 0 && Qm[Qm.length - 1] !== this;) Qm.pop();
-             if (Qm.includes(xm)) return "[Circular]";
-             Qm.push(xm)
-           }
-           return xm
+       return new Promise(((pU, aU) => {
+         UU.oncomplete = () => {
+           pU()
+         }, UU.onerror = () => {
+           aU(UU.error)
+         }, UU.onabort = () => {
+           var pU;
+           aU(null !== (pU = UU.error) && void 0 !== pU ? pU : new Error("IndexedDB transaction aborted"))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L161` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L31) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L161)

```diff
-       }))) && void 0 !== xm ? xm : "null"
+       }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L191` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L35) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L191)

```diff
-       return null === mm || "object" != typeof mm
+       return IDBKeyRange.bound([UU], [UU, []])
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L195` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L39) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L195)

```diff
-       return {}.toString.call(mm) === `[object ${xm}]`
+       return IDBKeyRange.bound([UU, pU], [UU, pU, []])
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L197-L207` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L41-L43) · [Before (L197-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L197-L207)

```diff
- 
-     function wQ(mm) {
-       switch ({}.toString.call(mm)) {
-         case "[object Error]":
-         case "[object Exception]":
-         case "[object DOMException]":
-         case "[object DOMError]":
-         case "[object WebAssembly.Exception]":
-           return !0;
-         default:
-           return EQ(mm, Error)
+     class hU {
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L209-L219` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L45-L46) · [Before (L209-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L209-L219)

```diff
-     }
- 
-     function IQ(mm) {
-       return "u" > typeof Event && EQ(mm, Event)
-     }
- 
-     function EQ(mm, xm) {
-       try {
-         return mm instanceof xm
-       } catch (mm) {
-         return !1
+       get working() {
+         return !this.failed
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L221-L231` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L48-L53) · [Before (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L221-L231)

```diff
-     }
-     const BQ = [!0, "true", 1, "1", "yes"],
-       pQ = mm => eQ(BQ, mm),
-       lQ = [!1, "false", 0, "0", "no"];
- 
-     function MQ(mm, xm, Qm, am, Xm, Om, nm) {
-       try {
-         var gm = mm[Om](nm),
-           Ym = gm.value
-       } catch (mm) {
-         return void Qm(mm)
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
+         }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L233-L248` → after: `L55-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L55-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L55-L83) · [Before (L233-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L233-L248)

```diff
-       gm.done ? xm(Ym) : Promise.resolve(Ym).then(am, Xm)
-     }
- 
-     function iQ(mm) {
-       return function() {
-         var xm = this,
-           Qm = arguments;
-         return new Promise((function(am, Xm) {
-           var Om = mm.apply(xm, Qm);
- 
-           function nm(mm) {
-             MQ(Om, am, Xm, nm, gm, "next", mm)
-           }
- 
-           function gm(mm) {
-             MQ(Om, am, Xm, nm, gm, "throw", mm)
+       putRecording(UU) {
+         this.write(["recordings"], (pU => {
+           pU.objectStore("recordings").put(UU)
+         }))
+       }
+       putVideoSequence(UU, pU, aU) {
+         this.write(["recordings", "videoSequences"], (EU => {
+           EU.objectStore("recordings").put(UU), EU.objectStore("videoSequences").put({
+             recordingId: UU.recordingId,
+             segmentId: pU,
+             sequence: aU
+           })
+         }))
+       }
+       appendVideo(UU, pU) {
+         this.write(["videoHeaders", "videoChunks"], (aU => {
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L253-L279` → after: `L87-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L87-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L87-L95) · [Before (L253-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L253-L279)

```diff
-     }
-     const WQ = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
-       jQ = new Map,
-       qQ = function(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-         if (!mm) return !1;
-         const Qm = function(mm, xm) {
-             let Qm = "";
-             for (let am = 0; xm.length > am; am++) {
-               const mm = xm[am];
-               Qm += mm.length + ":" + mm
-             }
-             return mm.length + ":" + mm + "|" + xm.length + ":" + Qm
-           }(mm, xm),
-           am = jQ.get(Qm);
-         if (void 0 !== am) return am;
- ... (11 more removed lines; see GitHub link above)
+       removeVideoChunks(UU, pU) {
+         this.write(["videoChunks"], (aU => {
+           aU.objectStore("videoChunks").delete(sU(UU, pU))
+         }))
+       }
+       removeVideo(UU, pU) {
+         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (aU => {
+           aU.objectStore("videoHeaders").delete([UU, pU]), aU.objectStore("videoChunks").delete(sU(UU, pU)), aU.objectStore("videoSequences").delete([UU, pU]), aU.objectStore("videoProgress").delete([UU, pU])
+         }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L281-L283` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L97-L100) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L281-L283)

```diff
-       _applyRefill(mm, xm) {
-         const Qm = Math.floor((xm - mm.lastAccess) / this._refillInterval);
-         Qm > 0 && (mm.tokens = Math.min(mm.tokens + Qm * this._refillRate, this._bucketSize), mm.lastAccess = mm.lastAccess + Qm * this._refillInterval)
+       putTelemetry(UU) {
+         this.write(["telemetry"], (pU => {
+           pU.objectStore("telemetry").put(UU)
+         }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L285-L293` → after: `L102-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L102-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L102-L124) · [Before (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L285-L293)

```diff
-       consumeRateLimit(mm) {
-         var xm;
-         const Qm = Date.now(),
-           am = String(mm);
-         let Xm = this._buckets[am];
-         return Xm ? this._applyRefill(Xm, Qm) : (Xm = {
-           tokens: this._bucketSize,
-           lastAccess: Qm
-         }, this._buckets[am] = Xm), 0 === Xm.tokens || (Xm.tokens--, 0 === Xm.tokens && (null === (xm = this._onBucketRateLimited) || void 0 === xm || xm.call(this, mm)), 0 === Xm.tokens)
+       removeTelemetry(UU, pU) {
+         this.write(["telemetry"], (aU => {
+           aU.objectStore("telemetry").delete([UU, pU])
+         }))
+       }
+       putDom(UU) {
+         this.write(["dom"], (pU => {
+           pU.objectStore("dom").put(UU)
+         }))
+       }
+       queueDom(UU, pU, aU) {
+         this.write(["recordings", "dom", "domTail"], (EU => {
+           EU.objectStore("recordings").put(UU), EU.objectStore("dom").put(pU), EU.objectStore("domTail").delete(sU(pU.recordingId, aU))
+         }), (EU => {
+           console.warn(`Session replay couldn't journal page recording chunk ${pU.sequence}; a closing tab may lose it.`, EU), this.write(["recordings", "domTail"], (EU => {
+             EU.objectStore("recordings").put(UU), EU.objectStore("domTail").delete(sU(pU.recordingId, aU))
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L295-L296` → after: `L126-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L126-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L126-L149) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L295-L296)

```diff
-       stop() {
-         this._buckets = {}
+       removeDomTail(UU, pU) {
+         this.write(["domTail"], (aU => {
+           aU.objectStore("domTail").delete(sU(UU, pU))
+         }))
+       }
+       removeDom(UU, pU) {
+         this.write(["dom"], (aU => {
+           aU.objectStore("dom").delete([UU, pU])
+         }))
+       }
+       putTimeline(UU) {
+         this.write(["timeline"], (pU => {
+           pU.objectStore("timeline").put(UU)
+         }))
+       }
+       removeTimeline(UU, pU) {
+ ... (8 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L298-L404` → after: `L151-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L151-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L151-L170) · [Before (L298-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L298-L404)

```diff
-     };
-     const CQ = "Mobile",
-       RQ = "Android",
-       HQ = "Tablet",
-       ma = "Android Tablet",
-       xa = "iPad",
-       Qa = "Apple Watch",
-       aa = "Safari",
-       Xa = "BlackBerry",
-       Oa = "Samsung Internet",
-       na = "Chrome",
-       ga = "Chrome iOS",
-       Ya = "Internet Explorer",
-       va = "Internet Explorer Mobile",
-       ca = "Opera",
-       Ka = "Microsoft Edge",
- ... (91 more removed lines; see GitHub link above)
+       async read(UU) {
+         const pU = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
+           aU = HU(UU.recordingId),
+           EU = UU => XU(pU.objectStore(UU).getAll(aU)),
+           [cU, dU, sU, hU, DU, vU, AU, nU] = await Promise.all([EU("videoHeaders"), EU("videoChunks"), EU("videoSequences"), EU("videoProgress"), EU("telemetry"), EU("dom"), EU("domTail"), EU("timeline")]);
+         return {
+           recording: UU,
+           telemetry: DU,
+           dom: vU,
+           domTails: AU,
+           timeline: nU,
+           video: cU.map((UU => {
+             var pU, aU, EU;
+             return {
+               header: UU,
+               sequence: null !== (pU = null === (aU = sU.find((pU => pU.segmentId === UU.segmentId))) || void 0 === aU ? void 0 : aU.sequence) && void 0 !== pU ? pU : null,
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L406-L419` → after: `L172-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L172-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L172-L203) · [Before (L406-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L406-L419)

```diff
-         return null
-       },
-       La = [
-         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), mm => [Va, mm && mm[1] || ""]],
-         [new RegExp(Fa, "i"), [Fa, ""]],
-         [new RegExp(ba, "i"), [ba, ""]],
-         [ia, [Xa, ""]],
-         [new RegExp(Pa, "i"), (mm, xm) => {
-           if (/Phone/.test(xm) || /WPDesktop/.test(xm)) return [ta, ""];
-           if (new RegExp(CQ).test(xm) && !/IEMobile\b/.test(xm)) return ["Windows Mobile", ""];
-           const Qm = /Windows NT ([0-9.]+)/i.exec(xm);
-           if (Qm && Qm[1]) {
-             let mm = Wa[Qm[1]] || "";
-             return /arm/i.test(xm) && (mm = "RT"), [Pa, mm]
+       }
+       async deleteRecording(UU) {
+         const pU = (await this.open()).transaction([...cU], "readwrite");
+         pU.objectStore("recordings").delete(UU);
+         for (const aU of cU.slice(1)) pU.objectStore(aU).delete(HU(UU));
+         await dU(pU)
+       }
+       async forgetSent(UU, pU) {
+         const aU = (await this.open()).transaction([...cU], "readwrite"),
+           {
+             recordingId: EU
+           } = UU;
+         aU.objectStore("recordings").put(UU);
+         for (const cU of pU.videoSegmentIds) aU.objectStore("videoHeaders").delete([EU, cU]), aU.objectStore("videoChunks").delete(sU(EU, cU)), aU.objectStore("videoSequences").delete([EU, cU]), aU.objectStore("videoProgress").delete([EU, cU]);
+         for (const cU of pU.telemetrySequences) aU.objectStore("telemetry").delete([EU, cU]);
+         for (const cU of pU.domSequences) aU.objectStore("dom").delete([EU, cU]);
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L421-L483` → after: `L205-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L205-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L205-L223) · [Before (L421-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L421-L483)

```diff
-           return [Pa, ""]
-         }],
-         [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, mm => mm && mm[3] ? ["iOS", [mm[3], mm[4], mm[5] || "0"].join(".")] : ["iOS", ""]],
-         [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, mm => {
-           let xm = "";
-           return mm && mm.length >= 3 && (xm = kQ(mm[2]) ? mm[3] : mm[2]), ["watchOS", xm]
-         }],
-         [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), mm => mm && mm[2] ? [RQ, [mm[2], mm[3], mm[4] || "0"].join(".")] : [RQ, ""]],
-         [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, mm => {
-           const xm = ["Mac OS X", ""];
-           return mm && mm[1] && (xm[1] = [mm[1], mm[2], mm[3] || "0"].join(".")), xm
-         }],
-         [/Mac/i, ["Mac OS X", ""]],
-         [/CrOS/, ["Chrome OS", ""]],
-         [/Linux|debian/i, ["Linux", ""]]
-       ],
- ... (47 more removed lines; see GitHub link above)
+         };
+         null === this.db ? this.open().then(EU, (UU => {
+           this.fail(UU)
+         })) : EU(this.db)
+       }
+       fail(UU) {
+         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", UU), this.dropTails())
+       }
+       dropTails() {
+         if (null === this.db || 0 === this.tailRecordings.size) return;
+         const UU = UU => {
+           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", UU)
+         };
+         try {
+           const pU = this.db.transaction(["domTail"], "readwrite");
+           for (const UU of this.tailRecordings) pU.objectStore("domTail").delete(HU(UU));
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L486` → after: `L226-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L226-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L226-L263) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L486)

```diff
-       return xm
+       open() {
+         return this.opening ??= new Promise(((UU, pU) => {
+           const aU = indexedDB.open(EU.j, 5);
+           aU.onupgradeneeded = UU => {
+             const pU = aU.result;
+             UU.oldVersion < 1 && (pU.createObjectStore("recordings", {
+               keyPath: "recordingId"
+             }), pU.createObjectStore("videoHeaders", {
+               keyPath: ["recordingId", "segmentId"]
+             }), pU.createObjectStore("videoChunks", {
+               keyPath: ["recordingId", "segmentId", "index"]
+             }), pU.createObjectStore("videoSequences", {
+               keyPath: ["recordingId", "segmentId"]
+             }), pU.createObjectStore("telemetry", {
+               keyPath: ["recordingId", "sequence"]
+             })), UU.oldVersion < 2 && pU.createObjectStore("videoProgress", {
+ ... (22 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L490-L495` → after: `L276-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L276-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L276-L283) · [Before (L490-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L490-L495)

```diff
-       if (!xm) return mm;
-       let Qm = [];
-       try {
-         Qm = Object.keys(xm)
-       } catch (mm) {
-         Qm = []
+       return new Blob([cU.encode(`${JSON.stringify(UU)}\n`), pU], {
+         type: "text/plain"
+       })
+     }
+     class dU {
+       constructor(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
+         this.token = UU, this.relay = pU, this.nowMs = aU, this.refused = !1, this.skipUntilMs = 0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L497` → after: `L285-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L285-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L285-L299) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L497)

```diff
-       for (const am of Qm) {
+       async send(UU, pU, aU, cU, dU) {
+         if (this.goesDirect(pU, aU)) return null;
+         const HU = XU({
+             token: this.token,
+             contentType: aU,
+             target: UU
+           }, pU),
+           sU = {
+             method: "POST",
+             headers: {
+               "Content-Type": "text/plain"
+             },
+             body: HU,
+             signal: cU
+           };
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L500` → after: `L302-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L302-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L302-L304) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L500)

```diff
-           Qm = xm[am]
+           const UU = pU.byteLength <= EU.d ? await EU.e.fetch(this.relay.url, sU, HU.size, aU) : await fetch(this.relay.url, sU);
+           if (!UU.ok) throw new Error(`HTTP ${UU.status}`);
+           if (hU = await UU.json(), "refused" !== hU.outcome && ("forwarded" !== hU.outcome || !Number.isInteger(hU.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(hU)}`)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L502` → after: `L306-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L306-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L306-L307) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L502)

```diff
-           Qm = aX
+           if (!0 === (null === dU || void 0 === dU ? void 0 : dU.aborted)) throw DU;
+           return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", DU), this.skipUntilMs = this.nowMs() + 12e4, null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L504-L530` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L309) · [Before (L504-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L504-L530)

```diff
-         Object.defineProperty(mm, am, {
-           value: Qm,
-           enumerable: !0,
-           writable: !0,
-           configurable: !0
-         })
-       }
-       return mm
-     }
-     Date, Date;
-     const nX = 3e5;
-     var gX = class {
-       record(mm) {
-         if ("too-large" === mm.kind) return;
-         if ("retry-later" !== mm.kind) return void this.reset();
-         if (!mm.retryAfterMs) return;
- ... (11 more removed lines; see GitHub link above)
+         return "refused" === hU.outcome ? (console.info(`Session replay's part joiner refused to relay (${hU.reason}); uploading straight to storage.`), this.refused = !0, null) : hU.status
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L532-L536` → after: `L311-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L311-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L311-L318) · [Before (L532-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L532-L536)

```diff
-       isOpen() {
-         return this.remainingMs() > 0
-       }
-       reset() {
-         this._until = 0, this._installedAt = 0
+       beacon(UU, pU, aU, EU) {
+         if (this.goesDirect(pU, aU)) return null;
+         const cU = XU({
+           token: this.token,
+           contentType: aU,
+           target: UU
+         }, pU);
+         return EU.sendUploadBeacon(this.relay.url, cU, cU.size)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L538-L539` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L320-L321) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L538-L539)

```diff
-       constructor() {
-         this._until = 0, this._installedAt = 0
+       goesDirect(UU, pU) {
+         return this.refused || this.nowMs() < this.skipUntilMs || UU.byteLength > this.relay.maxBytes || "video/mp4" === pU
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L563` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L326) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L563)

```diff
-       return mm ? mm.split("#")[0] : mm
+       return void 0 === (null === UU || void 0 === UU ? void 0 : UU.relay) ? null : new dU(UU.token, UU.relay)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L565-L570` → after: `L328-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L328-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L328-L334) · [Before (L565-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L565-L570)

```diff
- 
-     function yX(mm) {
-       try {
-         return mm()
-       } catch (mm) {
-         return
+     class sU {
+       constructor() {
+         this.relays = new Map
+       }
+       for (UU) {
+         let pU = this.relays.get(UU.recordingId);
+         return void 0 === pU && (pU = HU(UU.partJoiner), this.relays.set(UU.recordingId, pU)), pU
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L573-L600` → after: `L337-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L337-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L337-L347) · [Before (L573-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L573-L600)

```diff
- 
-     function eX(mm, xm) {
-       const Qm = setTimeout(mm, xm);
-       return null != Qm && Qm.unref && (null == Qm || Qm.unref()), Qm
-     }
- 
-     function FX(mm, xm, Qm) {
-       return bX.apply(this, arguments)
-     }
- 
-     function bX() {
-       return (bX = iQ((function*(mm, xm, Qm) {
-         let am;
-         try {
-           return yield Promise.race([mm, new Promise(((mm, Xm) => {
-             am = eX((() => {
- ... (12 more removed lines; see GitHub link above)
+   },
+   43789: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => MU,
+       g: () => nU,
+       k: () => sU
+     });
+     var EU = aU(43774),
+       cU = aU(1572),
+       XU = aU(43787);
+     const dU = 1024;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L603-L607` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L350) · [Before (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L603-L607)

```diff
-       return VX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
-         return typeof mm
-       } : function(mm) {
-         return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
-       }, VX(mm)
+       return 6e4 + Math.ceil(UU / 16384 * 1e3)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L611-L637` → after: `L354-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L354-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L354-L361) · [Before (L611-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L611-L637)

```diff
-       return (xm = function(mm) {
-         var xm = function(mm) {
-           if ("object" != VX(mm) || !mm) return mm;
-           var xm = mm[Symbol.toPrimitive];
-           if (void 0 !== xm) {
-             var Qm = xm.call(mm, "string");
-             if ("object" != VX(Qm)) return Qm;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return String(mm)
-         }(mm);
-         return "symbol" == VX(xm) ? xm : xm + ""
-       }(xm)) in mm ? Object.defineProperty(mm, xm, {
-         value: Qm,
-         enumerable: !0,
-         configurable: !0,
- ... (11 more removed lines; see GitHub link above)
+       const cU = new FormData;
+       let XU = pU.byteLength + dU;
+       for (const [dU, HU] of Object.entries(UU.fields)) cU.append(dU, HU), XU += (0, EU.h)(dU) + (0, EU.h)(HU);
+       return cU.append("file", new Blob([pU], {
+         type: aU
+       })), {
+         form: cU,
+         byteLength: XU
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L642-L651` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L365-L366) · [Before (L642-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L642-L651)

```diff
-     function PX(mm) {
-       for (var xm = 1; arguments.length > xm; xm++) {
-         var Qm = null != arguments[xm] ? arguments[xm] : {};
-         xm % 2 ? uX(Object(Qm), !0).forEach((function(xm) {
-           DX(mm, xm, Qm[xm])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : uX(Object(Qm)).forEach((function(xm) {
-           Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
-         }))
-       }
-       return mm
+     function hU(UU, pU, aU) {
+       return new XU.d(`Segment ${UU} failed with ${pU}${null===aU?"":` (${aU})`}`, pU, aU)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L656-L684` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L370) · [Before (L656-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L656-L684)

```diff
-       var xm;
-       const Qm = globalThis._posthogChunkIds,
-         am = globalThis._debugIds;
-       if (!Qm && !am) return;
-       const Xm = Qm ? Object.keys(Qm) : [],
-         Om = am ? Object.keys(am) : [];
-       if (ZX && oX(Qm, Xm, JX) && oX(am, Om, AX)) return ZX;
-       JX = Qm ? PX({}, Qm) : void 0, AX = am ? PX({}, am) : void 0, ZX = {}, null !== (xm = tX) && void 0 !== xm || (tX = {});
-       const nm = (xm, Qm) => {
-         for (const Xm of xm) {
-           const xm = Qm[Xm];
-           if (!xm) continue;
-           const Om = null == tX ? void 0 : tX[Xm];
-           if (Om) {
-             ZX[Om] = xm;
-             continue
- ... (13 more removed lines; see GitHub link above)
+       if (UU < 200 || UU > 299) throw hU("POST", UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L687-L688` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L373-L374) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L687-L688)

```diff
-     function oX(mm, xm, Qm) {
-       return mm && Qm ? xm.length === Object.keys(Qm).length && xm.every((xm => mm[xm] === Qm[xm])) : mm === Qm
+     function vU(UU, pU) {
+       if ((UU < 200 || UU > 299) && (!pU || 412 !== UU)) throw hU("PUT", UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L690-L693` → after: `L376-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L376-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L376-L383) · [Before (L690-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L690-L693)

```diff
-     var SX = class {
-       constructor(mm, xm) {
-         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = mm, this.stackParser = xm, this.modifiers = Qm
+     async function AU(UU) {
+       var pU, aU;
+       if (UU.ok) return null;
+       let EU;
+       try {
+         EU = await UU.text()
+       } catch (cU) {
+         return console.warn("Session replay couldn't read storage's error answer", cU), null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L695` → after: `L385-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L385-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L385-L389) · [Before (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L695)

```diff
-       buildFromUnknown(mm) {
+       return null !== (pU = null === (aU = /<Code>([^<]+)<\/Code>/.exec(EU)) || void 0 === aU ? void 0 : aU[1]) && void 0 !== pU ? pU : null
+     }
+     class nU {
+       constructor(UU) {
+         var pU;
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L697-L707` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L391) · [Before (L697-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L697-L707)

```diff
-         const Qm = xm && xm.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           am = this.buildCoercingContext(Qm, xm, 0).apply(mm),
-           Xm = this.buildParsingContext(xm),
-           Om = this.parseStacktrace(am, Xm);
-         return {
-           $exception_list: this.convertToExceptionList(Om, Qm),
-           $exception_level: "error"
-         }
+         this.segmentUploadUrl = UU, this.deadline = void 0, this.relay = void 0, this.deadline = aU.deadline, this.relay = null !== (pU = aU.relay) && void 0 !== pU ? pU : null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L709-L714` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L393-L394) · [Before (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L709-L714)

```diff
-       modifyFrames(mm) {
-         var xm = this;
-         return iQ((function*() {
-           for (const Qm of mm) Qm.stacktrace && Qm.stacktrace.frames && tQ(Qm.stacktrace.frames) && (Qm.stacktrace.frames = yield xm.applyModifiers(Qm.stacktrace.frames));
-           return mm
-         }))()
+       requestPutUrl(UU) {
+         return this.presign(UU)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L716-L723` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L396-L397) · [Before (L716-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L716-L723)

```diff
-       coerceFallback(mm) {
-         var xm;
-         return {
-           type: "Error",
-           value: "Unknown error",
-           stack: null === (xm = mm.syntheticException) || void 0 === xm ? void 0 : xm.stack,
-           synthetic: !0
-         }
+       requestPostTargets(UU) {
+         return this.presign(UU)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L725-L735` → after: `L399-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L399-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L399-L430) · [Before (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L725-L735)

```diff
-       parseStacktrace(mm, xm) {
-         var Qm;
-         let am, Xm;
-         if (null != mm.cause && (am = this.parseStacktrace(mm.cause, xm)), "" != mm.stack && null != mm.stack) try {
-           Xm = this.applyChunkIds(this.stackParser(mm.stack, mm.synthetic ? xm.skipFirstLines : 0), xm.chunkIdMap)
-         } catch (mm) {}
-         return PX(PX({}, mm), {}, {
-           cause: am,
-           stack: Xm,
-           errors: null === (Qm = mm.errors) || void 0 === Qm ? void 0 : Qm.map((mm => this.parseStacktrace(mm, xm)))
-         })
+       async presign(UU) {
+         const pU = await fetch(this.segmentUploadUrl, {
+           method: "POST",
+           headers: {
+             "Content-Type": "application/json"
+           },
+           body: JSON.stringify(UU),
+           signal: this.signal(6e4)
+         });
+         if (!pU.ok) throw new XU.d(`Segment presign failed with ${pU.status}`, pU.status);
+         return await pU.json()
+       }
+       async put(UU, pU, aU, cU) {
+         const XU = await this.sendThroughRelay({
+           method: "PUT",
+           url: UU,
+ ... (16 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L737-L738` → after: `L432-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L432-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L432-L447) · [Before (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L737-L738)

```diff
-       applyChunkIds(mm, xm) {
-         return mm.map((mm => (mm.filename && xm && (mm.chunk_id = xm[mm.filename]), mm)))
+       async post(UU, pU, aU) {
+         const cU = await this.sendThroughRelay({
+           method: "POST",
+           url: UU.url,
+           fields: UU.fields
+         }, pU, aU);
+         if (null !== cU) return void DU(cU);
+         const {
+           form: XU,
+           byteLength: dU
+         } = sU(UU, pU, aU), hU = {
+           method: "POST",
+           body: XU,
+           signal: this.signal(HU(dU))
+         }, vU = dU <= EU.d ? await EU.e.fetch(UU.url, hU, dU, aU) : await fetch(UU.url, hU);
+         DU(vU.status, await AU(vU))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L740-L743` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L449-L450) · [Before (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L740-L743)

```diff
-       applyCoercers(mm, xm) {
-         for (const Qm of this.coercers)
-           if (Qm.match(mm)) return Qm.coerce(mm, xm);
-         return this.coerceFallback(xm)
+       async sendThroughRelay(UU, pU, aU) {
+         return null === this.relay ? null : await this.relay.send(UU, pU, aU, this.signal(HU(pU.byteLength)), this.deadline)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L745-L751` → after: `L452-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L452-L454) · [Before (L745-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L745-L751)

```diff
-       applyModifiers(mm) {
-         var xm = this;
-         return iQ((function*() {
-           let Qm = mm;
-           for (const mm of xm.modifiers) Qm = yield mm(Qm);
-           return Qm
-         }))()
+       signal(UU) {
+         const pU = (0, cU.A)(UU);
+         return void 0 === this.deadline ? pU : (0, cU.l)([this.deadline, pU])
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L753-L785` → after: `L456-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L456-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L456-L462) · [Before (L753-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L753-L785)

```diff
-       convertToExceptionList(mm, xm) {
-         const Qm = [],
-           am = (mm, Xm, Om) => {
-             var nm;
-             const gm = Qm.length,
-               Ym = void 0 === Xm ? PX(PX({
-                 type: "string" == typeof xm.type && xm.type.length > 0 ? xm.type : "generic"
-               }, "boolean" == typeof xm.handled ? {
-                 handled: xm.handled
-               } : void 0 === xm.handled ? {
-                 handled: !0
-               } : {}), {}, {
-                 synthetic: "boolean" == typeof xm.synthetic ? xm.synthetic : mm.synthetic,
-                 exception_id: gm
-               }) : {
-                 type: "chained",
- ... (17 more removed lines; see GitHub link above)
+     }
+     class MU {
+       async requestPutUrl(UU) {
+         return {
+           uploadUrl: "",
+           ifNoneMatch: !1
+         }
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L787-L788` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L464) · [Before (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L787-L788)

```diff
-       buildParsingContext(mm) {
-         var xm;
+       async requestPostTargets(UU) {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L790-L791` → after: `L466-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L466-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L466-L472) · [Before (L790-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L790-L791)

```diff
-           chunkIdMap: kX(this.stackParser),
-           skipFirstLines: null !== (xm = mm.skipFirstLines) && void 0 !== xm ? xm : 1
+           targets: Array.from({
+             length: UU.parts.count
+           }, (() => ({
+             url: "",
+             fields: {}
+           }))),
+           expiresInSecs: 900
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L794-L808` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L475-L476) · [Before (L794-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L794-L808)

```diff
-       getAggregateErrors(mm) {
-         try {
-           if (wQ(mm)) {
-             let Qm = Object.getPrototypeOf(mm);
-             for (let am = 0; Qm && 100 > am; am++) {
-               var xm;
-               const am = null === (xm = Object.getOwnPropertyDescriptor(Qm, "constructor")) || void 0 === xm ? void 0 : xm.value;
-               if ("function" == typeof am && "AggregateError" === am.name) {
-                 const xm = mm.errors;
-                 return tQ(xm) ? xm : void 0
-               }
-               Qm = Object.getPrototypeOf(Qm)
-             }
-           }
-         } catch (mm) {}
+       put() {
+         return Promise.resolve()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L810-L885` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L478-L479) · [Before (L810-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L810-L885)

```diff
-       buildCoercingContext(mm, xm) {
-         var Qm = this;
-         let am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           Xm = 0,
-           Om = 0,
-           nm = !1;
-         const gm = new Set,
-           Ym = [],
-           cm = {},
-           Km = function(mm, xm) {
-             let am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const Km = ym(xm, am),
-               em = Km.apply;
-             if (Km.apply = xm => {
-                 Ym.push(mm);
-                 try {
- ... (60 more removed lines; see GitHub link above)
+       post() {
+         return Promise.resolve()
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L897-L904` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L490-L491) · [Before (L897-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L897-L904)

```diff
-     function sX(mm, xm, Qm, am, Xm) {
-       const Om = {
-         platform: mm,
-         filename: xm,
-         function: "<anonymous>" === Qm ? "?" : Qm,
-         in_app: dX(xm)
-       };
-       return kQ(am) || (Om.lineno = am), kQ(Xm) || (Om.colno = Xm), Om
+     function XU() {
+       return cU()('(()=>{var UU={12:(UU,pU,aU)=>{function EU(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function cU(UU){return UU instanceof Uint8Array&&(!EU()||!Buffer.isBuffer(UU))}function XU(UU){return UU  … [truncated]
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L906-L927` → after: `L493-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L493-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L493-L526) · [Before (L906-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L906-L927)

```diff
-     const GX = (mm, xm) => {
-         const Qm = -1 !== mm.indexOf("safari-extension"),
-           am = -1 !== mm.indexOf("safari-web-extension");
-         return Qm || am ? [-1 !== mm.indexOf("@") ? mm.split("@")[0] : "?", Qm ? `safari-extension:${xm}` : `safari-web-extension:${xm}`] : [mm, xm]
-       },
-       fX = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
-       hX = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
-       UX = /\((\S*)(?::(\d+))(?::(\d+))\)/,
-       NX = (mm, xm) => {
-         const Qm = fX.exec(mm);
-         if (Qm) {
-           const [, mm, am, Xm] = Qm;
-           return sX(xm, mm, "?", +am, +Xm)
-         }
-         const am = hX.exec(mm);
-         if (am) {
- ... (6 more removed lines; see GitHub link above)
+     class dU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = UU, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(UU) {
+         return new Promise(((pU, aU) => {
+           var EU;
+           const cU = null !== (EU = this.worker) && void 0 !== EU ? EU : this.start();
+           if (null === cU) return void aU(this.failure);
+           const XU = this.nextId++;
+           this.waiting.set(XU, {
+             resolve: pU,
+             reject: aU
+           });
+           const dU = {
+ ... (18 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L929-L937` → after: `L528-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L528-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L528-L561) · [Before (L929-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L929-L937)

```diff
-       },
-       wX = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
-       IX = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
-       EX = (mm, xm) => {
-         const Qm = wX.exec(mm);
-         if (Qm) {
-           if (Qm[3] && Qm[3].indexOf(" > eval") > -1) {
-             const mm = IX.exec(Qm[3]);
-             mm && (Qm[1] = Qm[1] || "eval", Qm[3] = mm[1], Qm[4] = mm[2], Qm[5] = "")
+         return this.worker.onmessage = UU => {
+           const {
+             id: pU,
+             bytes: aU,
+             inflatedBytes: EU
+           } = UU.data, cU = this.waiting.get(pU);
+           this.waiting.delete(pU), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === cU || void 0 === cU || cU.resolve({
+             bytes: aU,
+             inflatedBytes: EU
+           })
+         }, this.worker.onerror = UU => {
+           this.broke(UU.message || "it didn't load")
+         }, this.worker.onmessageerror = () => {
+           this.broke("a reply couldn't be read")
+         }, this.worker
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L939-L947` → after: `L563-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L563-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L563-L565) · [Before (L939-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L939-L947)

```diff
-           let mm = Qm[3],
-             am = Qm[1] || "?";
-           return [am, mm] = GX(am, mm), sX(xm, mm, am, Qm[4] ? +Qm[4] : void 0, Qm[5] ? +Qm[5] : void 0)
-         }
-       },
-       BX = /\(error: (.*)\)/;
- 
-     function pX(mm, xm) {
-       return mm.filename === xm.filename && mm.function === xm.function && mm.module === xm.module && mm.lineno === xm.lineno && mm.colno === xm.colno
+           of this.waiting.values()) aU(UU);
+         this.waiting.clear()
+       }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L951-L965` → after: `L575-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L575-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L575-L578) · [Before (L951-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L951-L965)

```diff
-       for (let xm = 1; 10 >= xm; xm++) {
-         const Qm = mm.length - 2 * xm;
-         if (0 > Qm) break;
-         let am = !0;
-         for (let Xm = 0; xm > Xm; Xm++)
-           if (!pX(mm[Qm + Xm], mm[Qm + xm + Xm])) {
-             am = !1;
-             break
-           } if (am) {
-           for (let am = 0; xm > am; am++) mm[Qm + am] = mm[Qm + xm + am];
-           return mm.length = Qm + xm, {
-             start: Qm,
-             length: xm
-           }
-         }
+       const pU = (new TextEncoder).encode(UU);
+       return {
+         bytes: (0, EU.b)(pU),
+         inflatedBytes: pU.byteLength
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L969-L992` → after: `L589-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L589-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L589-L592) · [Before (L969-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L969-L992)

```diff
-     function MX(mm, xm) {
-       const Qm = xm.start + xm.length,
-         am = WX(mm, xm);
-       am && mm.splice(Qm + am === mm.length ? Qm : xm.start, am)
-     }
- 
-     function iX(mm, xm) {
-       let Qm = xm.start;
-       for (; Qm > 0 && pX(mm[Qm - 1], mm[Qm - 1 + xm.length]);) Qm--;
-       return xm.start - Qm
-     }
- 
-     function WX(mm, xm) {
-       const Qm = xm.start + xm.length;
-       let am = Qm;
-       for (; mm.length > am && pX(mm[am], mm[am - xm.length]);) am++;
- ... (8 more removed lines; see GitHub link above)
+     function XU() {
+       const UU = performance.now(),
+         pU = Date.now();
+       return Math.abs(pU - (UU + cU)) > EU && (cU = pU - UU), UU + cU
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L995-L1102` → after: `L603-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L603-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L603-L610) · [Before (L995-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L995-L1102)

```diff
-     function qX(mm, xm, Qm) {
-       for (let am = 0; mm.length > am; am++) {
-         const Xm = mm[(xm + am) % mm.length],
-           Om = mm[(Qm + am) % mm.length];
-         if (Xm !== Om) return Om > Xm
-       }
-       return !1
-     }
-     var zX = class {
-         match(mm) {
-           return this.isDOMException(mm) || this.isDOMError(mm)
-         }
-         coerce(mm, xm) {
-           const Qm = oQ(mm.stack);
-           return {
-             type: this.getType(mm),
- ... (92 more removed lines; see GitHub link above)
+     function dU() {
+       return {
+         segmentUploadUrl: `${XU.clientSideServerUrls.indexUrl}${EU.m}`,
+         manifestUrl: `${XU.clientSideServerUrls.indexUrl}${EU.h}`,
+         timeline: {
+           url: `${XU.clientSideServerUrls.indexUrl}${cU.o}`,
+           maxEvents: cU.g,
+           maxBodyBytes: cU.e
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1124-L1245` → after: `L614-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L614-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L614-L622) · [Before (L1124-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L1124-L1245)

```diff
-     var QO = class {
-         match(mm) {
-           return "object" == typeof mm && null !== mm
-         }
-         coerce(mm, xm) {
-           var Qm, am;
-           const Xm = this.getErrorPropertyFromObject(mm);
-           return Xm ? xm.apply(Xm) : {
-             type: this.getType(mm),
-             value: this.getValue(mm),
-             stack: null !== (Qm = this.getStack(mm)) && void 0 !== Qm ? Qm : null === (am = xm.syntheticException) || void 0 === am ? void 0 : am.stack,
-             level: this.isSeverityLevel(mm.level) ? mm.level : "error",
-             synthetic: !0
-           }
-         }
-         getType(mm) {
- ... (106 more removed lines; see GitHub link above)
+   },
+   43774: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => cU,
+       e: () => dU,
+       h: () => XU
+     });
+     var EU = aU(2331);
+     const cU = 32768;
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1248-L1252` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L625) · [Before (L1248-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L1248-L1252)

```diff
-       var xm;
-       return mm ? {
-         enabled: null !== (xm = mm.enabled) && void 0 !== xm ? xm : vO.enabled,
-         max_bytes: yO(mm.max_bytes, vO.max_bytes)
-       } : PX({}, vO)
+       return (new TextEncoder).encode(UU).byteLength
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1254-L1256` → after: `L627-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L627-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L627-L629) · [Before (L1254-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L1254-L1256)

```diff
-     var KO = class {
-       constructor(mm) {
-         this._entries = [], this._totalBytes = 0, this._config = cO(mm)
+     const dU = new class {
+       constructor() {
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1258-L1259` → after: `L631-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L631-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L631-L648) · [Before (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L1258-L1259)

```diff
-       setConfig(mm) {
-         this._config = cO(mm), this._trimToMaxBytes()
+       async fetch(UU, pU, aU, cU, XU) {
+         if (this.inFlightBytes + aU > 49152) return await fetch(UU, pU);
+         this.inFlightBytes += aU, this.countLabel(cU, 1), null === XU || void 0 === XU || XU(!0);
+         const dU = () => {
+           this.inFlightBytes -= aU, this.countLabel(cU, -1)
+         };
+         let HU;
+         try {
+           HU = await fetch(UU, {
+             ...pU,
+             keepalive: !0
+           })
+         } catch (hU) {
+           var sU;
+           if (dU(), null !== (sU = pU.signal) && void 0 !== sU && sU.aborted || (0, EU.c)()) throw hU;
+           return console.info("Session replay keepalive request failed; retrying without keepalive.", hU), null === XU || void 0 === XU || XU(!1), await fetch(UU, pU)
+ ... (2 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1261-L1296` → after: `L650-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L650-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L650-L652) · [Before (L1261-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L1261-L1296)

```diff
-       add(mm) {
-         const xm = function(mm) {
-           let xm;
-           try {
-             xm = VQ(mm)
-           } catch (mm) {
-             return
-           }
-           try {
-             const mm = JSON.parse(xm);
-             if (!AQ(mm)) return;
-             const Qm = mm,
-               am = Qm[nO],
-               Xm = Qm[gO];
-             if (!oQ(am) || 0 === am.trim().length) return;
-             if (!oQ(Xm) && !dQ(Xm)) return;
- ... (20 more removed lines; see GitHub link above)
+       isInFlight(UU) {
+         var pU;
+         return (null !== (pU = this.inFlightLabels.get(UU)) && void 0 !== pU ? pU : 0) > 0
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1298-L1299` → after: `L654-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L654-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L654-L658) · [Before (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L1298-L1299)

```diff
-       getAttachable() {
-         return this._entries.map((mm => mm.step))
+       sendBeacon(UU, pU) {
+         const aU = XU(pU);
+         return !(this.inFlightBytes + aU > 57344) && this.beaconSent(navigator.sendBeacon(UU, new Blob([pU], {
+           type: "text/plain"
+         })), aU)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1301-L1302` → after: `L660-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L660-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L660-L661) · [Before (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L1301-L1302)

```diff
-       clear() {
-         this._entries = [], this._totalBytes = 0
+       sendUploadBeacon(UU, pU, aU) {
+         return !(this.inFlightBytes + aU > 40960) && this.beaconSent(navigator.sendBeacon(UU, pU), aU)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1304-L1305` → after: `L663-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L663-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L663-L665) · [Before (L1304-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L1304-L1305)

```diff
-       size() {
-         return this._entries.length
+       countLabel(UU, pU) {
+         var aU;
+         void 0 !== UU && this.inFlightLabels.set(UU, (null !== (aU = this.inFlightLabels.get(UU)) && void 0 !== aU ? aU : 0) + pU)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1307-L1311` → after: `L667-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L667-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L667-L670) · [Before (L1307-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L1307-L1311)

```diff
-       _trimToMaxBytes() {
-         for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
-           const mm = this._entries.shift();
-           mm && (this._totalBytes -= mm.bytes)
-         }
+       beaconSent(UU, pU) {
+         return UU && (this.inFlightBytes += pU, setTimeout((() => {
+           this.inFlightBytes -= pU
+         }), 1e4)), UU
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1320-L1321` → after: `L673-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L673-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L673-L687) · [Before (L1320-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L1320-L1321)

```diff
-     const eO = mm => {
-       if ("string" != typeof mm) return mm;
+   },
+   43776: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => HU
+     });
+     var EU = aU(43774),
+       cU = aU(1572);
+     const XU = 6e4;
+     async function dU(UU) {
+       if (!UU.ok) return 413 === UU.status ? "refused" : "retryLater";
+       const pU = await UU.json();
+       return "rejected" in pU ? (console.warn(`Session replay manifest refused: ${pU.reason}`), pU.retryable ? "retryLater" : "refused") : "uploaded"
+     }
+     async function HU(UU, pU) {
+       const aU = JSON.stringify(pU);
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1323` → after: `L689-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L689-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L689-L697) · [Before (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L1323)

```diff
-         return JSON.parse(mm)
+         const pU = await EU.e.fetch(UU, {
+           method: "POST",
+           headers: {
+             "Content-Type": "text/plain"
+           },
+           body: aU,
+           signal: (0, cU.A)(XU)
+         }, (0, EU.h)(aU));
+         return await dU(pU)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1325` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L699) · [Before (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L1325)

```diff
-         return mm
+         return console.warn("Session replay manifest upload failed.", HU), "retryLater"
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1400-L1412` → after: `L714-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L714-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L714-L744) · [Before (L1400-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L1400-L1412)

```diff
-       if (null == mm) return {};
-       var Qm, am, Xm = function(mm, xm) {
-         if (null == mm) return {};
-         var Qm = {};
-         for (var am in mm)
-           if ({}.hasOwnProperty.call(mm, am)) {
-             if (xm.includes(am)) continue;
-             Qm[am] = mm[am]
-           } return Qm
-       }(mm, xm);
-       if (Object.getOwnPropertySymbols) {
-         var Om = Object.getOwnPropertySymbols(mm);
-         for (am = 0; Om.length > am; am++) xm.includes(Qm = Om[am]) || {}.propertyIsEnumerable.call(mm, Qm) && (Xm[Qm] = mm[Qm])
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cU;
+       const {
+         domSegments: HU,
+         ...sU
+       } = UU.manifest, hU = () => ({
+         ...UU,
+         manifest: {
+           ...sU,
+           videoSegments: [],
+           telemetrySegments: [],
+           games: []
+         },
+         creatorGrants: []
+       }), DU = (0, EU.h)(JSON.stringify(hU())), vU = [];
+       let AU = {
+           request: hU(),
+ ... (15 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1414-L1445` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L746) · [Before (L1414-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L1414-L1445)

```diff
-       return Xm
-     }
-     const TO = "[redacted]",
-       rO = /^[A-Za-z0-9+/\n\r]+=*$/,
-       dO = /^[A-Za-z0-9_-]+={0,2}$/,
-       sO = /[-_]/,
-       GO = /^data:[^,\s]*;base64,/i,
-       fO = /^[A-Za-z0-9+/_-]+={0,2}$/,
-       hO = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
-       UO = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
-       NO = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
-       wO = /[\s<>"]/,
-       IO = new RegExp(NO.source, "i"),
-       EO = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
-       BO = new RegExp(`^${EO.source}`, "i"),
-       pO = new RegExp(EO.source, "gi"),
- ... (16 more removed lines; see GitHub link above)
+       return vU.push(AU), vU
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1549-L1585` → after: `L751-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L751-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L751-L766) · [Before (L1549-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L1549-L1585)

```diff
-       const bm = null === em ? ym.value : `${ym.value}?${em.value}`;
-       bm !== Om.hash.slice(1) && (Om.hash = bm, cm = !0);
-       const Vm = gm ? null != em ? em : ym : Km;
-       return (cm ? vn(Om.toString()) : am) + (Vm.lastFieldSensitive ? "" : Xm)
-     }
- 
-     function Yn(mm, xm) {
-       return mm.replace(NO, (Qm => function(mm, xm) {
-         const Qm = function(mm) {
-           if (!mm.includes("://")) return [];
-           const xm = [...mm.matchAll(pO)].map((mm => mm.index)),
-             Qm = [],
-             am = {
-               query: !1,
-               fragment: !1,
-               fragmentQuery: !1
- ... (21 more removed lines; see GitHub link above)
+       return [...UU.creatorGrants.map((UU => ({
+         list: "creatorGrants",
+         value: UU
+       }))), ...UU.manifest.games.map((UU => ({
+         list: "games",
+         value: UU
+       }))), ...UU.manifest.videoSegments.map((UU => ({
+         list: "videoSegments",
+         value: UU
+       }))), ...UU.manifest.telemetrySegments.map((UU => ({
+         list: "telemetrySegments",
+         value: UU
+       }))), ...(null !== (pU = UU.manifest.domSegments) && void 0 !== pU ? pU : []).map((UU => ({
+         list: "domSegments",
+         value: UU
+       })))]
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1589` → after: `L770-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L770-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L770-L776) · [Before (L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L1589)

```diff
-       return mm.replace(hO, TO)
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cU;
+       return HU(UU, sU(UU), pU).map((UU => {
+         let {
+           request: pU
+         } = UU;
+         return pU
+       }))
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1591-L1598` → after: `L778-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L778-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L778-L786) · [Before (L1591-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L1591-L1598)

```diff
- 
-     function cn(mm) {
-       let xm = 0,
-         Qm = !1;
-       for (let am = mm.length - 1; am >= 0; am--) {
-         let Xm = mm.charCodeAt(am) - 48;
-         if (0 > Xm || Xm > 9) return !1;
-         Qm && (Xm *= 2, Xm > 9 && (Xm -= 9)), xm += Xm, Qm = !Qm
+   },
+   43787: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => EU
+     });
+     class EU extends Error {
+       constructor(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         super(UU), this.status = pU, this.storageCode = aU
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1715-L1833` → after: `L819-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L819-L820) · [Before (L1715-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L1715-L1833)

```diff
-         stringValue: XX(String(mm))
-       }
-     }
- 
-     function bn(mm, xm, Qm, am) {
-       const Xm = [],
-         Om = Math.min(mm.length, 1e3);
-       let nm = 0;
-       for (; Om > nm && Qm.remainingNodes > 0; nm++) try {
-         const Om = nm in mm ? mm[nm] : void 0;
-         if (rQ(Om)) continue;
-         Xm.push(Fn(Om, xm, Qm, am))
-       } catch (mm) {
-         Xm.push({
-           stringValue: aX
-         })
- ... (103 more removed lines; see GitHub link above)
+         count: Math.ceil(UU.segmentDurationMs / UU.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * UU.bitrate / 8 * (UU.partDurationMs / 1e3)) + 32768
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L1836-L12783` → after: `L823-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L823-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/338.js#L823-L824) · [Before (L1836-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/338.js#L1836-L12783)

```diff
- 
-     function kn(mm, xm, Qm, am) {
-       const Xm = mm.level || "info",
-         {
-           text: Om,
-           number: nm
-         } = Jn[Xm] || An,
-         gm = function() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-           return String(mm) + "000000"
-         }(dQ(am) ? am : void 0),
-         Ym = {};
-       xm.distinctId && (Ym.posthogDistinctId = xm.distinctId), xm.sessionId && (Ym.sessionId = xm.sessionId), xm.windowId && (Ym["window.id"] = xm.windowId), rQ(xm.sessionStartTimestamp) || (Ym.sessionStartTimestamp = String(xm.sessionStartTimestamp)), rQ(xm.lastActivityTimestamp … [truncated]
-       const cm = PX({}, Ym),
-         Km = mm.attributes;
-       if (Km) {
- ... (10932 more removed lines; see GitHub link above)
+     const HU = 24576,
+       sU = (Math.ceil(HU / 3), 432e5)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/339.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/339.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/339.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/339.js#L4-L6)

```diff
-   43426: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       playDocsSound: () => Ym
+   44990: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => EU,
+       d: () => cU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L8-L26` → after: `L9-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L9-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/339.js#L9-L87) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/339.js#L8-L26)

```diff
-     var am = Qm(8598),
-       Xm = Qm(14117),
-       Om = Qm(1485),
-       nm = Qm(14109);
-     const gm = new Map;
- 
-     function Ym(mm, xm, Qm, Ym, cm) {
-       let Km, ym = 0;
-       if (xm) Km = new am.Howl({
-         src: [`${Om.clientSideServerUrls.staticUrl}/sounds/music/${mm}.mp3`],
-         html5: !0,
-         volume: Qm
-       });
-       else {
-         const xm = (0, Xm.s)(mm);
-         ym = xm.ms / 1e3, Km = gm.get(mm), Km || (Km = new am.Howl({
- ... (3 more removed lines; see GitHub link above)
+     const EU = "The world isn't loaded, so no blocks can be seen.",
+       cU = "The world isn't loaded, so nothing in it can be seen."
+   },
+   45120: (UU, pU, aU) => {
+     aU.d(pU, {
+       B: () => oU,
+       C: () => NU,
+       D: () => SU,
+       G: () => GU,
+       H: () => sp,
+       J: () => YU,
+       L: () => jU,
+       O: () => iU,
+       P: () => uU,
+       Q: () => OU,
+       U: () => Ep,
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L28-L36` → after: `L89-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L89-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/339.js#L89-L362) · [Before (L28-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/339.js#L28-L36)

```diff
-       const em = xm ? Km.play() : (0, nm.e)(Km, Qm);
-       Ym > 0 && Km.seek(Ym, em);
-       const Fm = () => {
-         const mm = Km.duration();
-         return xm || mm > 0 ? mm : ym
-       };
-       let bm = !1;
-       const Vm = mm => {
-           bm || (bm = !0, Km.off("play", Dm, em), Km.off("end", um, em), Km.off("loaderror", tm), Km.off("playerror", Pm, em), xm && Km.unload(), cm.onEnd(mm))
+     }
+ 
+     function NU(UU) {
+       return ZU.add(UU), () => {
+         ZU.delete(UU)
+       }
+     }
+ 
+     function LU() {
+       (0, sU.i)(HU.s.Menu, (0, dU.C)() ? 0 : HU.s.Menu)
+     }
+ 
+     function GU() {
+       WU = !1, qU = 0, LU(), ap()
+     }
+ 
+ ... (258 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L38-L39` → after: `L364-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L364-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/339.js#L364-L424) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/339.js#L38-L39)

```diff
-         Dm = () => {
-           cm.onPlay(Fm())
+         events: {
+           hotbarSlotRequested: {
+             watch: () => () => {}
+           },
+           hotbarScrolled: {
+             watch: () => () => {}
+           },
+           hotbarDropRequested: {
+             watch: () => () => {}
+           },
+           inventoryDropRequested: {
+             watch: () => () => {}
+           },
+           numberKeyPressed: {
+             watch: () => () => {}
+           },
+ ... (45 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L41-L42` → after: `L426-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L426-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/339.js#L426-L500) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/339.js#L41-L42)

```diff
-         um = () => {
-           Vm(!1)
+         commands: {
+           selectHotbarSlot: dU,
+           removeInventoryItem: () => !1,
+           swapInventorySlots: () => !1,
+           moveInventoryItem: () => !1,
+           quickMoveInventoryItem: () => null,
+           closeChest: dU,
+           setInventoryOpen: dU,
+           changeIronChestPasskey: dU,
+           dragReplayCamera: dU,
+           applyTemporaryThirdPerson: dU,
+           holdEmoteWheel: dU,
+           recordFlyingMiddleText: dU,
+           focusCrafting: dU,
+           craftRecipe: () => ({
+             Es: 0,
+ ... (59 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L44-L45` → after: `L502-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L502-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/339.js#L502-L508) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/339.js#L44-L45)

```diff
-         Pm = (xm, Qm) => {
-           console.error(`Could not play docs sound ${mm}`, Qm), Vm(!0)
+         queries: {
+           enchantingOffer: () => ({
+             perks: [],
+             options: []
+           }),
+           worldCodeAiChunk: () => EU.c,
+           worldCodeAiGameState: () => EU.d
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L47-L71` → after: `L510-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L510-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/339.js#L510-L525) · [Before (L47-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/339.js#L47-L71)

```diff
-         tm = (Qm, am) => {
-           xm || gm.get(mm) !== Km || (gm.delete(mm), Km.unload()), Pm(Qm, am)
-         };
-       return Km.on("play", Dm, em), Km.once("end", um, em), Km.once("loaderror", tm), Km.once("playerror", Pm, em), {
-         pause: () => {
-           Km.pause(em)
-         },
-         resume: () => {
-           Km.play(em)
-         },
-         seek: mm => {
-           const xm = Fm(),
-             Qm = Math.max(mm, 0);
-           Km.seek(xm > 0 ? Math.min(Qm, xm) : Qm, em)
-         },
-         gJ: () => {
- ... (9 more removed lines; see GitHub link above)
+         lookups: {
+           localPos: () => HU,
+           targetedBlockPos: () => null,
+           blockAtViewPoint: () => null,
+           momentumFrac: () => 0,
+           screenPos: () => ({
+             x: 0,
+             y: 0
+           }),
+           cameraZoom: () => 0,
+           freeCameraPos: () => null,
+           blocksStandingOn: () => [],
+           dropAhead: () => !1,
+           replayCamera: () => null,
+           leaveGameReloadsPage: () => !1,
+           codeBlockClickable: () => !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (551 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4)

```diff
-   44033: (mm, xm, Qm) => {
+   43838: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6-L8)

```diff
-       c: () => gm,
-       f: () => cm,
-       j: () => Ym
+       d: () => Wh,
+       f: () => UM
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10-L55` → after: `L9-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L9-L159) · [Before (L10-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L10-L55)

```diff
-     var am = Qm(43830),
-       Xm = Qm(43756),
-       Om = Qm(43982),
-       nm = Qm(43863);
-     class gm {
-       get Pxm() {
-         return this._isDisposed
-       }
-       constructor(mm, xm, Qm) {
-         let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Om = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           gm = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           Ym = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           cm = arguments.length > 7 ? arguments[7] : void 0,
-           Km = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, nm.e)(), mm && mm.Vxm ? this._engine = mm.Vxm().mD() : this._engine = mm, this._updatable = Qm, this._instanced = gm, this._divisor = cm || 1, this._label = Km, xm instanceof am.d ? (this._data = null, this._buffer = x … [truncated]
- ... (30 more removed lines; see GitHub link above)
+     const EU = "0.9.4",
+       cU = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: EU
+       };
+     var XU = cU;
+     const dU = "$early_access_features",
+       HU = "$active_feature_flags",
+       sU = "$feature_flag_details",
+       hU = "$feature_flag_errors",
+       DU = "$feature_flag_evaluated_at",
+       vU = "$feature_flag_request_id",
+       AU = "$minimal_flag_called_events",
+       nU = "$enabled_feature_flags",
+ ... (135 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L57-L70` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L161) · [Before (L57-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L57-L70)

```diff
-       }
-       update(mm) {
-         this.create(mm)
-       }
-       updateDirectly(mm, xm, Qm) {
-         let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, mm, am ? xm : xm * Float32Array.BYTES_PER_ELEMENT, Qm ? Qm * this.byteStride : void 0), this._data = 0 === xm && void 0 === Qm ? mm : null)
-       }
-       _increaseReferences() {
-         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
-       }
-       dispose() {
-         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
-       }
+       }))) && void 0 !== pU ? pU : "null"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L72-L118` → after: `L163-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L163-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L163-L175) · [Before (L72-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L72-L118)

```diff
-     class Ym {
-       get Pxm() {
-         return this._isDisposed
-       }
-       get instanceDivisor() {
-         return this._instanceDivisor
-       }
-       set instanceDivisor(mm) {
-         const xm = 0 != mm;
-         this._instanceDivisor = mm, xm !== this._instanced && (this._instanced = xm, this._computeHashCode())
-       }
-       get _maxVerticesCount() {
-         const mm = this.getData();
-         return mm ? Array.isArray(mm) ? mm.length / (this.byteStride / 4) - this.byteOffset / 4 : (mm.byteLength - this.byteOffset) / this.byteStride : 0
-       }
-       constructor(mm, xm, Qm, am, Xm, nm, ym, em, Fm, bm) {
- ... (31 more removed lines; see GitHub link above)
+     const ba = Object.prototype,
+       Ca = ba.hasOwnProperty,
+       ra = ba.toString,
+       Ta = Array.isArray || function(UU) {
+         return "[object Array]" === ra.call(UU)
+       },
+       fa = UU => "function" == typeof UU,
+       Wa = UU => UU === Object(UU) && !Ta(UU),
+       qa = UU => {
+         if (Wa(UU)) {
+           for (const pU in UU)
+             if (Ca.call(UU, pU)) return !1;
+           return !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L121-L138` → after: `L209-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L209-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L209-L219) · [Before (L121-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L121-L138)

```diff
-       _computeHashCode() {
-         this.hashCode = (Ym._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
-       }
-       _rebuild() {
-         this._buffer?._rebuild()
-       }
-       getKind() {
-         return this._kind
-       }
-       isUpdatable() {
-         return this._buffer.isUpdatable()
-       }
-       getData() {
-         return this._buffer.getData()
-       }
-       getFloatData(mm, xm) {
- ... (2 more removed lines; see GitHub link above)
+     }
+ 
+     function Ga(UU) {
+       return "u" > typeof Event && Sa(UU, Event)
+     }
+ 
+     function Sa(UU, pU) {
+       try {
+         return UU instanceof pU
+       } catch (UU) {
+         return !1
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L140-L141` → after: `L221-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L221-L231) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L140-L141)

```diff
-       getBuffer() {
-         return this._buffer.getBuffer()
+     }
+     const ia = [!0, "true", 1, "1", "yes"],
+       ja = UU => na(ia, UU),
+       ea = [!1, "false", 0, "0", "no"];
+ 
+     function Qa(UU, pU, aU, EU, cU, XU, dU) {
+       try {
+         var HU = UU[XU](dU),
+           sU = HU.value
+       } catch (UU) {
+         return void aU(UU)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L143-L144` → after: `L233-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L233-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L233-L251) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L143-L144)

```diff
-       getWrapperBuffer() {
-         return this._buffer
+       HU.done ? pU(sU) : Promise.resolve(sU).then(EU, cU)
+     }
+ 
+     function ta(UU) {
+       return function() {
+         var pU = this,
+           aU = arguments;
+         return new Promise((function(EU, cU) {
+           var XU = UU.apply(pU, aU);
+ 
+           function dU(UU) {
+             Qa(XU, EU, cU, dU, HU, "next", UU)
+           }
+ 
+           function HU(UU) {
+             Qa(XU, EU, cU, dU, HU, "throw", UU)
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L146-L147` → after: `L253-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L253-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L253-L279) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L146-L147)

```diff
-       getStrideSize() {
-         return this.byteStride / (0, Om.q)(this.type)
+     }
+     const Ja = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       ya = new Map,
+       ka = function(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!UU) return !1;
+         const aU = function(UU, pU) {
+             let aU = "";
+             for (let EU = 0; pU.length > EU; EU++) {
+               const UU = pU[EU];
+               aU += UU.length + ":" + UU
+             }
+             return UU.length + ":" + UU + "|" + pU.length + ":" + aU
+           }(UU, pU),
+           EU = ya.get(aU);
+         if (void 0 !== EU) return EU;
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L149-L150` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L281-L283) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L149-L150)

```diff
-       rxm() {
-         return this.byteOffset / (0, Om.q)(this.type)
+       _applyRefill(UU, pU) {
+         const aU = Math.floor((pU - UU.lastAccess) / this._refillInterval);
+         aU > 0 && (UU.tokens = Math.min(UU.tokens + aU * this._refillRate, this._bucketSize), UU.lastAccess = UU.lastAccess + aU * this._refillInterval)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L152-L153` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L285-L293) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L152-L153)

```diff
-       getSize() {
-         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, Om.q)(this.type) : this._size
+       consumeRateLimit(UU) {
+         var pU;
+         const aU = Date.now(),
+           EU = String(UU);
+         let cU = this._buckets[EU];
+         return cU ? this._applyRefill(cU, aU) : (cU = {
+           tokens: this._bucketSize,
+           lastAccess: aU
+         }, this._buckets[EU] = cU), 0 === cU.tokens || (cU.tokens--, 0 === cU.tokens && (null === (pU = this._onBucketRateLimited) || void 0 === pU || pU.call(this, UU)), 0 === cU.tokens)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L155-L156` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L295-L296) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L155-L156)

```diff
-       getIsInstanced() {
-         return this._instanced
+       stop() {
+         this._buckets = {}
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L158-L159` → after: `L298-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L298-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L298-L484) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L158-L159)

```diff
-       getInstanceDivisor() {
-         return this._instanceDivisor
+     };
+     const ma = "Mobile",
+       wa = "Android",
+       Oa = "Tablet",
+       UE = "Android Tablet",
+       pE = "iPad",
+       aE = "Apple Watch",
+       EE = "Safari",
+       cE = "BlackBerry",
+       XE = "Samsung Internet",
+       dE = "Chrome",
+       HE = "Chrome iOS",
+       sE = "Internet Explorer",
+       hE = "Internet Explorer Mobile",
+       DE = "Opera",
+       vE = "Microsoft Edge",
+ ... (171 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L161-L162` → after: `L486-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L486-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L486-L495) · [Before (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L161-L162)

```diff
-       create(mm) {
-         this._buffer.create(mm), this._alignBuffer()
+       return pU
+     }
+ 
+     function Xc(UU, pU) {
+       if (!pU) return UU;
+       let aU = [];
+       try {
+         aU = Object.keys(pU)
+       } catch (UU) {
+         aU = []
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L164-L165` → after: `L497-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L497-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L497-L509) · [Before (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L164-L165)

```diff
-       update(mm) {
-         this._buffer.update(mm), this._alignBuffer()
+       for (const EU of aU) {
+         let aU;
+         try {
+           aU = pU[EU]
+         } catch (UU) {
+           aU = Ec
+         }
+         Object.defineProperty(UU, EU, {
+           value: aU,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L167-L169` → after: `L511-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L511-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L511-L533) · [Before (L167-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L167-L169)

```diff
-       updateDirectly(mm, xm) {
-         let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._buffer.updateDirectly(mm, xm, void 0, Qm), this._alignBuffer()
+       return UU
+     }
+     Date, Date;
+     const dc = 3e5;
+     var Hc = class {
+       record(UU) {
+         if ("too-large" === UU.kind) return;
+         if ("retry-later" !== UU.kind) return void this.reset();
+         if (!UU.retryAfterMs) return;
+         const pU = this.isOpen(),
+           aU = Date.now(),
+           EU = Math.min(UU.retryAfterMs, dc);
+         if (!pU) return this._installedAt = aU, void(this._until = aU + EU);
+         this._until = Math.max(this._until, Math.min(aU + EU, this._installedAt + dc))
+       }
+       remainingMs() {
+ ... (7 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L171-L172` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L535-L536) · [Before (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L171-L172)

```diff
-       dispose() {
-         this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
+       reset() {
+         this._until = 0, this._installedAt = 0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L174-L177` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L538-L539) · [Before (L174-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L174-L177)

```diff
-       forEach(mm, xm) {
-         (0, Om.i)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, mm, this.normalized, ((mm, Qm) => {
-           for (let am = 0; am < this._size; am++) xm(mm[am], Qm + am)
-         }))
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L179` → after: `L541-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L541-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L541-L546) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L179)

```diff
-       _alignBuffer() {}
+     };
+     const sc = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
+ 
+     function hc(UU, pU) {
+       return "string" == typeof(aU = UU) && sc.test(aU) ? UU : pU();
+       var aU
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L182-L204` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L549-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L549-L559) · [Before (L182-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L182-L204)

```diff
-     function cm(mm) {
-       switch (mm) {
-         case Ym.UVKind:
-         case Ym.UV2Kind:
-         case Ym.UV3Kind:
-         case Ym.UV4Kind:
-         case Ym.UV5Kind:
-         case Ym.UV6Kind:
-           return 2;
-         case Ym.NormalKind:
-         case Ym.PositionKind:
-           return 3;
-         case Ym.ColorKind:
-         case Ym.ColorInstanceKind:
-         case Ym.MatricesIndicesKind:
-         case Ym.MatricesIndicesExtraKind:
- ... (7 more removed lines; see GitHub link above)
+     function Dc(UU, pU) {
+       const aU = new Error(pU);
+       try {
+         Object.defineProperty(aU, "name", {
+           value: UU,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (UU) {}
+       return aU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L208` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L563) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L208)

```diff
-       return mm instanceof Int8Array ? Ym.BYTE : mm instanceof Uint8Array ? Ym.UNSIGNED_BYTE : mm instanceof Int16Array ? Ym.SHORT : mm instanceof Uint16Array ? Ym.UNSIGNED_SHORT : mm instanceof Int32Array ? Ym.INT : mm instanceof Uint32Array ? Ym.UNSIGNED_INT : Ym.FLOAT
+       return UU ? UU.split("#")[0] : UU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L224-L251` → after: `L566-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L566-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L566-L570) · [Before (L224-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L224-L251)

```diff
-     function Om(mm, xm, Qm, am) {
-       switch (xm) {
-         case 5120: {
-           let xm = mm.getInt8(Qm);
-           return am && (xm = Math.max(xm / 127, -1)), xm
-         }
-         case 5121: {
-           let xm = mm.getUint8(Qm);
-           return am && (xm /= 255), xm
-         }
-         case 5122: {
-           let xm = mm.getInt16(Qm, !0);
-           return am && (xm = Math.max(xm / 32767, -1)), xm
-         }
-         case 5123: {
-           let xm = mm.getUint16(Qm, !0);
- ... (12 more removed lines; see GitHub link above)
+     function Ac(UU) {
+       try {
+         return UU()
+       } catch (UU) {
+         return
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L255-L283` → after: `L574-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L574-L576) · [Before (L255-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L255-L283)

```diff
-     function nm(mm, xm, Qm, am, Om) {
-       switch (xm) {
-         case 5120:
-           am && (Om = Math.round(127 * Om)), mm.setInt8(Qm, Om);
-           break;
-         case 5121:
-           am && (Om = Math.round(255 * Om)), mm.setUint8(Qm, Om);
-           break;
-         case 5122:
-           am && (Om = Math.round(32767 * Om)), mm.setInt16(Qm, Om, !0);
-           break;
-         case 5123:
-           am && (Om = Math.round(65535 * Om)), mm.setUint16(Qm, Om, !0);
-           break;
-         case 5131:
-           mm.setUint16(Qm, (0, Xm.h)(Om), !0);
- ... (13 more removed lines; see GitHub link above)
+     function nc(UU, pU) {
+       const aU = setTimeout(UU, pU);
+       return null != aU && aU.unref && (null == aU || aU.unref()), aU
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L286-L301` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L579-L580) · [Before (L286-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L286-L301)

```diff
-     function gm(mm) {
-       switch (mm) {
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
-         default:
-           throw new Error(`Invalid type '${mm}'`)
-       }
+     function Mc(UU, pU, aU) {
+       return Kc.apply(this, arguments)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L304-L323` → after: `L583-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L583-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L583-L597) · [Before (L304-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L304-L323)

```diff
-     function Ym(mm, xm, Qm, am, Xm, Ym, cm, Km) {
-       const ym = new Array(am),
-         em = new Array(am);
-       if (mm instanceof Array) {
-         let Xm = xm / 4;
-         const Om = Qm / 4;
-         for (let xm = 0; xm < Ym; xm += am) {
-           for (let xm = 0; xm < am; xm++) ym[xm] = em[xm] = mm[Xm + xm];
-           Km(em, xm);
-           for (let xm = 0; xm < am; xm++) ym[xm] !== em[xm] && (mm[Xm + xm] = em[xm]);
-           Xm += Om
-         }
-       } else {
-         const Fm = ArrayBuffer.isView(mm) ? new DataView(mm.buffer, mm.byteOffset, mm.byteLength) : new DataView(mm),
-           bm = gm(Xm);
-         for (let mm = 0; mm < Ym; mm += am) {
- ... (4 more removed lines; see GitHub link above)
+     function Kc() {
+       return (Kc = ta((function*(UU, pU, aU) {
+         let EU;
+         try {
+           return yield Promise.race([UU, new Promise(((UU, cU) => {
+             EU = nc((() => {
+               try {
+                 null == aU || aU(), UU()
+               } catch (UU) {
+                 cU(UU)
+               }
+             }), pU)
+           }))])
+         } finally {
+           clearTimeout(EU)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L325` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L599) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L325)

```diff
-       }
+       }))).apply(this, arguments)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L328-L348` → after: `L602-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L602-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L602-L607) · [Before (L328-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L328-L348)

```diff
-     function cm(mm, xm, Qm, Xm, Om, nm, cm, Km) {
-       const ym = xm * gm(Qm),
-         em = cm * xm;
-       if (5126 !== Qm || Om !== ym) {
-         const am = new Float32Array(em);
-         return Ym(mm, Xm, Om, xm, Qm, em, nm, ((mm, Qm) => {
-           for (let Xm = 0; Xm < xm; Xm++) am[Qm + Xm] = mm[Xm]
-         })), am
-       }
-       if (!(mm instanceof Array || mm instanceof Float32Array) || 0 !== Xm || mm.length !== em) {
-         if (mm instanceof Array) {
-           const xm = Xm / 4;
-           return mm.slice(xm, xm + em)
-         }
-         if (ArrayBuffer.isView(mm)) {
-           const xm = mm.byteOffset + Xm;
- ... (5 more removed lines; see GitHub link above)
+     function Vc(UU) {
+       return Vc = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, Vc(UU)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L351-L402` → after: `L610-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L610-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L610-L628) · [Before (L351-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L351-L402)

```diff
-     function Km(mm, xm, Qm, Xm, Om, nm, cm) {
-       const Km = gm(Qm),
-         ym = function(mm) {
-           switch (mm) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
-             case 5124:
-               return Int32Array;
-             case 5125:
- ... (36 more removed lines; see GitHub link above)
+     function bc(UU, pU, aU) {
+       return (pU = function(UU) {
+         var pU = function(UU) {
+           if ("object" != Vc(UU) || !UU) return UU;
+           var pU = UU[Symbol.toPrimitive];
+           if (void 0 !== pU) {
+             var aU = pU.call(UU, "string");
+             if ("object" != Vc(aU)) return aU;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return String(UU)
+         }(UU);
+         return "symbol" == Vc(pU) ? pU : pU + ""
+       }(pU)) in UU ? Object.defineProperty(UU, pU, {
+         value: aU,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L405-L423` → after: `L631-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L631-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L631-L639) · [Before (L405-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L405-L423)

```diff
-     function ym(mm, xm, Qm, Xm, Om, nm, cm, Km) {
-       const ym = xm * gm(Qm),
-         em = cm * xm;
-       if (Km.length !== em) throw new Error("Output length is not valid");
-       if (5126 === Qm && Om === ym)
-         if (mm instanceof Array) {
-           const xm = Xm / 4;
-           Km.set(mm, xm)
-         } else if (ArrayBuffer.isView(mm)) {
-         const xm = mm.byteOffset + Xm;
-         if (0 !== (3 & xm)) return am.c.Warn("Float array must be aligned to 4-bytes border"), void Km.set(new Float32Array(mm.buffer.slice(xm, xm + em * Float32Array.BYTES_PER_ELEMENT)));
-         const Qm = new Float32Array(mm.buffer, xm, em);
-         Km.set(Qm)
-       } else {
-         const xm = new Float32Array(mm, Xm, em);
-         Km.set(xm)
- ... (3 more removed lines; see GitHub link above)
+     function Cc(UU, pU) {
+       var aU = Object.keys(UU);
+       if (Object.getOwnPropertySymbols) {
+         var EU = Object.getOwnPropertySymbols(UU);
+         pU && (EU = EU.filter((function(pU) {
+           return Object.getOwnPropertyDescriptor(UU, pU).enumerable
+         }))), aU.push.apply(aU, EU)
+       }
+       return aU
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L427-L442` → after: `L643-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L643-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L643-L649) · [Before (L427-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L427-L442)

```diff
-       const xm = mm.buffer;
-       if (xm instanceof ArrayBuffer) return mm;
-       const Qm = new ArrayBuffer(mm.byteLength);
-       return new Uint8Array(Qm).set(new Uint8Array(xm, mm.byteOffset, mm.byteLength)), Qm
-     }
-   },
-   43830: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => am
-     });
-     class am {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = am._Counter++
+       for (var pU = 1; arguments.length > pU; pU++) {
+         var aU = null != arguments[pU] ? arguments[pU] : {};
+         pU % 2 ? Cc(Object(aU), !0).forEach((function(pU) {
+           bc(UU, pU, aU[pU])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(aU)) : Cc(Object(aU)).forEach((function(pU) {
+           Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(aU, pU))
+         }))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L445-L463` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L653-L655) · [Before (L445-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L445-L463)

```diff
-     am._Counter = 0
-   },
-   44111: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => Vm
-     });
-     var am = Qm(43914),
-       Xm = Qm(43921),
-       Om = Qm(44014),
-       nm = Qm(43736),
-       gm = Qm(43874),
-       Ym = Qm(44117),
-       cm = Qm(43756),
-       Km = Qm(43785),
-       ym = Qm(44124),
-       em = Qm(44087),
- ... (3 more removed lines; see GitHub link above)
+     let Tc, fc, Wc, qc;
+ 
+     function lc(UU) {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L465-L510` → after: `L657-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L657-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L657-L680) · [Before (L465-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L465-L510)

```diff
-       let xm, Qm, Vm, Dm, um, Pm, tm, Jm, Am, Zm, km, om, Sm, Tm, rm, dm, sm, Gm, fm = Ym.c,
-         hm = [],
-         Um = [],
-         Nm = [],
-         wm = [],
-         Im = [],
-         Em = [],
-         Bm = [],
-         pm = [],
-         lm = [],
-         Mm = [],
-         im = [],
-         Wm = [],
-         jm = [],
-         qm = [],
-         zm = [],
- ... (30 more removed lines; see GitHub link above)
+       const aU = globalThis._posthogChunkIds,
+         EU = globalThis._debugIds;
+       if (!aU && !EU) return;
+       const cU = aU ? Object.keys(aU) : [],
+         XU = EU ? Object.keys(EU) : [];
+       if (qc && Rc(aU, cU, fc) && Rc(EU, XU, Wc)) return qc;
+       fc = aU ? rc({}, aU) : void 0, Wc = EU ? rc({}, EU) : void 0, qc = {}, null !== (pU = Tc) && void 0 !== pU || (Tc = {});
+       const dU = (pU, aU) => {
+         for (const cU of pU) {
+           const pU = aU[cU];
+           if (!pU) continue;
+           const XU = null == Tc ? void 0 : Tc[cU];
+           if (XU) {
+             qc[XU] = pU;
+             continue
+           }
+ ... (8 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L549-L550` → after: `L683-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L683-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L683-L706) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L549-L550)

```diff
-         set inertia(mm) {
-           this._baseInertia = mm
+       };
+       return EU && dU(XU, EU), aU && dU(cU, aU), qc
+     }
+ 
+     function Rc(UU, pU, aU) {
+       return UU && aU ? pU.length === Object.keys(aU).length && pU.every((pU => UU[pU] === aU[pU])) : UU === aU
+     }
+     var Fc = class {
+       constructor(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = UU, this.stackParser = pU, this.modifiers = aU
+       }
+       buildFromUnknown(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const aU = pU && pU.mechanism || {
+             handled: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L552-L554` → after: `L708-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L708-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L708-L722) · [Before (L552-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L552-L554)

```diff
-         set mode(mm) {
-           this._mode = mm;
-           for (const xm of this._rigCameras) xm.mode = mm
+       }
+       modifyFrames(UU) {
+         var pU = this;
+         return ta((function*() {
+           for (const aU of UU) aU.stacktrace && aU.stacktrace.frames && Ta(aU.stacktrace.frames) && (aU.stacktrace.frames = yield pU.applyModifiers(aU.stacktrace.frames));
+           return UU
+         }))()
+       }
+       coerceFallback(UU) {
+         var pU;
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (pU = UU.syntheticException) || void 0 === pU ? void 0 : pU.stack,
+           synthetic: !0
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L556-L584` → after: `L724-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L724-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L724-L749) · [Before (L556-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L556-L584)

```diff
-         get mode() {
-           return this._mode
-         }
-         get hasMoved() {
-           return this._hasMoved
-         }
-         constructor(xm, Qm, Xm) {
-           let Ym = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-           (0, Fm.c)(), super(xm, Xm, !1), this.inputs = (0, am.j)(this, hm), this._position = (0, am.j)(this, Um, gm.n.Zero()), this._upVector = ((0, am.j)(this, Nm), (0, am.j)(this, wm, gm.n.Up())), this.oblique = ((0, am.j)(this, Im), null), this._orthoLeft = null, this._orthoR … [truncated]
-         }
-         storeState() {
-           return this._stateStored = !0, this._storedFov = this.fov, this
-         }
-         hasStateStored() {
-           return !!this._stateStored
-         }
- ... (13 more removed lines; see GitHub link above)
+       }
+       parseStacktrace(UU, pU) {
+         var aU;
+         let EU, cU;
+         if (null != UU.cause && (EU = this.parseStacktrace(UU.cause, pU)), "" != UU.stack && null != UU.stack) try {
+           cU = this.applyChunkIds(this.stackParser(UU.stack, UU.synthetic ? pU.skipFirstLines : 0), pU.chunkIdMap)
+         } catch (UU) {}
+         return rc(rc({}, UU), {}, {
+           cause: EU,
+           stack: cU,
+           errors: null === (aU = UU.errors) || void 0 === aU ? void 0 : aU.map((UU => this.parseStacktrace(UU, pU)))
+         })
+       }
+       applyChunkIds(UU, pU) {
+         return UU.map((UU => (UU.filename && pU && (UU.chunk_id = pU[UU.filename]), UU)))
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L587-L592` → after: `L793-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L793-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L793-L918) · [Before (L587-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L587-L592)

```diff
-         applyVerticalCorrection() {
-           const mm = this.absoluteRotation.toEulerAngles();
-           this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -mm.x : mm.x
-         }
-         get globalPosition() {
-           return this._globalPosition
+       }
+       getAggregateErrors(UU) {
+         try {
+           if (La(UU)) {
+             let aU = Object.getPrototypeOf(UU);
+             for (let EU = 0; aU && 100 > EU; EU++) {
+               var pU;
+               const EU = null === (pU = Object.getOwnPropertyDescriptor(aU, "constructor")) || void 0 === pU ? void 0 : pU.value;
+               if ("function" == typeof EU && "AggregateError" === EU.name) {
+                 const pU = UU.errors;
+                 return Ta(pU) ? pU : void 0
+               }
+               aU = Object.getPrototypeOf(aU)
+             }
+           }
+         } catch (UU) {}
+ ... (110 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L594-L595` → after: `L920-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L920-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L920-L927) · [Before (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L594-L595)

```diff
-         getActiveMeshes() {
-           return this._activeMeshes
+         const EU = uc.exec(UU);
+         if (EU) {
+           if (EU[2] && 0 === EU[2].indexOf("eval")) {
+             const UU = Yc.exec(EU[2]);
+             UU && (EU[2] = UU[1], EU[3] = UU[2], EU[4] = UU[3])
+           }
+           const [UU, aU] = zc(EU[1] || "?", EU[2]);
+           return xc(pU, aU, UU, EU[3] ? +EU[3] : void 0, EU[4] ? +EU[4] : void 0)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L597-L598` → after: `L929-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L929-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L929-L941) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L597-L598)

```diff
-         isActiveMesh(mm) {
-           return -1 !== this._activeMeshes.indexOf(mm)
+       },
+       Lc = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
+       Gc = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
+       Sc = (UU, pU) => {
+         const aU = Lc.exec(UU);
+         if (aU) {
+           if (aU[3] && aU[3].indexOf(" > eval") > -1) {
+             const UU = Gc.exec(aU[3]);
+             UU && (aU[1] = aU[1] || "eval", aU[3] = UU[1], aU[4] = UU[2], aU[5] = "")
+           }
+           let UU = aU[3],
+             EU = aU[1] || "?";
+           return [EU, UU] = zc(EU, UU), xc(pU, UU, EU, aU[4] ? +aU[4] : void 0, aU[5] ? +aU[5] : void 0)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L600-L605` → after: `L943-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L943-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L943-L964) · [Before (L600-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L600-L605)

```diff
-         isReady() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (mm)
-             for (const xm of this._postProcesses)
-               if (xm && !xm.isReady()) return !1;
-           return super.isReady(mm)
+       },
+       ic = /\(error: (.*)\)/;
+ 
+     function jc(UU, pU) {
+       return UU.filename === pU.filename && UU.function === pU.function && UU.module === pU.module && UU.lineno === pU.lineno && UU.colno === pU.colno
+     }
+ 
+     function ec(UU) {
+       for (let pU = 1; 10 >= pU; pU++) {
+         const aU = UU.length - 2 * pU;
+         if (0 > aU) break;
+         let EU = !0;
+         for (let cU = 0; pU > cU; cU++)
+           if (!jc(UU[aU + cU], UU[aU + pU + cU])) {
+             EU = !1;
+             break
+ ... (6 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L607-L608` → after: `L966-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L966-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L966-L1005) · [Before (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L607-L608)

```diff
-         _initCache() {
-           super._initCache(), this._cache.position = new gm.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new gm.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
+       }
+     }
+ 
+     function Qc(UU, pU) {
+       const aU = pU.start + pU.length,
+         EU = Jc(UU, pU);
+       EU && UU.splice(aU + EU === UU.length ? aU : pU.start, EU)
+     }
+ 
+     function tc(UU, pU) {
+       let aU = pU.start;
+       for (; aU > 0 && jc(UU[aU - 1], UU[aU - 1 + pU.length]);) aU--;
+       return pU.start - aU
+     }
+ 
+     function Jc(UU, pU) {
+ ... (24 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L610-L611` → after: `L1007-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1007-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1007-L1015) · [Before (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L610-L611)

```diff
-         _updateCache(mm) {
-           mm || super._updateCache(), this._cache.position.Dmm(this.position), this._cache.upVector.Dmm(this.upVector)
+         coerce(UU, pU) {
+           const aU = Ra(UU.stack);
+           return {
+             type: this.getType(UU),
+             value: this.getValue(UU),
+             stack: aU ? UU.stack : void 0,
+             cause: UU.cause ? pU.next(UU.cause) : void 0,
+             synthetic: !1
+           }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L613-L614` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1017-L1018) · [Before (L613-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L613-L614)

```diff
-         _isSynchronized() {
-           return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
+         getType(UU) {
+           return this.isDOMError(UU) ? "DOMError" : "DOMException"
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L616-L617` → after: `L1020-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1020-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1020-L1022) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L616-L617)

```diff
-         _isSynchronizedViewMatrix() {
-           return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
+         getValue(UU) {
+           const pU = UU.name || (this.isDOMError(UU) ? "DOMError" : "DOMException");
+           return UU.message ? `${pU}: ${UU.message}` : pU
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L619-L624` → after: `L1024-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1024-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1024-L1025) · [Before (L619-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L619-L624)

```diff
-         _isSynchronizedProjectionMatrix() {
-           const xm = this.ignoreCameraMaxZ ? 0 : this.maxZ;
-           let Qm = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === xm;
-           if (!Qm) return !1;
-           const am = this.mD();
-           return this.mode === mm.PERSPECTIVE_CAMERA ? Qm = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === am.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (Qm = this._cache.orthoLeft == … [truncated]
+         isDOMException(UU) {
+           return Na(UU, "DOMException")
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L626-L629` → after: `L1027-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1027-L1028) · [Before (L626-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L626-L629)

```diff
-         attachControl(mm, xm) {}
-         detachControl(mm) {}
-         update() {
-           this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== mm.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
+         isDOMError(UU) {
+           return Na(UU, "DOMError")
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L631-L632` → after: `L1030-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1030-L1033) · [Before (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L631-L632)

```diff
-         _checkInputs() {
-           this.onAfterCheckInputsObservable.notifyObservers(this)
+       },
+       gc = class {
+         match(UU) {
+           return La(UU)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L634-L635` → after: `L1035-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1035-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1035-L1046) · [Before (L634-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L634-L635)

```diff
-         get rigCameras() {
-           return this._rigCameras
+         coerce(UU, pU) {
+           var aU;
+           const EU = this.getStack(UU),
+             cU = void 0 === EU ? null === (aU = pU.syntheticException) || void 0 === aU ? void 0 : aU.stack : void 0,
+             XU = !!cU;
+           return {
+             type: this.getType(UU),
+             value: this.getMessage(UU, pU),
+             stack: null != EU ? EU : cU,
+             cause: UU.cause ? pU.next(UU.cause) : void 0,
+             synthetic: XU
+           }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L637-L638` → after: `L1048-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1048-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1048-L1049) · [Before (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L637-L638)

```diff
-         get rigPostProcess() {
-           return this._rigPostProcess
+         getType(UU) {
+           return UU.name || UU.constructor.name
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L640-L643` → after: `L1051-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1051-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1051-L1053) · [Before (L640-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L640-L643)

```diff
-         _getFirstPostProcess() {
-           for (let mm = 0; mm < this._postProcesses.length; mm++)
-             if (null !== this._postProcesses[mm]) return this._postProcesses[mm];
-           return null
+         getMessage(UU, pU) {
+           const aU = UU.message;
+           return String(aU.error && "string" == typeof aU.error.message ? aU.error.message : aU)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L645-L653` → after: `L1055-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1055-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1055-L1062) · [Before (L645-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L645-L653)

```diff
-         _cascadePostProcessesToRigCams() {
-           const mm = this._getFirstPostProcess();
-           mm && mm.markTextureDirty();
-           for (let xm = 0, Qm = this._rigCameras.length; xm < Qm; xm++) {
-             const mm = this._rigCameras[xm],
-               Qm = mm._rigPostProcess;
-             if (Qm) {
-               "pass" === Qm.getEffectName() && (mm.isIntermediate = 0 === this._postProcesses.length), mm._postProcesses = this._postProcesses.slice(0).concat(Qm), Qm.markTextureDirty()
-             } else mm._postProcesses = this._postProcesses.slice(0)
+         getStack(UU) {
+           try {
+             const pU = UU.stacktrace;
+             if ("string" == typeof pU && pU.length > 0) return pU;
+             const aU = UU.stack;
+             return "string" == typeof aU && aU.length > 0 ? aU : void 0
+           } catch (UU) {
+             return
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L656-L658` → after: `L1065-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1065-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1065-L1068) · [Before (L656-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L656-L658)

```diff
-         attachPostProcess(mm) {
-           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           return !mm.isReusable() && this._postProcesses.indexOf(mm) > -1 ? (cm.c.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == xm || xm < 0 ? this._postProcesses.push(mm) : null === this._postProcesses[xm] ? this._postProcesses[xm] = mm : … [truncated]
+       },
+       mc = class {
+         match(UU) {
+           return !!Na(UU, "ErrorEvent") && (null != UU.error || this._hasUsableMessage(UU))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L660-L661` → after: `L1070-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1070-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1070-L1077) · [Before (L660-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L660-L661)

```diff
-         detachPostProcess(mm) {
-           const xm = this._postProcesses.indexOf(mm); - 1 !== xm && (this._postProcesses[xm] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.markAsDirty(), this._cascadePostProcessesToRigCams()
+         coerce(UU, pU) {
+           var aU;
+           if (null != UU.error) return pU.apply(UU.error);
+           const EU = pU.apply(UU.message);
+           return rc(rc({}, EU), {}, {
+             stack: null !== (aU = this._buildLocationStack(UU)) && void 0 !== aU ? aU : EU.stack,
+             synthetic: !0
+           })
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L663-L664` → after: `L1079-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1079-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1079-L1080) · [Before (L663-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L663-L664)

```diff
-         getWorldMatrix() {
-           return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
+         _hasUsableMessage(UU) {
+           return Ra(UU.message) && UU.message.length > 0
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L666-L667` → after: `L1082-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1082-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1082-L1087) · [Before (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L666-L667)

```diff
-         _getViewMatrix() {
-           return gm.b.Identity()
+         _buildLocationStack(UU) {
+           var pU, aU;
+           const EU = UU,
+             cU = null !== (pU = EU.lineno) && void 0 !== pU ? pU : 0,
+             XU = null !== (aU = EU.colno) && void 0 !== aU ? aU : 0;
+           if (Ra(EU.filename) && 0 !== EU.filename.length && 0 !== cU) return `Error\n    at ${EU.filename}:${cU}:${XU}`
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L669-L670` → after: `L1089-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1089-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1089-L1102) · [Before (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L669-L670)

```diff
-         getViewMatrix(mm) {
-           return !mm && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.Vxm().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams  … [truncated]
+       };
+     const wc = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
+     var Oc = class {
+       match(UU) {
+         return "string" == typeof UU
+       }
+       coerce(UU, pU) {
+         var aU;
+         const [EU, cU] = this.getInfos(UU);
+         return {
+           type: null != EU ? EU : "Error",
+           value: null != cU ? cU : UU,
+           stack: null === (aU = pU.syntheticException) || void 0 === aU ? void 0 : aU.stack,
+           synthetic: !0
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L672-L673` → after: `L1104-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1104-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1104-L1161) · [Before (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L672-L673)

```diff
-         freezeProjectionMatrix(mm) {
-           this._doNotComputeProjectionMatrix = !0, void 0 !== mm && (this._projectionMatrix = mm)
+       }
+       getInfos(UU) {
+         let pU = "Error",
+           aU = UU;
+         const EU = UU.match(wc);
+         return EU && (pU = EU[1], aU = EU[2]), [pU, aU]
+       }
+     };
+     const UX = ["fatal", "error", "warning", "log", "info", "debug"];
+ 
+     function pX(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const aU = Object.keys(UU);
+       if (aU.sort(), !aU.length) return "[object has no keys]";
+       for (let EU = aU.length; EU > 0; EU--) {
+         const UU = aU.slice(0, EU).join(", ");
+ ... (42 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L675-L676` → after: `L1163-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1163-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1163-L1168) · [Before (L675-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L675-L676)

```diff
-         unfreezeProjectionMatrix() {
-           this._doNotComputeProjectionMatrix = !1
+         getErrorPropertyFromObject(UU) {
+           for (const pU in UU)
+             if ({}.hasOwnProperty.call(UU, pU)) {
+               const aU = UU[pU];
+               if (La(aU)) return aU
+             }
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L678-L691` → after: `L1170-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1170-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1170-L1175) · [Before (L678-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L678-L691)

```diff
-         getProjectionMatrix(xm) {
-           if (this._doNotComputeProjectionMatrix || !xm && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
-           const Qm = this.ignoreCameraMaxZ ? 0 : this.maxZ;
-           this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = Qm, this._refreshFrustumPlanes = !0;
-           const am = this.mD(),
-             Xm = this.Vxm(),
-             Om = am.useReverseDepthBuffer;
-           if (this.mode === mm.PERSPECTIVE_CAMERA) {
-             let xm;
-             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = am.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), xm = Xm.useRightHandedSystem ? gm.b.PerspectiveFovRHToRef … [truncated]
-           } else {
-             const mm = am.getRenderWidth() / 2,
-               xm = am.getRenderHeight() / 2;
-             Xm.useRightHandedSystem ? this.oblique ? gm.b.ObliqueOffCenterRHToRef(this.orthoLeft ?? -mm, this.orthoRight ?? mm, this.orthoBottom ?? -xm, this.orthoTop ?? xm, Om ? Qm : this.minZ, Om ? this.minZ : Qm, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
+         getObjectClassName(UU) {
+           try {
+             const pU = Object.getPrototypeOf(UU);
+             return pU ? pU.constructor.name : void 0
+           } catch (UU) {
+             return
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L695-L696` → after: `L1178-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1178-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1178-L1181) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L695-L696)

```diff
-         getTransformationMatrix() {
-           return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
+       },
+       EX = class {
+         match(UU) {
+           return Ga(UU)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L698-L699` → after: `L1183-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1183-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1183-L1191) · [Before (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L698-L699)

```diff
-         _computeObliqueDistance(mm) {
-           return (this.radius || (this.target ? gm.n.Distance(this.position, this.target) : this.position.length())) + mm
+         coerce(UU, pU) {
+           var aU;
+           const EU = UU.constructor.name;
+           return {
+             type: EU,
+             value: `${EU} captured as exception with keys: ${pX(UU)}`,
+             stack: null === (aU = pU.syntheticException) || void 0 === aU ? void 0 : aU.stack,
+             synthetic: !0
+           }
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L701-L702` → after: `L1193-L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1193-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1193-L1196) · [Before (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L701-L702)

```diff
-         _updateFrustumPlanes() {
-           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? em.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = em.d.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
+       },
+       cX = class {
+         match(UU) {
+           return Ya(UU)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L704-L709` → after: `L1198-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1198-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1198-L1204) · [Before (L704-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L704-L709)

```diff
-         isInFrustum(mm) {
-           let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this._updateFrustumPlanes(), xm && this.rigCameras.length > 0) {
-             let xm = !1;
-             for (const Qm of this.rigCameras) Qm._updateFrustumPlanes(), xm = xm || mm.isInFrustum(Qm._frustumPlanes);
-             return xm
+         coerce(UU, pU) {
+           var aU;
+           return {
+             type: "Error",
+             value: `Primitive value captured as exception: ${String(UU)}`,
+             stack: null === (aU = pU.syntheticException) || void 0 === aU ? void 0 : aU.stack,
+             synthetic: !0
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L713-L714` → after: `L1207-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1207-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1207-L1210) · [Before (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L713-L714)

```diff
-         isCompletelyInFrustum(mm) {
-           return this._updateFrustumPlanes(), mm.isCompletelyInFrustum(this._frustumPlanes)
+       },
+       XX = class {
+         match(UU) {
+           return Na(UU, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(UU)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L716-L717` → after: `L1212-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1212-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1212-L1219) · [Before (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L716-L717)

```diff
-         getForwardRay() {
-           throw (0, Km.j)("Ray")
+         isCustomEventWrappingRejection(UU) {
+           if (!Ga(UU)) return !1;
+           try {
+             const pU = UU.detail;
+             return null != pU && "object" == typeof pU && "reason" in pU
+           } catch (UU) {
+             return !1
+           }
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L719-L720` → after: `L1221-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1221-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1221-L1236) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L719-L720)

```diff
-         getForwardRayToRef(mm) {
-           throw (0, Km.j)("Ray")
+         coerce(UU, pU) {
+           var aU;
+           const EU = this.getUnhandledRejectionReason(UU);
+           return Ya(EU) ? {
+             type: "UnhandledRejection",
+             value: `Non-Error promise rejection captured with value: ${String(EU)}`,
+             stack: null === (aU = pU.syntheticException) || void 0 === aU ? void 0 : aU.stack,
+             synthetic: !0
+           } : pU.apply(EU)
+         }
+         getUnhandledRejectionReason(UU) {
+           try {
+             if ("reason" in UU) return UU.reason;
+             if ("detail" in UU && null != UU.detail && "object" == typeof UU.detail && "reason" in UU.detail) return UU.detail.reason
+           } catch (UU) {}
+           return UU
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L722-L730` → after: `L1238-L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1238-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1238-L1267) · [Before (L722-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L722-L730)

```diff
-         dispose(xm) {
-           let Qm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.Vxm().stopAnimation(this), this.Vxm().removeCame … [truncated]
-             const mm = this._rigCameras.pop();
-             mm && mm.dispose()
-           }
-           if (this._parentContainer) {
-             const mm = this._parentContainer.cameras.indexOf(this);
-             mm > -1 && this._parentContainer.cameras.splice(mm, 1), this._parentContainer = null
+       };
+     const dX = "$message",
+       HX = "$timestamp",
+       sX = new Set([dX, HX]),
+       hX = {
+         enabled: !0,
+         max_bytes: 32768
+       };
+ 
+     function DX(UU) {
+       var pU;
+       return UU ? {
+         enabled: null !== (pU = UU.enabled) && void 0 !== pU ? pU : hX.enabled,
+         max_bytes: AX(UU.max_bytes, hX.max_bytes)
+       } : rc({}, hX)
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L732-L738` → after: `L1269-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1269-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1269-L1279) · [Before (L732-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L732-L738)

```diff
-           if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
-           else if (this.cameraRigMode !== mm.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
-           else {
-             let mm = this._postProcesses.length;
-             for (; --mm >= 0;) {
-               const xm = this._postProcesses[mm];
-               xm && xm.dispose(this)
+           try {
+             const UU = JSON.parse(pU);
+             if (!Wa(UU)) return;
+             const aU = UU,
+               EU = aU[dX],
+               cU = aU[HX];
+             if (!Ra(EU) || 0 === EU.trim().length) return;
+             if (!Ra(cU) && !Za(cU)) return;
+             return {
+               step: aU,
+               json: pU
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L741-L761` → after: `L1284-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1284-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1284-L1310) · [Before (L741-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L741-L761)

```diff
-           let am = this.customRenderTargets.length;
-           for (; --am >= 0;) this.customRenderTargets[am].dispose();
-           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.Vxm().mD().releaseRenderPassId(this.renderPassId), super.dispose(xm, Qm)
-         }
-         get isLeftCamera() {
-           return this._isLeftCamera
-         }
-         get isRightCamera() {
-           return this._isRightCamera
-         }
-         get leftCamera() {
-           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
-         }
-         get rightCamera() {
-           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
-         }
- ... (5 more removed lines; see GitHub link above)
+         }(UU);
+         if (!pU) return;
+         const aU = function(UU) {
+           if ("u" > typeof TextEncoder) return (new TextEncoder).encode(UU).length;
+           const pU = encodeURIComponent(UU);
+           let aU = 0;
+           for (let EU = 0; pU.length > EU; EU++) "%" === pU[EU] ? (aU += 1, EU += 2) : aU += 1;
+           return aU
+         }(pU.json);
+         aU > this._config.max_bytes || (this._entries.push({
+           step: pU.step,
+           bytes: aU
+         }), this._totalBytes += aU, this._trimToMaxBytes())
+       }
+       getAttachable() {
+         return this._entries.map((UU => UU.step))
+ ... (11 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L763-L773` → after: `L1312-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1312-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1312-L1357) · [Before (L763-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L763-L773)

```diff
-         setCameraRigMode(xm, Qm) {
-           if (this.cameraRigMode !== xm) {
-             for (; this._rigCameras.length > 0;) {
-               const mm = this._rigCameras.pop();
-               mm && mm.dispose()
-             }
-             if (this.cameraRigMode = xm, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = Qm.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== mm.RI … [truncated]
-               const mm = this.createRigCamera(this.name + "_L", 0);
-               mm && (mm._isLeftCamera = !0);
-               const xm = this.createRigCamera(this.name + "_R", 1);
-               xm && (xm._isRightCamera = !0), mm && xm && (this._rigCameras.push(mm), this._rigCameras.push(xm))
+       }
+     };
+ 
+     function AX(UU, pU) {
+       if (!Za(UU) || 1 / 0 === UU || -1 / 0 === UU) return pU;
+       const aU = Math.floor(UU);
+       return 0 > aU ? pU : aU
+     }
+     const nX = UU => {
+       if ("string" != typeof UU) return UU;
+       try {
+         return JSON.parse(UU)
+       } catch (cU) {
+         return UU
+       }
+     };
+ ... (30 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L775-L804` → after: `L1359-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1359-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1359-L1393) · [Before (L775-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L775-L804)

```diff
-             this._setRigMode(Qm), this._cascadePostProcessesToRigCams(), this.update()
-           }
-         }
-         _setRigMode(mm) {}
-         _getVRProjectionMatrix() {
-           return gm.b.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.mD().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
-         }
-         setCameraRigParameter(mm, xm) {
-           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[mm] = xm, "interaxialDistance" === mm && (this._cameraRigParams.stereoHalfAngle = xm / .0637 * (Math.PI / 180))
-         }
-         createRigCamera(mm, xm) {
-           return null
-         }
-         _updateRigCameras() {
-           for (let mm = 0; mm < this._rigCameras.length; mm++) this._rigCameras[mm].minZ = this.minZ, this._rigCameras[mm].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[mm].fov = this.fov, this._rigCameras[mm].upVector.Dmm(this.upVector);
-           this.cameraRigMode === mm.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
- ... (14 more removed lines; see GitHub link above)
+             return fX
+           })();
+           let aU = 4294967295;
+           for (let EU = 0; UU.length > EU; EU++) aU = pU[255 & (aU ^ UU[EU])] ^ aU >>> 8;
+           return (4294967295 ^ aU) >>> 0
+         })(pU) && WX("invalid-crc");
+         const cU = pU.length >>> 0;
+         EU.getUint32(4, !0) !== cU && WX("invalid-size")
+       })), function(UU, pU) {
+         return lX.apply(this, arguments)
+       });
+     var lX;
+ 
+     function RX() {
+       return RX = ta((function*(UU) {
+         let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+ ... (19 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L806-L1115` → after: `L1395-L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1395-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1395-L1396) · [Before (L806-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L806-L1115)

```diff
-         get absoluteRotation() {
-           return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
-         }
-         getDirectionToRef(mm, xm) {
-           gm.n.TransformNormalToRef(mm, this.getWorldMatrix(), xm)
-         }
-         static GetConstructorFromName(xm, Qm, am) {
-           let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-             Om = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-           const nm = Ym.c.Construct(xm, Qm, am, {
-             interaxial_distance: Xm,
-             isStereoscopicSideBySide: Om
-           });
-           return nm || (() => mm._CreateDefaultParsedCamera(Qm, am))
-         }
-         computeWorldMatrix() {
- ... (294 more removed lines; see GitHub link above)
+         var EU
+       })), RX.apply(this, arguments)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1117-L1216` → after: `L1398-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1398-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1398-L1412) · [Before (L1117-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L1117-L1216)

```diff
-     class Km {
-       constructor(mm, xm) {
-         this.inputMap = [], this.handlers = mm, this._createDefaultEntries = xm, this.resetInputMap()
-       }
-       resolveInteraction(mm, xm) {
-         for (const Qm of this.inputMap)
-           if (Qm.source === mm && this._entryMatches(Qm, xm)) return Qm;
-         return null
-       }
-       resetInputMap() {
-         this.inputMap = this._createDefaultEntries?.() ?? []
-       }
-       getEntry(mm, xm, Qm) {
-         const am = this.inputMap;
-         for (let Xm = 0; Xm < am.length; Xm++) {
-           const Om = am[Xm];
- ... (84 more removed lines; see GitHub link above)
+ 
+     function FX(UU, pU) {
+       if (null == UU) return {};
+       var aU, EU, cU = function(UU, pU) {
+         if (null == UU) return {};
+         var aU = {};
+         for (var EU in UU)
+           if ({}.hasOwnProperty.call(UU, EU)) {
+             if (pU.includes(EU)) continue;
+             aU[EU] = UU[EU]
+           } return aU
+       }(UU, pU);
+       if (Object.getOwnPropertySymbols) {
+         var XU = Object.getOwnPropertySymbols(UU);
+         for (EU = 0; XU.length > EU; EU++) pU.includes(aU = XU[EU]) || {}.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1218-L1219` → after: `L1414-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1414-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1414-L1470) · [Before (L1218-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L1218-L1219)

```diff
-       _matchModifiers(mm, xm) {
-         return !mm || (void 0 === mm.ctrl || mm.ctrl === (xm?.ctrl ?? !1)) && ((void 0 === mm.shift || mm.shift === (xm?.shift ?? !1)) && (void 0 === mm.alt || mm.alt === (xm?.alt ?? !1)))
+       return cU
+     }
+     const PX = "[redacted]",
+       IX = /^[A-Za-z0-9+/\n\r]+=*$/,
+       ZX = /^[A-Za-z0-9_-]+={0,2}$/,
+       xX = /[-_]/,
+       zX = /^data:[^,\s]*;base64,/i,
+       BX = /^[A-Za-z0-9+/_-]+={0,2}$/,
+       uX = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
+       YX = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
+       NX = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
+       LX = /[\s<>"]/,
+       GX = new RegExp(NX.source, "i"),
+       SX = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
+       iX = new RegExp(`^${SX.source}`, "i"),
+       jX = new RegExp(SX.source, "gi"),
+ ... (41 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1221-L1223` → after: `L1472-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1472-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1472-L1475) · [Before (L1221-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L1221-L1223)

```diff
-       _entryModifiersMatch(mm, xm) {
-         if (!xm) return !mm;
-         return void 0 !== xm.ctrl || void 0 !== xm.shift || void 0 !== xm.alt ? (void 0 === xm.ctrl || mm?.ctrl === xm.ctrl) && ((void 0 === xm.shift || mm?.shift === xm.shift) && (void 0 === xm.alt || mm?.alt === xm.alt)) : !mm || void 0 === mm.ctrl && void 0 === mm.shift && voi … [truncated]
+       return {
+         changed: EU,
+         lastFieldSensitive: cU,
+         serialized: aU.toString()
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1226-L1253` → after: `L1478-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1478-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1478-L1487) · [Before (L1226-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L1226-L1253)

```diff
-     class ym extends cm {
-       constructor(mm, xm, Qm) {
-         super(mm, xm, Qm), this.input = new Km({
-           translate: (mm, xm, Qm) => {
-             this.panAccumulatedPixels.x += mm, this.panAccumulatedPixels.y += xm, this.panAccumulatedPixels.z += Qm
-           },
-           rotate: (mm, xm) => {
-             this.rotationAccumulatedPixels.x += mm, this.rotationAccumulatedPixels.y += xm
-           }
-         }, (() => this._createDefaultInputMap()))
-       }
-       _createDefaultInputMap() {
-         return [{
-           source: "pointer",
-           interaction: "rotate"
-         }, {
- ... (12 more removed lines; see GitHub link above)
+ 
+     function Xd(UU, pU) {
+       if (!UU.includes("=")) return {
+         value: dd(UU, pU),
+         lastFieldSensitive: !1
+       };
+       const aU = cd(UU, pU);
+       return {
+         value: aU.changed ? aU.serialized : UU,
+         lastFieldSensitive: aU.lastFieldSensitive
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1256-L1258` → after: `L1490-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1490-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1490-L1502) · [Before (L1256-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L1256-L1258)

```diff
-     const em = Om.b.Zero(),
-       Fm = Om.f.Identity();
-     let bm = (() => {
+ 
+     function dd(UU, pU) {
+       return pU ? hd(UU, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : GX.test(UU) ? PX : UU
+     }
+ 
+     function Hd(UU, pU, aU) {
+       return "#" === UU ? !pU.fragment && (pU.fragment = !0) : "?" === UU && (pU.fragment ? "=" !== aU && !pU.fragmentQuery && (pU.fragmentQuery = !0) : !pU.query && (pU.query = !0))
+     }
+ 
+     function sd(UU, pU) {
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1260-L1364` → after: `L1504-L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1504-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1504-L1513) · [Before (L1260-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L1260-L1364)

```diff
-       let xm, Qm, cm, Km, bm = nm.d,
-         Vm = [],
-         Dm = [],
-         um = [],
-         Pm = [],
-         tm = [],
-         Jm = [],
-         Am = [],
-         Zm = [];
-       return mm = class extends bm {
-         get inertia() {
-           return this._targetInertia
-         }
-         set inertia(mm) {
-           this._targetInertia = mm, this.movement && (this.movement.panInertia = mm, this.movement.rotationInertia = mm)
-         }
- ... (89 more removed lines; see GitHub link above)
+       if (UU.length > 8192 && iX.test(UU)) return PX;
+       const {
+         address: EU,
+         suffix: cU
+       } = pU.stripPunctuation ? function(UU) {
+         let pU = UU.length;
+         for (; pU > 0 && ".,;:!?)]}'".includes(UU[pU - 1]);) pU--;
+         return {
+           address: UU.slice(0, pU),
+           suffix: UU.slice(pU)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1366-L1369` → after: `L1515-L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1515-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1515-L1572) · [Before (L1366-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L1366-L1369)

```diff
-         _computeViewMatrix(mm, xm, Qm) {
-           if (this.Vxm().useRightHandedSystem ? Om.b.LookAtRHToRef(mm, xm, Qm, this._viewMatrix) : Om.b.LookAtLHToRef(mm, xm, Qm, this._viewMatrix), this.parent) {
-             const mm = this.parent.getWorldMatrix();
-             this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(mm, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
+       }(UU) : {
+         address: UU,
+         suffix: ""
+       };
+       let XU;
+       try {
+         XU = new URL(EU)
+       } catch (UU) {
+         return PX + cU
+       }
+       const dU = XU.search.slice(1),
+         HU = "" !== XU.hash,
+         sU = function(UU) {
+           const pU = UU.slice(1),
+             aU = pU.indexOf("?");
+           return 0 > aU ? {
+ ... (42 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1371-L1375` → after: `L1574-L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1574-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1574-L1601) · [Before (L1371-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L1371-L1375)

```diff
-         }
-         createRigCamera(xm, Qm) {
-           if (this.cameraRigMode !== nm.d.RIG_MODE_NONE) {
-             const Qm = new mm(xm, this.position.clone(), this.Vxm());
-             return Qm.isRigCamera = !0, Qm.rigParent = this, this.cameraRigMode === nm.d.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Om.f), Qm._cameraRigParams = {}, Qm.rotationQuaternion = new Om.f), Qm.mode = this.mode, Qm.orthoLeft = this.orthoLef … [truncated]
+           return aU
+         }(UU);
+         if (0 === aU.length) return sd(UU, pU);
+         let EU = "",
+           cU = 0;
+         for (const XU of aU) EU += sd(UU.slice(cU, XU), rc(rc({}, pU), {}, {
+           stripPunctuation: !1
+         })), cU = XU;
+         return EU + sd(UU.slice(cU), pU)
+       }(aU, rc(rc({}, pU), {}, {
+         stripPunctuation: pU.stripPunctuation && aU.length !== UU.length
+       }))))
+     }
+ 
+     function Dd(UU) {
+       return UU.replace(uX, PX)
+ ... (12 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1377` → after: `L1603-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1603-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1603-L1613) · [Before (L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L1377)

```diff
-           return null
+           return BX.test(aU.replace(/[\r\n]/g, ""))
+         }(UU) || xX.test(UU) && ZX.test(UU))
+       }(UU) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(UU, pU, aU) {
+         const EU = 4 * aU.maxStringLength;
+         if (UU.length > EU) {
+           const cU = pU(UU.slice(0, function(UU, pU) {
+             let aU = pU;
+             for (; aU > 0 && !LX.test(UU[aU - 1]);) aU--;
+             return aU
+           }(UU, EU)));
+           if (cU.length >= 2 * aU.maxStringLength) return cU + aU.truncationSuffix
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1379-L1464` → after: `L1615-L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1615-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1615-L1619) · [Before (L1379-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L1379-L1464)

```diff
-         _updateRigCameras() {
-           const mm = this._rigCameras[0],
-             xm = this._rigCameras[1];
-           switch (this.computeWorldMatrix(), this.cameraRigMode) {
-             case nm.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
-             case nm.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
-             case nm.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
-             case nm.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
-             case nm.d.RIG_MODE_STEREOSCOPIC_INTERLACED: {
-               const Qm = this.cameraRigMode === nm.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
-                 am = this.cameraRigMode === nm.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
-               this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * Qm, mm), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * am, xm);
-               break
-             }
-             case nm.d.RIG_MODE_VR:
-               mm.rotationQuaternion && xm.rotationQuaternion && this.rotationQuaternion ? (mm.rotationQuaternion.Dmm(this.rotationQuaternion), xm.rotationQuaternion.Dmm(this.rotationQuaternion)) : (mm.rotation.Dmm(this.rotation), xm.rotation.Dmm(this.rotation)), mm.position.Dmm(t … [truncated]
- ... (70 more removed lines; see GitHub link above)
+         return pU(UU)
+       }(UU, (UU => function(UU) {
+         return hd(UU, {
+           allowNestedUrls: !0,
+           stripPunctuation: !0
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1466-L1489` → after: `L1621-L1633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1621-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1621-L1633) · [Before (L1466-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L1466-L1489)

```diff
-       })(), mm._RigCamTransformMatrix = new Om.b, mm._TargetTransformMatrix = new Om.b, mm._TargetFocalPoint = new Om.n, mm
-     })();
-     var Vm = Qm(43756),
-       Dm = Qm(43934),
-       um = {};
-     class Pm {
-       constructor(mm) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = mm, this.checkInputs = () => {}
-       }
-       add(mm) {
-         const xm = mm.getSimpleName();
-         this.attached[xm] ? Vm.c.Warn("camera input of type " + xm + " already exists on camera") : (this.attached[xm] = mm, mm.camera = this.camera, mm.checkInputs && (this.checkInputs = this._addCheckInputs(mm.checkInputs.bind(mm))), this.attachedToElement && mm.attachControl(t … [truncated]
-       }
-       remove(mm) {
-         for (const xm in this.attached) {
-           const Qm = this.attached[xm];
- ... (8 more removed lines; see GitHub link above)
+       }(function(UU) {
+         let pU = UU.replace(tX, " ");
+         return pU = pU.replace(JX, PX), pU = pU.replace(yX, PX), pU = pU.replace(kX, `$1${PX}`), pU = pU.replace(gX, nd), pU = pU.replace(oX, PX), pU = pU.replace(wX, `$1${PX}`), pU = pU.replace(OX, `$1${PX}`), pU
+       }(Dd(UU)))), pU)
+     }
+ 
+     function Ad(UU) {
+       let pU = 0,
+         aU = !1;
+       for (let EU = UU.length - 1; EU >= 0; EU--) {
+         let cU = UU.charCodeAt(EU) - 48;
+         if (0 > cU || cU > 9) return !1;
+         aU && (cU *= 2, cU > 9 && (cU -= 9)), pU += cU, aU = !aU
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1491-L1495` → after: `L1635-L1652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1635-L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1635-L1652) · [Before (L1491-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L1491-L1495)

```diff
-       _addCheckInputs(mm) {
-         const xm = this.checkInputs;
-         return () => {
-           xm(), mm()
-         }
+       return pU % 10 == 0
+     }
+ 
+     function nd(UU) {
+       const pU = [];
+       for (let XU = mX.exec(UU); null !== XU; XU = mX.exec(UU)) pU.push({
+         digits: XU[0],
+         start: XU.index,
+         end: XU.index + XU[0].length
+       });
+       let aU = "",
+         EU = 0,
+         cU = 0;
+       for (; pU.length > cU;) {
+         let XU = "",
+           dU = -1;
+ ... (2 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1497-L1498` → after: `L1654-L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1654-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1654-L1665) · [Before (L1497-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L1497-L1498)

```diff
-       attachInput(mm) {
-         this.attachedToElement && mm.attachControl(this.noPreventDefault)
+       return aU + UU.slice(EU)
+     }
+     const Md = {}.propertyIsEnumerable;
+ 
+     function Kd(UU, pU) {
+       try {
+         return Cd(UU, pU, {
+           ancestors: new WeakSet,
+           remainingNodes: 1e4
+         }, 0)
+       } catch (UU) {
+         return []
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1500-L1504` → after: `L1667-L1682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1667-L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1667-L1682) · [Before (L1500-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L1500-L1504)

```diff
-       attachElement() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           mm = !nm.d.ForceAttachControlToAlwaysPreventDefault && mm, this.attachedToElement = !0, this.noPreventDefault = mm;
-           for (const xm in this.attached) this.attached[xm].attachControl(mm)
+     }
+ 
+     function Vd(UU, pU, aU, EU) {
+       if (0 >= aU.remainingNodes) return {
+         stringValue: ac
+       };
+       if (aU.remainingNodes--, za(UU)) return {
+         boolValue: UU
+       };
+       if ("bigint" == typeof UU) return function(UU, pU) {
+         const aU = UU.toString(),
+           EU = BigInt("9223372036854775808");
+         return UU >= EU || -EU > UU ? (null == pU || pU.debug(`Attribute ${aU} is outside the int64 range; encoding it as a string`), {
+           stringValue: aU
+         }) : {
+           intValue: aU
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1506-L1516` → after: `L1684-L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1684-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1684-L1701) · [Before (L1506-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L1506-L1516)

```diff
-       }
-       detachElement() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const xm in this.attached) this.attached[xm].detachControl(), mm && (this.attached[xm].camera = null);
-         this.attachedToElement = !1
-       }
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const mm in this.attached) {
-           const xm = this.attached[mm];
-           xm.checkInputs && (this.checkInputs = this._addCheckInputs(xm.checkInputs.bind(xm)))
+       }(UU, pU);
+       if ("number" == typeof UU) {
+         if (!Number.isFinite(UU)) return {
+           stringValue: String(UU)
+         };
+         if (Number.isInteger(UU)) {
+           if (Number.isSafeInteger(UU)) return {
+             intValue: String(UU)
+           };
+           if (typeof BigInt > "u") return {
+             stringValue: String(UU)
+           };
+           const aU = BigInt(UU).toString();
+           return UU >= 0x8000000000000000 || -0x8000000000000000 > UU ? (null == pU || pU.debug(`Attribute ${aU} is outside the int64 range; encoding it as a string`), {
+             stringValue: aU
+           }) : {
+ ... (2 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1518-L1527` → after: `L1703-L1704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1703-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1703-L1704) · [Before (L1518-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L1518-L1527)

```diff
-       }
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
-       }
-       serialize(mm) {
-         const xm = {};
-         for (const Qm in this.attached) {
-           const mm = this.attached[Qm],
-             am = Dm.d.Serialize(mm);
-           xm[mm.getClassName()] = am
+         return {
+           doubleValue: UU
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1531-L1549` → after: `L1707-L1727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1707-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1707-L1727) · [Before (L1531-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L1531-L1549)

```diff
-       parse(mm) {
-         const xm = mm.inputsmgr;
-         if (xm) {
-           this.clear();
-           for (const mm in xm) {
-             const Qm = um[mm];
-             if (Qm) {
-               const am = xm[mm],
-                 Xm = Dm.d.Parse((() => new Qm), am, null);
-               this.add(Xm)
-             }
-           }
-         } else
-           for (const Qm in this.attached) {
-             const xm = um[this.attached[Qm].getClassName()];
-             if (xm) {
- ... (3 more removed lines; see GitHub link above)
+       if ("string" == typeof UU) return {
+         stringValue: cc(UU)
+       };
+       if ("function" == typeof UU) return {
+         stringValue: "[Function]"
+       };
+       if ("symbol" == typeof UU) return {
+         stringValue: String(UU)
+       };
+       if ("object" == typeof UU && null !== UU) {
+         if (aU.ancestors.has(UU)) return {
+           stringValue: "[Circular]"
+         };
+         if (EU >= 20) return {
+           stringValue: ac
+         };
+ ... (5 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1599-L1611` → after: `L1730-L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1730-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1730-L1738) · [Before (L1599-L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L1599-L1611)

```diff
-         detachControl() {
-           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
-         }
-         checkInputs() {
-           if (this._onKeyboardObserver) {
-             const mm = this.camera,
-               xm = mm.movement.input,
-               Qm = xm.getEntry("keyboard", "translate"),
-               am = xm.getEntry("keyboard", "rotate"),
-               Xm = am?.sensitivity ?? 1,
-               nm = mm._localDirection.copyFromFloats(0, 0, 0);
-             for (let Om = 0; Om < this._keys.length; Om++) {
-               const xm = this._keys[Om]; - 1 !== this.keysLeft.indexOf(xm) ? nm.x -= 1 : -1 !== this.keysUp.indexOf(xm) ? nm.z += 1 : -1 !== this.keysRight.indexOf(xm) ? nm.x += 1 : -1 !== this.keysDown.indexOf(xm) ? nm.z -= 1 : -1 !== this.keysUpward.indexOf(xm) ? nm.y += 1 : -1 … [truncated]
+         aU.ancestors.add(UU);
+         try {
+           try {
+             const cU = UU.toJSON;
+             if ("function" == typeof cU) return Vd(cU.call(UU), pU, aU, EU + 1)
+           } catch (UU) {}
+           return Ta(UU) ? {
+             arrayValue: {
+               values: bd(UU, pU, aU, EU + 1)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1613-L1615` → after: `L1740-L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1740-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1740-L1742) · [Before (L1613-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L1613-L1615)

```diff
-             if (Qm && (0 !== nm.x || 0 !== nm.y || 0 !== nm.z)) {
-               const xm = mm._computeLocalCameraSpeed() * (Qm.sensitivity ?? 1);
-               nm.normalize().scaleInPlace(xm), mm.Vxm().useRightHandedSystem && (nm.z *= -1), mm.getViewMatrix().invertToRef(mm._cameraTransformMatrix), Om.n.TransformNormalToRef(nm, mm._cameraTransformMatrix, mm._transformedDirection), mm.cameraDirection.addInPlace(mm._transform … [truncated]
+           } : {
+             kvlistValue: {
+               values: Cd(UU, pU, aU, EU + 1)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1619-L1990` → after: `L1748-L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1748-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1748-L1764) · [Before (L1619-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L1619-L1990)

```diff
-         getClassName() {
-           return "FreeCameraKeyboardMoveInput"
-         }
-         _onLostFocus() {
-           this._keys.length = 0
-         }
-         getSimpleName() {
-           return "keyboard"
-         }
-         _getLocalRotation() {
-           const mm = this.camera._calculateHandednessMultiplier();
-           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * mm
-         }
-       }, (() => {
-         const Om = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         xm = [(0, Xm.D)()], Qm = [(0, Xm.D)()], nm = [(0, Xm.D)()], gm = [(0, Xm.D)()], Ym = [(0, Xm.D)()], cm = [(0, Xm.D)()], Km = [(0, Xm.D)()], ym = [(0, Xm.D)()], em = [(0, Xm.D)()], Fm = [(0, Xm.D)()], bm = [(0, Xm.D)()], (0, am.i)(null, null, xm, {
- ... (356 more removed lines; see GitHub link above)
+       }
+       return {
+         stringValue: cc(String(UU))
+       }
+     }
+ 
+     function bd(UU, pU, aU, EU) {
+       const cU = [],
+         XU = Math.min(UU.length, 1e3);
+       let dU = 0;
+       for (; XU > dU && aU.remainingNodes > 0; dU++) try {
+         const XU = dU in UU ? UU[dU] : void 0;
+         if (Ia(XU)) continue;
+         cU.push(Vd(XU, pU, aU, EU))
+       } catch (UU) {
+         cU.push({
+ ... (1 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1992-L2086` → after: `L1766-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1766-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1766-L1778) · [Before (L1992-L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L1992-L2086)

```diff
-       })(), mm
-     })();
-     var rm;
-     ! function(mm) {
-       mm[mm.MoveRelative = 0] = "MoveRelative", mm[mm.RotateRelative = 1] = "RotateRelative", mm[mm.MoveScene = 2] = "MoveScene"
-     }(rm || (rm = {}));
-     let dm = (() => {
-       var mm;
-       let xm, Qm, nm, gm, Ym, cm, Km, ym, em, Fm = Tm,
-         bm = [];
-       return mm = class extends Fm {
-         constructor() {
-           super(...arguments), this.camera = (0, am.j)(this, bm), this._moveRelative = Om.n.Zero(), this._rotateRelative = Om.n.Zero(), this._moveScene = Om.n.Zero(), this._wheelXAction = rm.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = rm.MoveRelative, thi … [truncated]
-         }
-         getClassName() {
-           return "FreeCameraMouseWheelInput"
- ... (79 more removed lines; see GitHub link above)
+       }
+       return UU.length > dU && cU.push({
+         stringValue: ac
+       }), cU
+     }
+ 
+     function Cd(UU, pU, aU, EU) {
+       const cU = [];
+       for (const XU in UU)
+         if (Md.call(UU, XU)) {
+           if (!XU) {
+             null == pU || pU.debug("Dropping an attribute with an empty key");
+             continue
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2088-L2253` → after: `L1780-L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1780-L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1780-L1795) · [Before (L2088-L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2088-L2253)

```diff
-           switch (Qm) {
-             case 0:
-               am.set(mm, 0, 0);
-               break;
-             case 1:
-               am.set(0, mm, 0);
-               break;
-             case 2:
-               am.set(0, 0, mm)
-           }
-         }
-       }, (() => {
-         const Om = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fm[Symbol.metadata] ?? null) : void 0;
-         xm = [(0, Xm.D)()], Qm = [(0, Xm.D)()], nm = [(0, Xm.D)()], gm = [(0, Xm.D)()], Ym = [(0, Xm.D)()], cm = [(0, Xm.D)()], Km = [(0, Xm.D)()], ym = [(0, Xm.D)()], em = [(0, Xm.D)()], (0, am.i)(mm, null, xm, {
-           kind: "setter",
-           name: "wheelXMoveRelative",
- ... (150 more removed lines; see GitHub link above)
+           if (cU.length >= 1e3 || 0 >= aU.remainingNodes) {
+             null == pU || pU.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
+           }
+           try {
+             const dU = UU[XU];
+             if (Pa(dU) || la(dU)) continue;
+             cU.push({
+               key: cc(XU),
+               value: Vd(dU, pU, aU, EU)
+             })
+           } catch (UU) {
+             cU.push({
+               key: cc(XU),
+               value: {
+                 stringValue: Ec
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2255-L2257` → after: `L1797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1797) · [Before (L2255-L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2255-L2257)

```diff
-             }), this._observer = this.camera.Vxm()._inputManager._addCameraPointerObserver(this._pointerInput, km.b.POINTERDOWN | km.b.POINTERUP | km.b.POINTERMOVE), this._onLostFocus) {
-             const mm = this.camera.mD().getInputElement();
-             mm && mm.addEventListener("blur", this._onLostFocus)
+             })
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2260-L2320` → after: `L1861-L1929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1861-L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1861-L1929) · [Before (L2260-L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2260-L2320)

```diff
-         detachControl() {
-           if (this._pointerInput) {
-             if (this._observer && (this.camera.Vxm()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
-               const mm = this.camera.mD().getInputElement();
-               mm && mm.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
-             }
-             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
-           }
-         }
-         checkInputs() {
-           if (null === this._offsetX || null === this._offsetY) return;
-           if (0 === this._offsetX && 0 === this._offsetY) return;
-           const mm = this.camera,
-             xm = mm.movement.input,
-             Qm = xm.getEntry("touch", "rotate"),
-             am = xm.getEntry("touch", "translate"),
- ... (45 more removed lines; see GitHub link above)
+       },
+       ld = qd.info;
+ 
+     function Rd(UU) {
+       try {
+         return cc(String(UU))
+       } catch (UU) {
+         return Ec
+       }
+     }
+ 
+     function Fd(UU, pU, aU, EU) {
+       const cU = UU.level || "info",
+         {
+           text: XU,
+           number: dU
+ ... (53 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2322-L2333` → after: `L1931-L1941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1931-L1941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1931-L1941) · [Before (L2322-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2322-L2333)

```diff
-           metadata: Om
-         }, Ym, cm), Om && Object.defineProperty(mm, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Om
-         })
-       })(), mm
-     })();
-     um.FreeCameraTouchInput = sm;
-     var Gm, fm, hm, Um = Qm(43785);
-     class Nm extends Pm {
+           scopeLogs: [{
+             scope: {
+               name: aU,
+               version: EU
+             },
+             logRecords: UU
+           }]
+         }]
+       }
+     }
+     var Zd = class {
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2335` → after: `L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1943) · [Before (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2335)

```diff
-         super(mm), this._mouseInput = null, this._mouseWheelInput = null
+         this._onFire = UU, this._firesAt = 0
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2337-L2338` → after: `L1945-L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1945-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1945-L1946) · [Before (L2337-L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2337-L2338)

```diff
-       addKeyboard() {
-         return this.add(new Am), this
+       get pending() {
+         return !!this._timer
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2340-L2342` → after: `L1948-L1951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1948-L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1948-L1951) · [Before (L2340-L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2340-L2342)

```diff
-       addMouse() {
-         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return this._mouseInput || (this._mouseInput = new om(mm), this.add(this._mouseInput)), this
+       arm(UU) {
+         this.clear(), this._firesAt = Date.now() + UU, this._timer = nc((() => {
+           this._timer = void 0, this._onFire()
+         }), UU)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2344-L2345` → after: `L1953-L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1953-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1953-L1954) · [Before (L2344-L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2344-L2345)

```diff
-       removeMouse() {
-         return this._mouseInput && this.remove(this._mouseInput), this
+       armNoEarlierThan(UU) {
+         this._timer && Date.now() + UU <= this._firesAt || this.arm(UU)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2347-L2348` → after: `L1956-L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1956-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1956-L1975) · [Before (L2347-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2347-L2348)

```diff
-       addMouseWheel() {
-         return this._mouseWheelInput || (this._mouseWheelInput = new dm, this.add(this._mouseWheelInput)), this
+       clear() {
+         this._timer && (clearTimeout(this._timer), this._timer = void 0)
+       }
+     };
+ 
+     function xd() {
+       return .75 + .5 * Math.random()
+     }
+ 
+     function zd(UU, pU, aU, EU) {
+       const cU = Math.min(Math.max(0, pU - 1), 6),
+         XU = UU * Math.pow(2, cU);
+       return Math.round((void 0 === EU ? XU : Math.min(XU, Math.max(EU, UU))) * aU)
+     }
+     var Bd = class {
+       constructor(UU, pU, aU, EU, cU) {
+ ... (4 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2350-L2351` → after: `L1977-L1978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1977-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1977-L1978) · [Before (L2350-L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2350-L2351)

```diff
-       removeMouseWheel() {
-         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
+       clearQueue() {
+         this._queueGeneration++, this._instance.setPersistedProperty(ha.LogsQueue, [])
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2353-L2354` → after: `L1980-L1981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1980-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1980-L1981) · [Before (L2353-L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2353-L2354)

```diff
-       addTouch() {
-         return this.add(new sm), this
+       reset() {
+         this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2356-L2357` → after: `L1983-L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1983-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1983-L1984) · [Before (L2356-L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2356-L2357)

```diff
-       clear() {
-         super.clear(), this._mouseInput = null
+       onReconnect() {
+         this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2359-L2362` → after: `L1986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1986) · [Before (L2359-L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2359-L2362)

```diff
-     }(Gm = Nm.prototype).addDeviceOrientation ?? (Gm.addDeviceOrientation = (0, Um.h)("FreeCameraInputsManager", "addDeviceOrientation")), (fm = Nm.prototype).addVirtualJoystick ?? (fm.addVirtualJoystick = (0, Um.h)("FreeCameraInputsManager", "addVirtualJoystick")), (hm = Nm.prot … [truncated]
-     var wm = Qm(43796),
-       Im = Qm(43903);
-     let Em = (() => {
+       captureLog(UU, pU) {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2364-L2436` → after: `L1988-L2050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1988-L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L1988-L2050) · [Before (L2364-L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2364-L2436)

```diff
-         let xm, Qm, nm, gm, Ym = bm,
-           cm = [],
-           Km = [],
-           ym = [],
-           em = [],
-           Fm = [],
-           Vm = [],
-           Dm = [],
-           um = [];
-         return mm = class extends Ym {
-           get angularSensibility() {
-             const mm = this.inputs.attached.mouse;
-             return mm ? mm.angularSensibility : 0
-           }
-           set angularSensibility(mm) {
-             const xm = this.inputs.attached.mouse;
- ... (57 more removed lines; see GitHub link above)
+         if (this._instance.isDisabled) return;
+         if (this._instance.optedOut) return;
+         if (!(null == UU ? void 0 : UU.body)) return;
+         const EU = this._runBeforeSend(UU);
+         if (null === EU) return;
+         if (!EU.body) return void this._logger.info("Log was rejected in beforeSend function");
+         if (!this._checkRateLimit()) return;
+         const cU = {
+           record: Fd(EU, null !== (aU = null == pU ? void 0 : pU.context) && void 0 !== aU ? aU : this._getContext(), this._logger, null == pU ? void 0 : pU.occurredAtMs)
+         };
+         this._onReady((() => this._enqueue(cU)))
+       }
+       _runBeforeSend(UU) {
+         const pU = this._config.beforeSend;
+         if (!pU) return UU;
+         const aU = Ta(pU) ? pU : [pU];
+ ... (47 more added lines; see GitHub link above)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2438-L2744` → after: `L2052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2052) · [Before (L2438-L2744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2438-L2744)

```diff
-           get keysRotateRight() {
-             const mm = this.inputs.attached.keyboard;
-             return mm ? mm.keysRotateRight : []
-           }
-           set keysRotateRight(mm) {
-             const xm = this.inputs.attached.keyboard;
-             xm && (xm.keysRotateRight = mm)
-           }
-           get keysRotateUp() {
-             const mm = this.inputs.attached.keyboard;
-             return mm ? mm.keysRotateUp : []
-           }
-           set keysRotateUp(mm) {
-             const xm = this.inputs.attached.keyboard;
-             xm && (xm.keysRotateUp = mm)
-           }
- ... (291 more removed lines; see GitHub link above)
+         }))()
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2746-L2760` → after: `L2054-L2061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2054-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2054-L2061) · [Before (L2746-L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2746-L2760)

```diff
-       static Intersects(mm, xm) {
-         return mm.intersectsMinMax(xm.minimumWorld, xm.maximumWorld)
-       }
-       static IntersectsSphere(mm, xm, Qm, am) {
-         const Om = nm._TmpVector3[0];
-         Xm.n.ClampToRef(Qm, mm, xm, Om);
-         return Xm.n.DistanceSquared(Qm, Om) <= am * am
-       }
-       static IsCompletelyInFrustum(mm, xm) {
-         for (let Qm = 0; Qm < 6; ++Qm) {
-           const am = xm[Qm];
-           for (let xm = 0; xm < 8; ++xm)
-             if (am.dotCoordinate(mm[xm]) < 0) return !1
-         }
-         return !0
+       _persistQueueAdvance(UU) {
+         var pU = this;
+         return ta((function*() {
+           var aU;
+           const EU = Math.max(0, UU - pU._evictedSinceAdvance),
+             cU = null !== (aU = pU._instance.getPersistedProperty(ha.LogsQueue)) && void 0 !== aU ? aU : [];
+           pU._instance.setPersistedProperty(ha.LogsQueue, cU.slice(EU)), yield pU._waitForStoragePersist()
+         }))()
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2762-L2772` → after: `L2063-L2064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2063-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2063-L2064) · [Before (L2762-L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2762-L2772)

```diff
-       static IsInFrustum(mm, xm) {
-         for (let Qm = 0; Qm < 6; ++Qm) {
-           let am = !0;
-           const Xm = xm[Qm];
-           for (let xm = 0; xm < 8; ++xm)
-             if (Xm.dotCoordinate(mm[xm]) >= 0) {
-               am = !1;
-               break
-             } if (am) return !1
-         }
-         return !0
+       _buildResourceAttributes() {
+         return Pd(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2774-L2805` → after: `L2066-L2070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2066-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2066-L2070) · [Before (L2774-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2774-L2805)

```diff
-     }
-     nm._TmpVector3 = (0, am.e)(3, Xm.n.Zero);
-     class gm {
-       constructor(mm, xm, Qm) {
-         this.center = Xm.n.Zero(), this.centerWorld = Xm.n.Zero(), this.minimum = Xm.n.Zero(), this.maximum = Xm.n.Zero(), this.reConstruct(mm, xm, Qm)
-       }
-       reConstruct(mm, xm, Qm) {
-         this.minimum.Dmm(mm), this.maximum.Dmm(xm);
-         const am = Xm.n.Distance(mm, xm);
-         xm.addToRef(mm, this.center).scaleInPlace(.5), this.radius = .5 * am, this._update(Qm || Xm.b.IdentityReadOnly)
-       }
-       scale(mm) {
-         const xm = gm._TmpVector3,
-           Qm = this.maximum.subtractToRef(this.minimum, xm[0]),
-           am = Qm.length();
-         Qm.normalizeFromLength(am);
- ... (16 more removed lines; see GitHub link above)
+       _enqueue(UU) {
+         var pU;
+         if (this._instance.optedOut) return;
+         const aU = null !== (pU = this._instance.getPersistedProperty(ha.LogsQueue)) && void 0 !== pU ? pU : [];
+         this._maxQueueSize > aU.length || (aU.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), aU.push(UU), this._instance.setPersistedProperty(ha.LogsQueue, aU), this._maxBufferSize > aU.length || this._retryAfter.isOpen()  … [truncated]
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2807-L2812` → after: `L2072-L2073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2072-L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2072-L2073) · [Before (L2807-L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2807-L2812)

```diff
-       isInFrustum(mm) {
-         const xm = this.centerWorld,
-           Qm = this.radiusWorld;
-         for (let am = 0; am < 6; am++)
-           if (mm[am].dotCoordinate(xm) <= -Qm) return !1;
-         return !0
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2814-L2818` → after: `L2075-L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2075-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2075-L2076) · [Before (L2814-L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2814-L2818)

```diff
-       isCenterInFrustum(mm) {
-         const xm = this.centerWorld;
-         for (let Qm = 0; Qm < 6; Qm++)
-           if (mm[Qm].dotCoordinate(xm) < 0) return !1;
-         return !0
+       _nextFlushDelay() {
+         return Math.max(zd(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2820-L2822` → after: `L2078-L2080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2078-L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2078-L2080) · [Before (L2820-L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2820-L2822)

```diff
-       intersectsPoint(mm) {
-         const xm = Xm.n.DistanceSquared(this.centerWorld, mm);
-         return !(this.radiusWorld * this.radiusWorld < xm)
+       _hasQueuedRecords() {
+         const UU = this._instance.getPersistedProperty(ha.LogsQueue);
+         return !!UU && UU.length > 0
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2824-L2827` → after: `L2082-L2088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2082-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2082-L2088) · [Before (L2824-L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2824-L2827)

```diff
-       static Intersects(mm, xm) {
-         const Qm = Xm.n.DistanceSquared(mm.centerWorld, xm.centerWorld),
-           am = mm.radiusWorld + xm.radiusWorld;
-         return !(am * am < Qm)
+       shutdown(UU) {
+         var pU = this;
+         return ta((function*() {
+           pU._flushTimer.clear();
+           const aU = pU.flush().catch((() => {}));
+           void 0 !== UU ? yield Mc(aU, UU): yield aU
+         }))()
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2829-L2832` → after: `L2090-L2106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2090-L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2090-L2106) · [Before (L2829-L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2829-L2832)

```diff
-       static CreateFromCenterAndRadius(mm, xm, Qm) {
-         this._TmpVector3[0].Dmm(mm), this._TmpVector3[1].copyFromFloats(0, 0, xm), this._TmpVector3[2].Dmm(mm), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].subtractInPlace(this._TmpVector3[1]);
-         const am = new gm(this._TmpVector3[0], this._TmpVector3[2]);
-         return am._worldMatrix = Qm || Xm.b.Identity(), am
+       flushWithTimeout(UU) {
+         var pU = this;
+         return ta((function*() {
+           const aU = pU.flush();
+           yield Mc(aU, UU, (() => {
+             aU.catch((() => {}))
+           }))
+         }))()
+       }
+       _flushInBackground() {
+         this.flush().then((() => {
+           this._consecutiveFlushFailures = 0, this._flushJitter = 1
+         }), (UU => {
+           this._consecutiveFlushFailures++, this._flushJitter = xd(), this._logger.error("PostHog logs flush failed:", UU)
+         })).finally((() => {
+           !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
+ ... (1 more added lines; see GitHub link above)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2835-L2850` → after: `L2114-L2119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2114-L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2114-L2119) · [Before (L2835-L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2835-L2850)

```diff
-     gm._TmpVector3 = (0, am.e)(3, Xm.n.Zero);
-     const Ym = {
-         min: 0,
-         max: 0
-       },
-       cm = {
-         min: 0,
-         max: 0
-       },
-       Km = (mm, xm, Qm) => {
-         const am = Xm.n.Dot(xm.centerWorld, mm),
-           Om = Math.abs(Xm.n.Dot(xm.directions[0], mm)) * xm.extendSize.x + Math.abs(Xm.n.Dot(xm.directions[1], mm)) * xm.extendSize.y + Math.abs(Xm.n.Dot(xm.directions[2], mm)) * xm.extendSize.z;
-         Qm.min = am - Om, Qm.max = am + Om
-       },
-       ym = (mm, xm, Qm) => (Km(mm, xm, Ym), Km(mm, Qm, cm), !(Ym.min > cm.max || cm.min > Ym.max));
-     class em {
+ 
+     function Nd(UU, pU, aU, EU) {
+       let cU = "";
+       return EU && (cU = Object.keys(EU).sort().map((UU => `${JSON.stringify(UU)}:${JSON.stringify(EU[UU])}`)).join(",")), `${UU}\0${pU}\0${null!=aU?aU:""}\0${cU}`
+     }
+     var Ld = class {
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2852-L2870` → after: `L2121-L2123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2121-L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2121-L2123) · [Before (L2852-L2870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2852-L2870)

```diff
-         this._isLocked = !1, this.boundingBox = new nm(mm, xm, Qm), this.boundingSphere = new gm(mm, xm, Qm)
-       }
-       reConstruct(mm, xm, Qm) {
-         this.boundingBox.reConstruct(mm, xm, Qm), this.boundingSphere.reConstruct(mm, xm, Qm)
-       }
-       get minimum() {
-         return this.boundingBox.minimum
-       }
-       get maximum() {
-         return this.boundingBox.maximum
-       }
-       get isLocked() {
-         return this._isLocked
-       }
-       set isLocked(mm) {
-         this._isLocked = mm
- ... (3 more removed lines; see GitHub link above)
+         this._instance = UU, this._config = pU, this._logger = aU, this._series = new Map, this._flushTimer = new Zd((() => this.flush().catch((UU => {
+           this._logger.error("Metrics flush failed:", UU)
+         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Hc, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2872-L2889` → after: `L2125-L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2125-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2125-L2134) · [Before (L2872-L2889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2872-L2889)

```diff
-       centerOn(mm, xm) {
-         const Qm = em._TmpVector3[0].Dmm(mm).subtractInPlace(xm),
-           am = em._TmpVector3[1].Dmm(mm).addInPlace(xm);
-         return this.boundingBox.reConstruct(Qm, am, this.boundingBox.getWorldMatrix()), this.boundingSphere.reConstruct(Qm, am, this.boundingBox.getWorldMatrix()), this
-       }
-       encapsulate(mm) {
-         const xm = Xm.n.Minimize(this.minimum, mm),
-           Qm = Xm.n.Maximize(this.maximum, mm);
-         return this.reConstruct(xm, Qm, this.boundingBox.getWorldMatrix()), this
-       }
-       encapsulateBoundingInfo(mm) {
-         const xm = Xm.l.Matrix[0];
-         this.boundingBox.getWorldMatrix().invertToRef(xm);
-         const Qm = Xm.l.JG[0];
-         return Xm.n.TransformCoordinatesToRef(mm.boundingBox.minimumWorld, xm, Qm), this.encapsulate(Qm), Xm.n.TransformCoordinatesToRef(mm.boundingBox.maximumWorld, xm, Qm), this.encapsulate(Qm), this
-       }
- ... (2 more removed lines; see GitHub link above)
+       count(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           aU = arguments.length > 2 ? arguments[2] : void 0;
+         this._capture({
+           name: UU,
+           type: "count",
+           value: pU,
+           unit: null == aU ? void 0 : aU.unit,
+           attributes: null == aU ? void 0 : aU.attributes
+         })
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2891-L2895` → after: `L2136-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2136-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2136-L2143) · [Before (L2891-L2895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2891-L2895)

```diff
-       isInFrustum(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if ((2 === xm || 3 === xm) && this.boundingSphere.isCenterInFrustum(mm)) return !0;
-         if (!this.boundingSphere.isInFrustum(mm)) return !1;
-         return !(1 !== xm && 3 !== xm) || this.boundingBox.isInFrustum(mm)
+       gauge(UU, pU, aU) {
+         this._capture({
+           name: UU,
+           type: "gauge",
+           value: pU,
+           unit: null == aU ? void 0 : aU.unit,
+           attributes: null == aU ? void 0 : aU.attributes
+         })
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2897-L2899` → after: `L2145-L2152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2145-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2145-L2152) · [Before (L2897-L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2897-L2899)

```diff
-       get diagonalLength() {
-         const mm = this.boundingBox;
-         return mm.maximumWorld.subtractToRef(mm.minimumWorld, em._TmpVector3[0]).length()
+       histogram(UU, pU, aU) {
+         this._capture({
+           name: UU,
+           type: "histogram",
+           value: pU,
+           unit: null == aU ? void 0 : aU.unit,
+           attributes: null == aU ? void 0 : aU.attributes
+         })
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2901-L2902` → after: `L2154-L2167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2154-L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2154-L2167) · [Before (L2901-L2902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2901-L2902)

```diff
-       isCompletelyInFrustum(mm) {
-         return this.boundingBox.isCompletelyInFrustum(mm)
+       flush() {
+         var UU = this;
+         const pU = this._flushPromise,
+           aU = function() {
+             var aU = ta((function*() {
+               pU && (yield pU.catch((() => {}))), yield UU._doFlush()
+             }));
+             return function() {
+               return aU.apply(this, arguments)
+             }
+           }()().finally((() => {
+             this._flushPromise === aU && (this._flushPromise = null)
+           }));
+         return this._flushPromise = aU, aU
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2904-L2905` → after: `L2169-L2172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2169-L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2169-L2172) · [Before (L2904-L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2904-L2905)

```diff
-       _checkCollision(mm) {
-         return mm._canDoCollision(this.boundingSphere.centerWorld, this.boundingSphere.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
+       drainWindow() {
+         if (0 === this._series.size) return null;
+         const UU = this._series;
+         return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(UU)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2907-L2908` → after: `L2174-L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2174-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2174-L2202) · [Before (L2907-L2908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2907-L2908)

```diff
-       intersectsPoint(mm) {
-         return !!this.boundingSphere.centerWorld && (!!this.boundingSphere.intersectsPoint(mm) && !!this.boundingBox.intersectsPoint(mm))
+       reset() {
+         this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Se … [truncated]
+       }
+       _capture(UU) {
+         if (this._instance.isDisabled || this._instance.optedOut) return;
+         const pU = this._runBeforeSend(UU);
+         if (null === pU) return;
+         if (!pU.name || "string" != typeof pU.name) return void this._logger.warn("Dropping metric with empty name");
+         if ("number" != typeof pU.value || !Number.isFinite(pU.value)) return void this._logger.warn(`Dropping metric '${pU.name}': value must be a finite number`);
+         if ("count" === pU.type && 0 > pU.value) return void this._logger.warn(`Dropping count '${pU.name}': counters are monotonic, value must be >= 0`);
+         let aU, EU;
+         try {
+           aU = pU.attributes ? rc({}, pU.attributes) : void 0, EU = Nd(pU.type, pU.name, pU.unit, aU)
+         } catch (UU) {
+           return void this._logger.warn(`Dropping metric '${pU.name}': attributes could not be serialized`, UU)
+         }
+ ... (13 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2910-L2916` → after: `L2204-L2205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2204-L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2204-L2205) · [Before (L2910-L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2910-L2916)

```diff
-       intersects(mm, xm) {
-         if (!gm.Intersects(this.boundingSphere, mm.boundingSphere)) return !1;
-         if (!nm.Intersects(this.boundingBox, mm.boundingBox)) return !1;
-         if (!xm) return !0;
-         const Qm = this.boundingBox,
-           am = mm.boundingBox;
-         return !!ym(Qm.directions[0], Qm, am) && (!!ym(Qm.directions[1], Qm, am) && (!!ym(Qm.directions[2], Qm, am) && (!!ym(am.directions[0], Qm, am) && (!!ym(am.directions[1], Qm, am) && (!!ym(am.directions[2], Qm, am) && (!!ym(Xm.n.Cross(Qm.directions[0], am.directions[0]), Qm … [truncated]
+       _admitNewSeries() {
+         return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribut … [truncated]
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2918-L2945` → after: `L2207-L2230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2207-L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2207-L2230) · [Before (L2918-L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2918-L2945)

```diff
-     }
-     em._TmpVector3 = (0, am.e)(2, Xm.n.Zero)
-   },
-   43861: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => Om
-     });
-     var am = Qm(43796);
-     let Xm = !1;
- 
-     function Om() {
-       Xm || (Xm = !0, am.d.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, am.d.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, am.d.prototype.createRenderPassId = function(mm) {
- ... (12 more removed lines; see GitHub link above)
+       _fold(UU, pU) {
+         switch (UU.type) {
+           case "count":
+             var aU;
+             UU.total = (null !== (aU = UU.total) && void 0 !== aU ? aU : 0) + pU;
+             break;
+           case "gauge":
+             UU.last = pU;
+             break;
+           case "histogram": {
+             UU.hist || (UU.hist = {
+               count: 0,
+               sum: 0,
+               min: pU,
+               max: pU,
+               bucketCounts: new Array(ud.length + 1).fill(0)
+ ... (8 more added lines; see GitHub link above)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2985-L3004` → after: `L2234-L2244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2234-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2234-L2244) · [Before (L2985-L3004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L2985-L3004)

```diff
-       process(mm, xm, Qm) {
-         let am = "";
-         if (this.line) {
-           let Qm = this.line;
-           const Xm = xm.processor;
-           if (Xm) {
-             Xm.lineProcessor && (Qm = Xm.lineProcessor(Qm, xm.isFragment, xm.processingContext));
-             const am = xm.processor?.attributeKeywordName ?? "attribute",
-               Om = xm.isFragment && xm.processor?.varyingFragmentKeywordName ? xm.processor?.varyingFragmentKeywordName : !xm.isFragment && xm.processor?.varyingVertexKeywordName ? xm.processor?.varyingVertexKeywordName : "varying";
-             if (!xm.isFragment && Xm.attributeProcessor && this.line.startsWith(am)) Qm = Xm.attributeProcessor(this.line, mm, xm.processingContext);
-             else if (Xm.varyingProcessor && (Xm.varyingCheck?.(this.line, xm.isFragment) || !Xm.varyingCheck && this.line.startsWith(Om))) Qm = Xm.varyingProcessor(this.line, xm.isFragment, mm, xm.processingContext);
-             else if (Xm.uniformProcessor && Xm.uniformRegexp && Xm.uniformRegexp.test(this.line)) xm.lookForClosingBracketForUniformBuffer || (Qm = Xm.uniformProcessor(this.line, xm.isFragment, mm, xm.processingContext));
-             else if (Xm.uniformBufferProcessor && Xm.uniformBufferRegexp && Xm.uniformBufferRegexp.test(this.line)) xm.lookForClosingBracketForUniformBuffer || (Qm = Xm.uniformBufferProcessor(this.line, xm.isFragment, xm.processingContext), xm.lookForClosingBracketForUniformBuffe … [truncated]
-             else if (Xm.textureProcessor && Xm.textureRegexp && Xm.textureRegexp.test(this.line)) Qm = Xm.textureProcessor(this.line, xm.isFragment, mm, xm.processingContext);
-             else if ((Xm.uniformProcessor || Xm.uniformBufferProcessor) && this.line.startsWith("uniform") && !xm.lookForClosingBracketForUniformBuffer) {
-               /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? Xm.uniformProcessor && (Qm = Xm.uniformProcessor(this.line, xm.isFragment, mm, xm.processingContext)) : Xm.uniformBufferProcessor && (Qm = Xm.uniformBufferProcessor(this.line, xm.isFragment,  … [truncated]
- ... (4 more removed lines; see GitHub link above)
+       _runBeforeSend(UU) {
+         const pU = this._config.beforeSend;
+         if (!pU) return UU;
+         const aU = Ta(pU) ? pU : [pU];
+         let EU = UU;
+         for (const cU of aU) try {
+           const UU = cU(EU);
+           if (!UU) return this._logger.info("Metric was rejected in beforeSend function"), null;
+           EU = UU
+         } catch (UU) {
+           return this._logger.error("Error in beforeSend function for metric:", UU), null
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3006-L3007` → after: `L2246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2246) · [Before (L3006-L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3006-L3007)

```diff
-         for (const Xm of this.children) am += Xm.process(mm, xm, Qm);
-         return this.additionalDefineKey && (mm[this.additionalDefineKey] = this.additionalDefineValue || "true", Qm[this.additionalDefineKey] = mm[this.additionalDefineKey]), am
+         return EU
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3009-L3012` → after: `L2248-L2249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2248-L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2248-L2249) · [Before (L3009-L3012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3009-L3012)

```diff
-     }
-     class Xm {
-       constructor() {
-         this._lines = []
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3014-L3015` → after: `L2251-L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2251-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2251-L2252) · [Before (L3014-L3015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3014-L3015)

```diff
-       get currentLine() {
-         return this._lines[this.lineIndex]
+       _nextFlushDelay() {
+         return Math.max(zd(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3017-L3018` → after: `L2254-L2291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2254-L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2254-L2291) · [Before (L3017-L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3017-L3018)

```diff
-       get canRead() {
-         return this.lineIndex < this._lines.length - 1
+       _doFlush() {
+         var UU = this;
+         return ta((function*() {
+           if (UU._flushTimer.clear(), 0 === UU._series.size) return;
+           const pU = UU._series;
+           UU._series = new Map, UU._seriesCapWarned = !1, UU._typeByName = new Map, UU._typeCollisionWarned = new Set;
+           const aU = UU._generation,
+             EU = yield UU._instance._sendMetricsBatch(UU._buildPayload(pU));
+           if (aU === UU._generation) switch (UU._retryAfter.record(EU), "retry-later" === EU.kind ? (UU._consecutiveFlushFailures++, UU._flushJitter = xd()) : (UU._consecutiveFlushFailures = 0, UU._flushJitter = 1), UU._flushTimer.pending && UU._flushTimer.arm(UU._nextFlushDelay( … [truncated]
+             case "ok":
+               return;
+             case "retry-later":
+               return UU._mergeWindowBack(pU), void UU._flushTimer.armNoEarlierThan(UU._nextFlushDelay());
+             case "too-large":
+               return void UU._logger.warn("Metrics batch exceeded the server size limit and was dropped");
+             case "fatal":
+ ... (22 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3020-L3043` → after: `L2293-L2343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2293-L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2293-L2343) · [Before (L3020-L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3020-L3043)

```diff
-       set lines(mm) {
-         this._lines.length = 0;
-         for (const xm of mm) {
-           if (!xm || "\r" === xm) continue;
-           if ("#" === xm[0]) {
-             this._lines.push(xm);
-             continue
-           }
-           const mm = xm.trim();
-           if (!mm) continue;
-           if (mm.startsWith("//")) {
-             this._lines.push(xm);
-             continue
-           }
-           const Qm = mm.indexOf(";");
-           if (-1 === Qm) this._lines.push(mm);
- ... (8 more removed lines; see GitHub link above)
+       _buildMetrics(UU) {
+         const pU = Yd(Date.now()),
+           aU = new Map;
+         for (const dU of UU.values()) {
+           var EU;
+           const UU = Nd(dU.type, dU.name, dU.unit, void 0);
+           let HU = aU.get(UU);
+           HU || (HU = rc({
+             name: dU.name
+           }, dU.unit && {
+             unit: dU.unit
+           }), "count" === dU.type ? HU.sum = {
+             aggregationTemporality: 1,
+             isMonotonic: !0,
+             dataPoints: []
+           } : "gauge" === dU.type ? HU.gauge = {
+ ... (35 more added lines; see GitHub link above)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3046-L3051` → after: `L2347-L2363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2347-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2347-L2363) · [Before (L3046-L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3046-L3051)

```diff
-     }
-     class Om extends am {
-       process(mm, xm, Qm) {
-         for (let am = 0; am < this.children.length; am++) {
-           const Xm = this.children[am];
-           if (Xm.isValid(mm)) return Xm.process(mm, xm, Qm)
+       _mergeWindowBack(UU) {
+         for (const [EU, cU] of UU) {
+           const UU = this._series.get(EU);
+           if (UU) switch (UU.windowStartMs = Math.min(UU.windowStartMs, cU.windowStartMs), UU.type) {
+             case "count":
+               var pU, aU;
+               UU.total = (null !== (pU = UU.total) && void 0 !== pU ? pU : 0) + (null !== (aU = cU.total) && void 0 !== aU ? aU : 0);
+               break;
+             case "gauge":
+               break;
+             case "histogram":
+               if (cU.hist)
+                 if (UU.hist) {
+                   UU.hist.count += cU.hist.count, UU.hist.sum += cU.hist.sum, UU.hist.min = Math.min(UU.hist.min, cU.hist.min), UU.hist.max = Math.max(UU.hist.max, cU.hist.max);
+                   for (let pU = 0; UU.hist.bucketCounts.length > pU; pU++) UU.hist.bucketCounts[pU] += cU.hist.bucketCounts[pU]
+                 } else UU.hist = cU.hist
+ ... (1 more added lines; see GitHub link above)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3055-L3082` → after: `L2366-L2380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2366-L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2366-L2380) · [Before (L3055-L3082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3055-L3082)

```diff
-     }
-     class nm extends am {
-       isValid(mm) {
-         return this.testExpression.isTrue(mm)
-       }
-     }
-     class gm {
-       isTrue(mm) {
-         return !0
-       }
-       static postfixToInfix(mm) {
-         const xm = [];
-         for (const Qm of mm)
-           if (void 0 === gm._OperatorPriority[Qm]) xm.push(Qm);
-           else {
-             const mm = xm[xm.length - 1],
- ... (12 more removed lines; see GitHub link above)
+     };
+     const Gd = function(UU) {
+         let {
+           debugEnabled: pU
+         } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const aU = {
+           _log(aU) {
+             let EU;
+             try {
+               EU = typeof window > "u" ? void 0 : window
+             } catch (UU) {
+               return
+             }
+             for (var XU = arguments.length, dU = new Array(XU > 1 ? XU - 1 : 0), HU = 1; HU < XU; HU++) dU[HU - 1] = arguments[HU];
+             EU && (cU.DEBUG || EU.POSTHOG_DEBUG || pU) && !la(EU.console) && EU.console && ("__rrweb_original__" in EU.console[aU] ? EU.console[aU].__rrweb_original__ : EU.console[aU])(UU, ...dU)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3084-L3085` → after: `L2382-L2384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2382-L2384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2382-L2384) · [Before (L3084-L3085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3084-L3085)

```diff
-           Om = mm => {
-             am < gm._Stack.length - 1 && (gm._Stack[++am] = mm)
+           debug() {
+             for (var UU = arguments.length, pU = new Array(UU), EU = 0; EU < UU; EU++) pU[EU] = arguments[EU];
+             aU._log("debug", ...pU)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3087-L3134` → after: `L2386-L2413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2386-L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2386-L2413) · [Before (L3087-L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3087-L3134)

```diff
-           nm = () => gm._Stack[am],
-           Ym = () => -1 === am ? "!!INVALID EXPRESSION!!" : gm._Stack[am--];
-         let cm = 0,
-           Km = "";
-         for (; cm < mm.length;) {
-           const xm = mm.charAt(cm),
-             ym = cm < mm.length - 1 ? mm.substring(cm, 2 + cm) : "";
-           if ("(" === xm) Km = "", Om(xm);
-           else if (")" === xm) {
-             for (Xm(); - 1 !== am && "(" !== nm();) Qm.push(Ym());
-             Ym()
-           } else if (gm._OperatorPriority[ym] > 1) {
-             for (Xm(); - 1 !== am && gm._OperatorPriority[nm()] >= gm._OperatorPriority[ym];) Qm.push(Ym());
-             Om(ym), cm++
-           } else Km += xm;
-           cm++
- ... (32 more removed lines; see GitHub link above)
+           info() {
+             for (var UU = arguments.length, pU = new Array(UU), EU = 0; EU < UU; EU++) pU[EU] = arguments[EU];
+             aU._log("log", ...pU)
+           },
+           warn() {
+             for (var UU = arguments.length, pU = new Array(UU), EU = 0; EU < UU; EU++) pU[EU] = arguments[EU];
+             aU._log("warn", ...pU)
+           },
+           error() {
+             for (var UU = arguments.length, pU = new Array(UU), EU = 0; EU < UU; EU++) pU[EU] = arguments[EU];
+             aU._log("error", ...pU)
+           },
+           critical() {
+             for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
+             console.error(UU, ...aU)
+           },
+ ... (12 more added lines; see GitHub link above)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3136-L3139` → after: `L2415-L2435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2415-L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2415-L2435) · [Before (L3136-L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3136-L3139)

```diff
-     class Km extends gm {
-       isTrue(mm) {
-         return this.leftOperand.isTrue(mm) && this.rightOperand.isTrue(mm)
-       }
+ 
+     function Qd(UU, pU) {
+       if (!Ia(UU))
+         if (Ta(UU)) UU.forEach(pU);
+         else if ((UU => UU instanceof FormData)(UU)) UU.forEach(((UU, aU) => pU(UU, aU)));
+       else
+         for (const aU in UU) Ca.call(UU, aU) && pU(UU[aU], aU)
+     }
+     const td = function(UU) {
+       for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
+       for (const cU of aU)
+         for (const pU in cU) void 0 !== cU[pU] && (UU[pU] = cU[pU]);
+       return UU
+     };
+ 
+     function Jd(UU) {
+ ... (5 more added lines; see GitHub link above)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3141-L3170` → after: `L2437-L2444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2437-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2437-L2444) · [Before (L3141-L3170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3141-L3170)

```diff
-     class ym extends gm {
-       constructor(mm, xm, Qm) {
-         super(), this.define = mm, this.operand = xm, this.testValue = Qm
-       }
-       toString() {
-         return `${this.define} ${this.operand} ${this.testValue}`
-       }
-       isTrue(mm) {
-         let xm = !1;
-         const Qm = parseInt(void 0 != mm[this.define] ? mm[this.define] : this.define),
-           am = parseInt(void 0 != mm[this.testValue] ? mm[this.testValue] : this.testValue);
-         if (isNaN(Qm) || isNaN(am)) return !1;
-         switch (this.operand) {
-           case ">":
-             xm = Qm > am;
-             break;
- ... (14 more removed lines; see GitHub link above)
+     const yd = function(UU) {
+         return function() {
+           try {
+             for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
+             return UU.apply(this, aU)
+           } catch (UU) {
+             Sd.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), Sd.critical(UU)
+           }
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3172-L3184` → after: `L2446-L2452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2446-L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2446-L2452) · [Before (L3172-L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3172-L3184)

```diff
-         return xm
-       }
-     }
-     var em = Qm(43785),
-       Fm = Qm(43782);
-     const bm = /defined\s*?\((.+?)\)/g,
-       Vm = /defined\s*?\[(.+?)\]/g,
-       Dm = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
-       um = /__decl__/,
-       Pm = /light\{X\}.(\w*)/g,
-       tm = /\{X\}/g,
-       Jm = [],
-       Am = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
+       },
+       kd = function(UU) {
+         const pU = {};
+         return Qd(UU, (function(UU, aU) {
+           (Ra(UU) && UU.length > 0 || Za(UU)) && (pU[aU] = UU)
+         })), pU
+       };
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3187` → after: `L2455-L2459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2455-L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2455-L2459) · [Before (L3187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3187)

```diff
-       mm.processor && mm.processor.initializeShaders && mm.processor.initializeShaders(mm.processingContext)
+       const pU = rc({}, UU);
+       for (const aU of ["name", "message", "stack", "cause", "errors"]) try {
+         aU in UU && (pU[aU] = UU[aU])
+       } catch (UU) {}
+       return pU
```
