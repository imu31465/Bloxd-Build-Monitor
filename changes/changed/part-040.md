# Changed — Bundle Modifications Report (Part 040 / 102)

- **Updated at**: `2026-12-18T01:20 JST`
- **Part**: `40 / 102` (**307** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 039](part-039.md) · [Part 041 →](part-041.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/349.js` (awn0ps.888c7eee → kq0h7.48001e13 · continued)

- **File**: `bundles/bloxd.io/chunks/js/349.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1)

#### 3. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L919-L1095` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/349.js#L19-L21) · [Before (L919-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/349.js#L919-L1095)

```diff
-       return tU.buffer !== ww.buffer && (tU = new Uint8Array(ww.buffer)), tU
-     }
- 
-     function QU(ww, Pw, Uw) {
-       const Fw = ww.zt(66, Pw, 4);
-       if (Fw < 0) return !1;
-       return ww.view.setUint8(Fw + 0, Uw), !0
-     }
- 
-     function hU(ww, Pw, Uw) {
-       const Fw = ww.zt(67, Pw, 4);
-       if (Fw < 0) return !1;
-       return ww.view.setUint32(Fw + 0, Uw, !0), !0
-     }
- 
-     function EU(ww, Pw, Uw) {
- ... (161 more removed lines; see GitHub link above)
+       const DO = OO.trim().toLowerCase(),
+         MO = DO.lastIndexOf("@");
+       return "gmail.com" !== DO.slice(MO + 1) ? DO : `${DO.slice(0,MO).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
```

#### 4. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1097-L1270` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/349.js#L23-L25) · [Before (L1097-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/349.js#L1097-L1270)

```diff
- 
-     function GU(ww, Pw, Uw, Fw) {
-       const Dw = ww.zt(390, Pw, 8);
-       if (Dw < 0) return !1;
-       const uw = ww.view;
-       return uw.setInt32(Dw + 0, Uw, !0), uw.setFloat32(Dw + 4, Fw, !0), !0
-     }
- 
-     function vU(ww, Pw, Uw, Fw, Dw, uw) {
-       const jw = ww.zt(391, Pw, 12);
-       if (jw < 0) return !1;
-       const pw = ww.view;
-       return pw.setFloat32(jw + 0, Uw, !0), pw.setFloat32(jw + 4, Fw, !0), pw.setUint8(jw + 8, Dw), pw.setUint8(jw + 9, uw), !0
-     }
- 
-     function CU(ww, Pw, Uw) {
- ... (158 more removed lines; see GitHub link above)
+     async function QO(OO) {
+       const DO = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(aO(OO)));
+       return (0, IO.h)(new Uint8Array(DO))
```

#### 5. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1273-L1419` → after: `L28-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L28-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/349.js#L28-L60) · [Before (L1273-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/349.js#L1273-L1419)

```diff
-       constructor(ww, Pw) {
-         this.core = ww, this.afterCall = Pw
-       }
-       canModify(ww, Pw, Uw) {
-         const Fw = this.core.T_(ww, Pw, Uw);
-         return this.afterCall(), Fw
-       }
-       terrainBlocked(ww, Pw, Uw, Fw, Dw) {
-         const uw = this.core.jPw(ww, Pw, Uw, Fw, Dw);
-         return this.afterCall(), uw
-       }
-       Qe(ww, Pw, Uw, Fw) {
-         const Dw = this.core.pE(ww, Pw, Uw, Fw);
-         return this.afterCall(), Dw
-       }
-       blockData(ww, Pw, Uw) {
- ... (131 more removed lines; see GitHub link above)
+       constructor(OO, DO, MO) {
+         this.firebaseSdk = OO, this.setHashedEmail = DO, this.clearHashedEmail = MO, this.sentHash = null, this.latestUpdate = 0
+       }
+       async onLogin(OO) {
+         const DO = ++this.latestUpdate,
+           MO = (0, TO.j)(SO.k, OO) ? await this.emailOf(OO) : null,
+           HO = null === MO ? null : await QO(MO);
+         DO === this.latestUpdate && HO !== this.sentHash && (this.sentHash = HO, null === HO ? this.clearHashedEmail() : this.setHashedEmail(HO))
+       }
+       async emailOf(OO) {
+         var DO, MO;
+         const TO = null !== (DO = await (null === (MO = await this.firebaseSdk()) || void 0 === MO ? void 0 : MO.getCurrentUserEmail(OO))) && void 0 !== DO ? DO : null;
+         return null === TO && console.warn(`AD: The ${OO} login has no email to hash for Venatus`), TO
+       }
+     }
+ 
+ ... (17 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/350.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/350.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea)

#### 1. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4-L457` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L4) · [Before (L4-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L4-L457)

```diff
-   43694: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => ow,
-       e: () => pw,
-       h: () => jw
-     });
-     var Fw = Uw(43701),
-       Dw = Uw(7773),
-       uw = Uw(43710);
- 
-     function jw(ww) {
-       return ww.payloadKind === Dw.kc.Msgpack ? (0, Fw.b)(ww.payload) : void 0
-     }
- 
-     function pw(ww, Pw) {
-       if (Pw.payloadKind === Dw.kc.Bytes || Pw.payloadKind === Dw.kc.MsgpackBin) return (0, uw.e)(ww, Pw.payload)
- ... (438 more removed lines; see GitHub link above)
+   43782: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L460-L461` → after: `L10-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L10-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L10-L20) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L460-L461)

```diff
-       B: () => Mw,
-       E: () => Dw,
+       Ac: () => TD,
+       Ad: () => NO,
+       Bb: () => uD,
+       Be: () => ZM,
+       Bg: () => FM,
+       Cc: () => LD,
+       Cf: () => TT,
+       D: () => SD,
+       Db: () => SO,
+       Df: () => OT,
+       Ed: () => ED,
```

#### 3. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L464` → after: `L26-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L26-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L26-L38) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L464)

```diff
-       K: () => Hw,
+       Gb: () => XO,
+       Gc: () => RO,
+       Ge: () => zM,
+       Gf: () => MT,
+       Hb: () => pD,
+       Hd: () => QO,
+       I: () => eO,
+       Ic: () => aD,
+       Ie: () => vM,
+       Jd: () => xD,
+       Jg: () => EM,
+       Kb: () => VO,
+       Kf: () => ST,
```

#### 4. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L466` → after: `L40-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L40-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L40-L54) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L466)

```diff
-       O: () => Aw,
+       Lc: () => kD,
+       Mc: () => MD,
+       Me: () => tM,
+       Nb: () => OM,
+       Nc: () => AO,
+       Nd: () => FD,
+       Nf: () => VM,
+       Oe: () => WM,
+       P: () => zO,
+       Pb: () => iO,
+       Qb: () => GO,
+       Qe: () => NM,
+       Rc: () => CO,
+       Rd: () => rO,
+       Rf: () => KM,
```

#### 5. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L470` → after: `L68-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L68-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L68-L73) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L470)

```diff
-       Z: () => hw,
+       Xb: () => DD,
+       Xc: () => ID,
+       Y: () => GD,
+       Yb: () => PD,
+       Ye: () => YM,
+       Yf: () => bM,
```

#### 6. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L476` → after: `L94-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L94-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L94-L101) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L476)

```diff
-       i: () => gw,
+       ge: () => JO,
+       gf: () => uT,
+       hc: () => pO,
+       hf: () => sM,
+       ib: () => TM,
+       id: () => HM,
+       ie: () => ZO,
+       ig: () => PM,
```

#### 7. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L478` → after: `L103-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L103-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L103-L109) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L478)

```diff
-       jb: () => mw,
+       k: () => dO,
+       kb: () => SM,
+       kc: () => wO,
+       l: () => aM,
+       le: () => LO,
+       lf: () => eM,
+       lg: () => lM,
```

#### 8. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L480-L481` → after: `L111-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L111-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L111-L126) · [Before (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L480-L481)

```diff
-       n: () => Fw,
-       r: () => uw,
+       mc: () => QD,
+       md: () => IM,
+       nb: () => hO,
+       nc: () => aO,
+       nf: () => AM,
+       p: () => uO,
+       pe: () => kM,
+       pg: () => UM,
+       q: () => cD,
+       qc: () => mD,
+       qd: () => KO,
+       qf: () => yM,
+       rb: () => MM,
+       re: () => HT,
+       s: () => BD,
+       sg: () => CM,
```

#### 9. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L483-L484` → after: `L128-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L128-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L128-L144) · [Before (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L483-L484)

```diff
-       v: () => ew,
-       w: () => Lw
+       tc: () => cO,
+       tf: () => jM,
+       ud: () => fO,
+       vb: () => DM,
+       vc: () => FO,
+       vd: () => WO,
+       ve: () => nM,
+       vf: () => RM,
+       wg: () => oM,
+       x: () => tD,
+       yc: () => oD,
+       yf: () => IT,
+       zb: () => zD,
+       zd: () => lO,
+       ze: () => XM,
+       zf: () => DT,
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L486` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L146) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L486)

```diff
-     const Fw = 2,
+     const TO = -2147483648,
```

#### 11. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L488-L503` → after: `L148-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L148-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L148-L251) · [Before (L488-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L488-L503)

```diff
-       uw = 27,
-       jw = 40,
-       pw = 52,
-       ow = 59,
-       Lw = 63,
-       Kw = 83,
-       tw = 84,
-       ew = 89,
-       Qw = 91,
-       hw = 93,
-       Ew = 94,
-       Zw = 95,
-       gw = 97,
-       Ww = 101,
-       nw = 102,
-       sw = 73,
+       HO = 12,
+       IO = 4095,
+       uO = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       kO = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+         Spectating: 16,
+         AttemptingBreak: 32,
+ ... (88 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L505-L512` → after: `L253-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L253-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L253-L805) · [Before (L505-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L505-L512)

```diff
-       Aw = 86,
-       lw = 60,
-       dw = 17,
-       Hw = 56,
-       qw = 100,
-       Mw = 81;
- 
-     function mw(ww, Pw) {
+       yO = 255,
+       iO = {
+         Off: 0,
+         On: 1,
+         Keep: 2
+       },
+       YO = {
+         AltVeto: 1,
+         AltAction: 2,
+         Click: 3,
+         ChangeBlock: 4,
+         DropItem: 5,
+         Tick: 6,
+         Message: 7,
+         Create: 8,
+         Director: 11
+ ... (537 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L514-L679` → after: `L807-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L807-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L807-L856) · [Before (L514-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L514-L679)

```diff
-         case Fw:
-           return function(ww) {
-             return {
-               ww: Iw(ww),
-               Fw: ww.float(),
-               Dw: ww.long()
-             }
-           }(Pw);
-         case Dw:
-           return function(ww) {
-             return {
-               jD: Sw(ww),
-               pD: Sw(ww)
-             }
-           }(Pw);
-         case uw:
- ... (150 more removed lines; see GitHub link above)
+         case 32:
+           return 4 === TO && (null === (HO = SO.tickEnd) || void 0 === HO || HO.call(SO, XD.fL(DO, MO)), !0);
+         case 33:
+           return 12 === TO && (null === (IO = SO.entitySpawned) || void 0 === IO || IO.call(SO, pD.serverId(DO, MO), pD.index(DO, MO), pD.kind(DO, MO)), !0);
+         case 34:
+           return 12 === TO && (null === (uO = SO.entityDespawned) || void 0 === uO || uO.call(SO, pD.serverId(DO, MO), pD.index(DO, MO), pD.kind(DO, MO)), !0);
+         case 39:
+           return !(TO < 20) && (null === (kO = SO.changeBlockFail) || void 0 === kO || kO.call(SO, wD.pos(DO, MO, 0), wD.pos(DO, MO, 1), wD.pos(DO, MO, 2), wD.actual(DO, MO), wD.dataLen(DO, MO), MO + 20, TO - 20), !0);
+         case 46:
+           return 0 === TO && (null === (aO = SO.changeBlockFailEnd) || void 0 === aO || aO.call(SO), !0);
+         case 48:
+           return 20 === TO && (null === (QO = SO.inventoryEvent) || void 0 === QO || QO.call(SO, CD.what(DO, MO), CD.value(DO, MO), CD.pos(DO, MO, 0), CD.pos(DO, MO, 1), CD.pos(DO, MO, 2), CD.block(DO, MO)), !0);
+         case 49:
+           return 4 === TO && (null === (LO = SO.heldItemChanged) || void 0 === LO || LO.call(SO, ZD.item(DO, MO), ZD.slot(DO, MO)), !0);
+         case 50:
+           return 16 === TO && (null === (gO = SO.shotDamage) || void 0 === gO || gO.call(SO, KD.target(DO, MO), KD.damage(DO, MO), KD.distance(DO, MO), KD.crit(DO, MO)), !0);
+ ... (34 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L681` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L858) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L681)

```diff
-           throw new Error(`no reader for to-client message ${ww}`)
+           return !1
```

#### 15. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L684-L688` → after: `L861-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L861-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L861-L989) · [Before (L684-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L684-L688)

```diff
- 
-     function fw(ww) {
-       return {
-         entityName: ww.str()
-       }
+     const aM = {
+       SetChunkAddDistance: 2,
+       WatchEntityInfo: 66,
+       EventResync: 67,
+       WatchPromptPick: 68,
+       SetLocalDbId: 69,
+       SetAltVeto: 128,
+       EnchantOfferRequest: 130,
+       ClearPickupDelay: 131,
+       SyncOpMarker: 132,
+       SetHooks: 133,
+       SetPublicLobby: 144,
+       ClickCodeBlock: 145,
+       Send: 256,
+       Leave: 257,
+       SetPaused: 258,
+ ... (113 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L691-L693` → after: `L992-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L992-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L992-L995) · [Before (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L691-L693)

```diff
-     function Bw(ww) {
-       const Pw = ww.index(4);
-       return 0 === Pw ? ww.str() : 1 === Pw ? ww.long() : 2 === Pw ? ww.bool() : fw(ww)
+     function UM(OO, DO, MO) {
+       const TO = OO.AL(258, DO, 4);
+       if (TO < 0) return !1;
+       return OO.view.setUint8(TO + 0, MO), !0
```

#### 17. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L696-L699` → after: `L998-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L998-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L998-L1005) · [Before (L696-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L696-L699)

```diff
-     function zw(ww) {
-       return 0 === ww.index(2) ? null : function(ww) {
-         return ww.map(Bw)
-       }(ww)
+     function sM(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
+       const aO = OO.AL(320, DO, 48 + kO.length);
+       if (aO < 0) return !1;
+       const QO = OO.view;
+       QO.setUint32(aO + 0, MO, !0), QO.setUint16(aO + 4, TO, !0), QO.setUint16(aO + 6, SO, !0), QO.setUint32(aO + 8, HO, !0);
+       for (let LO = 0; LO < 3; LO++) QO.setFloat64(aO + 12 + 8 * LO, IO[LO], !0);
+       for (let LO = 0; LO < 3; LO++) QO.setFloat32(aO + 36 + 4 * LO, uO[LO], !0);
+       return LM(QO).set(kO, QO.byteOffset + aO + 48), !0
```

#### 18. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L702-L706` → after: `L1008-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1008-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1008-L1015) · [Before (L702-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L702-L706)

```diff
-     function Yw(ww) {
-       return {
-         translationKey: ww.str(),
-         params: zw(ww)
-       }
+     function AM(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
+       const aO = OO.AL(321, DO, 48 + kO.length);
+       if (aO < 0) return !1;
+       const QO = OO.view;
+       QO.setUint32(aO + 0, MO, !0), QO.setInt32(aO + 4, TO, !0), QO.setUint16(aO + 8, SO, !0), QO.setUint16(aO + 10, HO, !0);
+       for (let LO = 0; LO < 3; LO++) QO.setFloat64(aO + 12 + 8 * LO, IO[LO], !0);
+       for (let LO = 0; LO < 3; LO++) QO.setFloat32(aO + 36 + 4 * LO, uO[LO], !0);
+       return LM(QO).set(kO, QO.byteOffset + aO + 48), !0
```

#### 19. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L709-L710` → after: `L1018-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1018-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1018-L1025) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L709-L710)

```diff
-     function Sw(ww) {
-       return 0 === ww.index(2) ? null : ww.str()
+     function RM(OO, DO, MO, TO, SO, HO, IO) {
+       const uO = OO.AL(322, DO, 44 + IO.length);
+       if (uO < 0) return !1;
+       const kO = OO.view;
+       kO.setUint32(uO + 0, MO, !0), kO.setUint32(uO + 4, TO, !0);
+       for (let aO = 0; aO < 3; aO++) kO.setFloat64(uO + 8 + 8 * aO, SO[aO], !0);
+       for (let aO = 0; aO < 3; aO++) kO.setFloat32(uO + 32 + 4 * aO, HO[aO], !0);
+       return LM(kO).set(IO, kO.byteOffset + uO + 44), !0
```

#### 20. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L713-L720` → after: `L1028-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1028-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1028-L1031) · [Before (L713-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L713-L720)

```diff
-     function iw(ww) {
-       return 0 === ww.index(2) ? null : function(ww) {
-         return {
-           color: Sw(ww),
-           colour: Sw(ww),
-           fontSize: Sw(ww)
-         }
-       }(ww)
+     function jM(OO, DO, MO) {
+       const TO = OO.AL(323, DO, 4);
+       if (TO < 0) return !1;
+       return OO.view.setUint32(TO + 0, MO, !0), !0
```

#### 21. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L723-L727` → after: `L1034-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1034-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1034-L1040) · [Before (L723-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L723-L727)

```diff
-     function kw(ww) {
-       return {
-         icon: ww.str(),
-         style: iw(ww)
-       }
+     function eM(OO, DO, MO, TO, SO, HO) {
+       const IO = OO.AL(324, DO, 32 + HO.length);
+       if (IO < 0) return !1;
+       const uO = OO.view;
+       uO.setUint32(IO + 0, MO, !0), uO.setUint32(IO + 4, TO, !0);
+       for (let kO = 0; kO < 3; kO++) uO.setFloat64(IO + 8 + 8 * kO, SO[kO], !0);
+       return LM(uO).set(HO, uO.byteOffset + IO + 32), !0
```

#### 22. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L730-L738` → after: `L1043-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1043-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1043-L1044) · [Before (L730-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L730-L738)

```diff
-     function xw(ww) {
-       const Pw = ww.index(3);
-       return 0 === Pw ? {
-         string: ww.str()
-       } : 1 === Pw ? {
-         styledEntityName: fw(ww)
-       } : {
-         styledTranslatedText: Yw(ww)
-       }
+     function yM(OO, DO) {
+       return !(OO.AL(325, DO, 0) < 0)
```

#### 23. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L741-L743` → after: `L1047-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1047-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1047-L1051) · [Before (L741-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L741-L743)

```diff
-     function Gw(ww) {
-       const Pw = ww.index(3);
-       return 0 === Pw ? null : 1 === Pw ? ww.str() : ww.long()
+     function iM(OO, DO, MO, TO, SO, HO) {
+       const IO = OO.AL(384, DO, 16);
+       if (IO < 0) return !1;
+       const uO = OO.view;
+       return uO.setUint32(IO + 0, MO, !0), uO.setUint32(IO + 4, TO, !0), uO.setFloat32(IO + 8, SO, !0), uO.setFloat32(IO + 12, HO, !0), !0
```

#### 24. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L746-L747` → after: `L1054-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1054-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1054-L1060) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L746-L747)

```diff
-     function vw(ww) {
-       return 0 === ww.index(2) ? null : ww.float()
+     function YM(OO, DO, MO, TO, SO, HO, IO) {
+       const uO = OO.AL(385, DO, 36 + IO.length);
+       if (uO < 0) return !1;
+       const kO = OO.view;
+       kO.setUint32(uO + 0, MO, !0), kO.setUint32(uO + 4, TO, !0);
+       for (let aO = 0; aO < 3; aO++) kO.setFloat64(uO + 8 + 8 * aO, SO[aO], !0);
+       return kO.setUint32(uO + 32, HO, !0), LM(kO).set(IO, kO.byteOffset + uO + 36), !0
```

#### 25. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L750-L760` → after: `L1063-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1063-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1063-L1070) · [Before (L750-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L750-L760)

```diff
-     function Cw(ww) {
-       return 0 === ww.index(2) ? null : function(ww) {
-         return {
-           color: Sw(ww),
-           colour: Sw(ww),
-           fontWeight: Gw(ww),
-           fontStyle: Sw(ww),
-           fontSize: Sw(ww),
-           opacity: vw(ww)
-         }
-       }(ww)
+     function WM(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
+       const aO = OO.AL(386, DO, 56 + kO.length);
+       if (aO < 0) return !1;
+       const QO = OO.view;
+       QO.setUint32(aO + 0, MO, !0), QO.setUint8(aO + 4, TO);
+       for (let LO = 0; LO < 4; LO++) QO.setFloat32(aO + 8 + 4 * LO, SO[LO], !0);
+       for (let LO = 0; LO < 3; LO++) QO.setFloat64(aO + 24 + 8 * LO, HO[LO], !0);
+       return QO.setUint32(aO + 48, IO, !0), QO.setUint32(aO + 52, uO, !0), LM(QO).set(kO, QO.byteOffset + aO + 56), !0
```

#### 26. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L763-L768` → after: `L1073-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1073-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1073-L1082) · [Before (L763-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L763-L768)

```diff
-     function yw(ww) {
-       return {
-         str: xw(ww),
-         style: Cw(ww),
-         clickableUrl: Sw(ww)
-       }
+     function fM(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
+       const aO = OO.AL(387, DO, 56);
+       if (aO < 0) return !1;
+       const QO = OO.view;
+       QO.setUint32(aO + 0, MO, !0), QO.setUint16(aO + 4, TO, !0), QO.setUint8(aO + 6, SO);
+       for (let LO = 0; LO < 3; LO++) QO.setFloat64(aO + 8 + 8 * LO, HO[LO], !0);
+       for (let LO = 0; LO < 2; LO++) QO.setFloat32(aO + 32 + 4 * LO, IO[LO], !0);
+       QO.setFloat32(aO + 40, uO, !0);
+       for (let LO = 0; LO < 3; LO++) QO.setFloat32(aO + 44 + 4 * LO, kO[LO], !0);
+       return !0
```

#### 27. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L771-L772` → after: `L1085-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1085-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1085-L1088) · [Before (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L771-L772)

```diff
-     function Rw(ww) {
-       return ww.str()
+     function NM(OO, DO, MO) {
+       const TO = OO.AL(388, DO, 4);
+       if (TO < 0) return !1;
+       return OO.view.setUint32(TO + 0, MO, !0), !0
```

#### 28. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L775-L776` → after: `L1091-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1091-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1091-L1095) · [Before (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L775-L776)

```diff
-     function Ow(ww) {
-       return ww.Zt(Rw)
+     function lM(OO, DO, MO, TO) {
+       const SO = OO.AL(389, DO, 8);
+       if (SO < 0) return !1;
+       const HO = OO.view;
+       return HO.setInt32(SO + 0, MO, !0), HO.setFloat32(SO + 4, TO, !0), !0
```

#### 29. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L779-L780` → after: `L1098-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1098-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1098-L1102) · [Before (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L779-L780)

```diff
-     function Tw(ww) {
-       return 0 === ww.index(2) ? null : Ow(ww)
+     function dM(OO, DO, MO, TO) {
+       const SO = OO.AL(390, DO, 8);
+       if (SO < 0) return !1;
+       const HO = OO.view;
+       return HO.setInt32(SO + 0, MO, !0), HO.setFloat32(SO + 4, TO, !0), !0
```

#### 30. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L783-L791` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1105-L1109) · [Before (L783-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L783-L791)

```diff
-     function Jw(ww) {
-       return {
-         type: ww.str(),
-         progress: ww.float(),
-         width: Sw(ww),
-         height: Sw(ww),
-         colours: Tw(ww),
-         backgroundColour: Sw(ww)
-       }
+     function qM(OO, DO, MO, TO, SO, HO) {
+       const IO = OO.AL(391, DO, 12);
+       if (IO < 0) return !1;
+       const uO = OO.view;
+       return uO.setFloat32(IO + 0, MO, !0), uO.setFloat32(IO + 4, TO, !0), uO.setUint8(IO + 8, SO), uO.setUint8(IO + 9, HO), !0
```

#### 31. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L794-L799` → after: `L1112-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1112-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1112-L1115) · [Before (L794-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L794-L799)

```diff
-     function Vw(ww) {
-       return {
-         type: ww.str(),
-         action: ww.str(),
-         style: Cw(ww)
-       }
+     function hM(OO, DO, MO) {
+       const TO = OO.AL(392, DO, 4);
+       if (TO < 0) return !1;
+       return OO.view.setUint32(TO + 0, MO, !0), !0
```

#### 32. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L802-L818` → after: `L1118-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1118-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1118-L1122) · [Before (L802-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L802-L818)

```diff
-     function rw(ww) {
-       const Pw = ww.index(7);
-       return 0 === Pw ? {
-         string: ww.str()
-       } : 1 === Pw ? {
-         entityName: fw(ww)
-       } : 2 === Pw ? {
-         translatedText: Yw(ww)
-       } : 3 === Pw ? {
-         styledIcon: kw(ww)
-       } : 4 === Pw ? {
-         Pw: yw(ww)
-       } : 5 === Pw ? {
-         styledProgressBar: Jw(ww)
-       } : {
-         styledKeyBinding: Vw(ww)
- ... (1 more removed lines; see GitHub link above)
+     function rM(OO, DO, MO, TO, SO) {
+       const HO = OO.AL(393, DO, 12);
+       if (HO < 0) return !1;
+       const IO = OO.view;
+       return IO.setUint32(HO + 0, MO, !0), IO.setUint16(HO + 4, TO, !0), IO.setFloat32(HO + 8, SO, !0), !0
```

#### 33. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L821-L822` → after: `L1125-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1125-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1125-L1133) · [Before (L821-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L821-L822)

```diff
-     function Iw(ww) {
-       return ww.Zt(rw)
+     function cM(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO, QO, LO) {
+       const gO = OO.AL(394, DO, 56 + LO.length);
+       if (gO < 0) return !1;
+       const zO = OO.view;
+       zO.setUint32(gO + 0, MO, !0), zO.setUint16(gO + 4, TO, !0), zO.setUint8(gO + 6, SO), zO.setUint8(gO + 7, HO);
+       for (let EO = 0; EO < 3; EO++) zO.setFloat64(gO + 8 + 8 * EO, IO[EO], !0);
+       zO.setFloat32(gO + 32, uO, !0), zO.setInt32(gO + 36, kO, !0);
+       for (let EO = 0; EO < 3; EO++) zO.setFloat32(gO + 40 + 4 * EO, aO[EO], !0);
+       return zO.setFloat32(gO + 52, QO, !0), LM(zO).set(LO, zO.byteOffset + gO + 56), !0
```

#### 34. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L826-L827` → after: `L1136-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1136-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1136-L1139) · [Before (L826-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L826-L827)

```diff
-     function Nw(ww) {
-       return Xw[ww.index(5)]
+     function JM(OO, DO, MO) {
+       const TO = OO.AL(398, DO, 4);
+       if (TO < 0) return !1;
+       return OO.view.setUint32(TO + 0, MO, !0), !0
```

#### 35. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L830-L831` → after: `L1142-L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1142-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1142-L1146) · [Before (L830-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L830-L831)

```diff
-     function bw(ww) {
-       return 0 === ww.index(2) ? null : ww.double()
+     function BM(OO, DO, MO, TO, SO) {
+       const HO = OO.AL(399, DO, 12);
+       if (HO < 0) return !1;
+       const IO = OO.view;
+       return IO.setUint32(HO + 0, MO, !0), IO.setUint32(HO + 4, TO, !0), IO.setFloat32(HO + 8, SO, !0), !0
```

#### 36. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L834-L846` → after: `L1149-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1149-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1149-L1154) · [Before (L834-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L834-L846)

```diff
-     function wP(ww) {
-       return 0 === ww.index(2) ? null : function(ww) {
-         return {
-           VU: bw(ww),
-           rU: ww.double(),
-           IU: ww.double(),
-           XU: ww.bool(),
-           description: Iw(ww),
-           NU: ww.str(),
-           scale: bw(ww),
-           rotation: bw(ww)
-         }
-       }(ww)
+     function mM(OO, DO, MO) {
+       const TO = OO.AL(400, DO, 128);
+       if (TO < 0) return !1;
+       const SO = OO.view;
+       for (let HO = 0; HO < 32; HO++) SO.setFloat32(TO + 0 + 4 * HO, MO[HO], !0);
+       return !0
```

#### 37. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L849-L850` → after: `L1157-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1157-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1157-L1160) · [Before (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L849-L850)

```diff
-     function PP(ww) {
-       return 0 === ww.index(2) ? null : ww.bool()
+     function FM(OO, DO, MO) {
+       const TO = OO.AL(448, DO, 4);
+       if (TO < 0) return !1;
+       return OO.view.setFloat32(TO + 0, MO, !0), !0
```

#### 38. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L853-L864` → after: `L1163-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1163-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1163-L1168) · [Before (L853-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L853-L864)

```diff
-     function UP(ww) {
-       return 0 === ww.index(2) ? null : function(ww) {
-         return {
-           wF: ww.double(),
-           icon: ww.str(),
-           label: Iw(ww),
-           PF: ww.bool(),
-           scale: bw(ww),
-           rotation: bw(ww),
-           UF: PP(ww)
-         }
-       }(ww)
+     function tM(OO, DO, MO, TO) {
+       const SO = OO.AL(450, DO, 12);
+       if (SO < 0) return !1;
+       const HO = OO.view;
+       for (let IO = 0; IO < 2; IO++) HO.setFloat32(SO + 0 + 4 * IO, MO[IO], !0);
+       return HO.setUint8(SO + 8, TO), !0
```

#### 39. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L867-L882` → after: `L1171-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1171-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1171-L1175) · [Before (L867-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L867-L882)

```diff
-     function FP(ww) {
-       return 0 === ww.index(2) ? null : function(ww) {
-         return {
-           VU: bw(ww),
-           DF: ww.double(),
-           uF: ww.double(),
-           jF: ww.double(),
-           gravity: ww.double(),
-           pF: ww.double(),
-           oF: ww.double(),
-           LF: ww.double(),
-           XU: ww.bool(),
-           description: Iw(ww),
-           icon: Sw(ww)
-         }
-       }(ww)
+     function oM(OO, DO, MO, TO) {
+       const SO = OO.AL(452, DO, 8);
+       if (SO < 0) return !1;
+       const HO = OO.view;
+       return HO.setFloat32(SO + 0, MO, !0), HO.setUint8(SO + 4, TO), !0
```

#### 40. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L885-L895` → after: `L1178-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1178-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1178-L1182) · [Before (L885-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L885-L895)

```diff
-     function DP(ww) {
-       return 0 === ww.index(2) ? null : function(ww) {
-         return {
-           speed: ww.double(),
-           tF: ww.double(),
-           label: Iw(ww),
-           icon: Sw(ww),
-           scale: bw(ww),
-           rotation: bw(ww)
-         }
-       }(ww)
+     function vM(OO, DO, MO, TO, SO) {
+       const HO = OO.AL(454, DO, 4);
+       if (HO < 0) return !1;
+       const IO = OO.view;
+       return IO.setUint8(HO + 0, MO), IO.setUint8(HO + 1, TO), IO.setUint8(HO + 2, SO), !0
```

#### 41. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L898-L899` → after: `L1185-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1185-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1185-L1190) · [Before (L898-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L898-L899)

```diff
-     function uP(ww) {
-       return 0 === ww.index(2) ? null : ww.long()
+     function VM(OO, DO, MO, TO) {
+       const SO = OO.AL(455, DO, 40);
+       if (SO < 0) return !1;
+       const HO = OO.view;
+       for (let IO = 0; IO < 9; IO++) HO.setInt32(SO + 0 + 4 * IO, MO[IO], !0);
+       return HO.setUint32(SO + 36, TO, !0), !0
```

#### 42. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L902-L912` → after: `L1193-L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1193-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1193-L1197) · [Before (L902-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L902-L912)

```diff
-     function jP(ww) {
-       return 0 === ww.index(2) ? null : function(ww) {
-         return {
-           QF: ww.long(),
-           hF: ww.double(),
-           EF: ww.double(),
-           ZF: uP(ww),
-           label: Iw(ww),
-           icon: Sw(ww)
-         }
-       }(ww)
+     function bM(OO, DO, MO, TO) {
+       const SO = OO.AL(456, DO, 8);
+       if (SO < 0) return !1;
+       const HO = OO.view;
+       return HO.setFloat32(SO + 0, MO, !0), HO.setUint8(SO + 4, TO), !0
```

#### 43. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L915-L923` → after: `L1200-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1200-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1200-L1206) · [Before (L915-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L915-L923)

```diff
-     function pP(ww) {
-       return {
-         type: Nw(ww),
-         progressBar: wP(ww),
-         timedClick: UP(ww),
-         gravityBar: FP(ww),
-         precisionBar: DP(ww),
-         rhythmClick: jP(ww)
-       }
+     function GM(OO, DO, MO, TO, SO) {
+       const HO = OO.AL(457, DO, 16);
+       if (HO < 0) return !1;
+       const IO = OO.view;
+       for (let uO = 0; uO < 3; uO++) IO.setInt32(HO + 0 + 4 * uO, MO[uO], !0);
+       for (let uO = 0; uO < 3; uO++) IO.setInt8(HO + 12 + 1 * uO, TO[uO]);
+       return IO.setUint8(HO + 15, SO), !0
```

#### 44. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L927-L930` → after: `L1209-L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1209-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1209-L1214) · [Before (L927-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L927-L930)

```diff
-     function LP(ww) {
-       return 0 === ww.index(2) ? null : function(ww) {
-         return oP[ww.index(2)]
-       }(ww)
+     function nM(OO, DO, MO, TO) {
+       const SO = OO.AL(458, DO, 16);
+       if (SO < 0) return !1;
+       const HO = OO.view;
+       for (let IO = 0; IO < 3; IO++) HO.setFloat32(SO + 0 + 4 * IO, MO[IO], !0);
+       return HO.setFloat32(SO + 12, TO, !0), !0
```

#### 45. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L933-L934` → after: `L1217-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1217-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1217-L1221) · [Before (L933-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L933-L934)

```diff
-     function KP(ww) {
-       return ww.float()
+     function OT(OO, DO, MO, TO) {
+       const SO = OO.AL(530, DO, 4 + TO.length);
+       if (SO < 0) return !1;
+       const HO = OO.view;
+       return HO.setUint8(SO + 0, MO), LM(HO).set(TO, HO.byteOffset + SO + 4), !0
```

#### 46. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L937-L938` → after: `L1224-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1224-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1224-L1228) · [Before (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L937-L938)

```diff
-     function tP(ww) {
-       return ww.Zt(KP)
+     function DT(OO, DO, MO, TO, SO, HO) {
+       const IO = OO.AL(531, DO, 12 + HO.length);
+       if (IO < 0) return !1;
+       const uO = OO.view;
+       return uO.setFloat32(IO + 0, MO, !0), uO.setFloat32(IO + 4, TO, !0), uO.setUint32(IO + 8, SO, !0), LM(uO).set(HO, uO.byteOffset + IO + 12), !0
```

#### 47. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L941-L942` → after: `L1231-L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1231-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1231-L1235) · [Before (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L941-L942)

```diff
-     function eP(ww) {
-       return 0 === ww.index(2) ? null : tP(ww)
+     function MT(OO, DO, MO, TO, SO, HO) {
+       const IO = OO.AL(532, DO, 12 + HO.length);
+       if (IO < 0) return !1;
+       const uO = OO.view;
+       return uO.setInt32(IO + 0, MO, !0), uO.setInt32(IO + 4, TO, !0), uO.setUint32(IO + 8, SO, !0), LM(uO).set(HO, uO.byteOffset + IO + 12), !0
```

#### 48. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L945-L946` → after: `L1238-L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1238-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1238-L1242) · [Before (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L945-L946)

```diff
-     function QP(ww) {
-       return 0 === ww.index(2) ? null : Iw(ww)
+     function TT(OO, DO, MO, TO, SO) {
+       const HO = OO.AL(533, DO, 8 + SO.length);
+       if (HO < 0) return !1;
+       const IO = OO.view;
+       return IO.setInt32(HO + 0, MO, !0), IO.setInt32(HO + 4, TO, !0), LM(IO).set(SO, IO.byteOffset + HO + 8), !0
```

#### 49. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L949-L950` → after: `L1245-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1245-L1246) · [Before (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L949-L950)

```diff
-     function hP(ww) {
-       return ww.long()
+     function ST(OO, DO) {
+       return !(OO.AL(576, DO, 0) < 0)
```

#### 50. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L953-L956` → after: `L1249-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1249-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1249-L1256) · [Before (L953-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L953-L956)

```diff
-     function EP(ww) {
-       return 0 === ww.index(2) ? null : function(ww) {
-         return ww.Zt(hP)
-       }(ww)
+     function HT(OO, DO, MO, TO, SO, HO) {
+       const IO = OO.AL(577, DO, 36 + HO.length);
+       if (IO < 0) return !1;
+       const uO = OO.view;
+       uO.setUint8(IO + 0, MO);
+       for (let kO = 0; kO < 16; kO++) uO.setUint8(IO + 4 + 1 * kO, TO[kO]);
+       for (let kO = 0; kO < 16; kO++) uO.setUint8(IO + 20 + 1 * kO, SO[kO]);
+       return LM(uO).set(HO, uO.byteOffset + IO + 36), !0
```

#### 51. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L959-L965` → after: `L1259-L1263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1259-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1259-L1263) · [Before (L959-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L959-L965)

```diff
-     function ZP(ww) {
-       return 0 === ww.index(2) ? null : function(ww) {
-         return {
-           Aw: ww.str(),
-           lw: ww.long()
-         }
-       }(ww)
+     function IT(OO, DO, MO, TO) {
+       const SO = OO.AL(578, DO, 4 + TO.length);
+       if (SO < 0) return !1;
+       const HO = OO.view;
+       return HO.setUint8(SO + 0, MO), LM(HO).set(TO, HO.byteOffset + SO + 4), !0
```

#### 52. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L968-L970` → after: `L1266-L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1266-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1266-L1270) · [Before (L968-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L968-L970)

```diff
-     function gP(ww) {
-       const Pw = ww.index(3);
-       return 0 === Pw ? null : 1 === Pw ? ww.str() : Yw(ww)
+     function uT(OO, DO, MO, TO, SO, HO, IO, uO) {
+       const kO = OO.AL(579, DO, 36);
+       if (kO < 0) return !1;
+       const aO = OO.view;
+       return aO.setFloat64(kO + 0, MO, !0), aO.setFloat64(kO + 8, TO, !0), aO.setFloat64(kO + 16, SO, !0), aO.setFloat64(kO + 24, HO, !0), aO.setUint16(kO + 32, IO, !0), aO.setUint8(kO + 34, uO), !0
```

#### 53. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L972-L977` → after: `L1272-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1272-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1272-L1274) · [Before (L972-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L972-L977)

```diff
- 
-     function WP(ww) {
-       return {
-         uw: ww.str(),
-         jw: ww.str(),
-         pw: ww.str()
+     class kT {
+       constructor(OO, DO) {
+         this.core = OO, this.afterCall = DO
```

#### 54. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L979-L986` → after: `L1276-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1276-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1276-L1278) · [Before (L979-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L979-L986)

```diff
-     }
- 
-     function nP(ww) {
-       return {
-         hP: ww.str(),
-         EP: Sw(ww),
-         ZP: Sw(ww),
-         gP: Ow(ww)
+       canModify(OO, DO, MO) {
+         const TO = this.core.I6(OO, DO, MO);
+         return this.afterCall(), TO
```

#### 55. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L988-L999` → after: `L1280-L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1280-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1280-L1282) · [Before (L988-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L988-L999)

```diff
-     }
- 
-     function sP(ww) {
-       return ww.Zt(nP)
-     }
- 
-     function aP(ww) {
-       return {
-         YD: ww.str(),
-         x: ww.long(),
-         y: ww.long(),
-         z: ww.long()
+       terrainBlocked(OO, DO, MO, TO, SO) {
+         const HO = this.core.tOO(OO, DO, MO, TO, SO);
+         return this.afterCall(), HO
```

#### 56. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1001-L1026` → after: `L1284-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1284-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1284-L1286) · [Before (L1001-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L1001-L1026)

```diff
-     }
- 
-     function AP(ww) {
-       return ww.Zt(aP)
-     }
- 
-     function lP(ww) {
-       return 0 === ww.index(2) ? null : function(ww) {
-         return {
-           Uu: ww.float(),
-           Fu: ww.long(),
-           Du: ww.long()
-         }
-       }(ww)
-     }
- 
- ... (10 more removed lines; see GitHub link above)
+       Tg(OO, DO, MO, TO) {
+         const SO = this.core.HP(OO, DO, MO, TO);
+         return this.afterCall(), SO
```

#### 57. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1028-L1039` → after: `L1288-L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1288-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1288-L1290) · [Before (L1028-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L1028-L1039)

```diff
-     }
- 
-     function HP(ww) {
-       return 0 === ww.index(2) ? null : function(ww) {
-         return ww.Zt(dP)
-       }(ww)
-     }
- 
-     function qP(ww) {
-       return {
-         OD: ww.str(),
-         cD: HP(ww)
+       blockData(OO, DO, MO) {
+         const TO = this.core.W8(OO, DO, MO);
+         return this.afterCall(), TO
```

#### 58. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1041-L1046` → after: `L1292-L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1292-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1292-L1294) · [Before (L1041-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L1041-L1046)

```diff
-     }
- 
-     function MP(ww) {
-       return {
-         blockName: ww.str(),
-         frequency: ww.float()
+       cameraSweep(OO, DO, MO, TO, SO, HO, IO) {
+         const uO = this.core.H6(OO, DO, MO, TO, SO, HO, IO);
+         return this.afterCall(), uO
```

#### 59. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1048-L1059` → after: `L1296-L1298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1296-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1296-L1298) · [Before (L1048-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L1048-L1059)

```diff
-     }
- 
-     function mP(ww) {
-       return ww.Zt(MP)
-     }
- 
-     function fP(ww) {
-       return {
-         pu: ww.str(),
-         ou: ww.str(),
-         frequency: ww.float(),
-         Lu: mP(ww)
+       hasServerTarget(OO) {
+         const DO = this.core.r_(OO);
+         return this.afterCall(), DO
```

#### 60. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1061-L1074` → after: `L1300-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1300-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1300-L1302) · [Before (L1061-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L1061-L1074)

```diff
-     }
- 
-     function BP(ww) {
-       return ww.Zt(fP)
-     }
- 
-     function zP(ww) {
-       return {
-         blockName: ww.str(),
-         radius: ww.long(),
-         Qu: ww.long(),
-         xD: ww.long(),
-         GD: ww.long(),
-         hu: ww.float()
+       entityInteractable(OO) {
+         const DO = this.core.e_(OO);
+         return this.afterCall(), DO
```

#### 61. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L1076-L1090` → after: `L1304-L1418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1304-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/350.js#L1304-L1418) · [Before (L1076-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/350.js#L1076-L1090)

```diff
-     }
- 
-     function YP(ww) {
-       return ww.Zt(zP)
-     }
- 
-     function SP(ww) {
-       return {
-         xD: ww.long(),
-         GD: ww.long(),
-         vD: ww.long(),
-         CD: ww.bool(),
-         yD: qP(ww),
-         uu: BP(ww),
-         tu: YP(ww)
+       entityCrouching(OO) {
+         const DO = this.core.A_(OO);
+         return this.afterCall(), DO
+       }
+       entityDrawn(OO) {
+         const DO = this.core.R_(OO);
+         return this.afterCall(), DO
+       }
+       predictServerPosition(OO, DO, MO, TO) {
+         const SO = this.core.kOO(OO, DO, MO, TO);
+         return this.afterCall(), SO
+       }
+       setOtherEntitySetting(OO, DO, MO) {
+         const TO = this.core.YOO(OO, DO, MO);
+         return this.afterCall(), TO
+       }
+ ... (99 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/351.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/351.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df)

#### 1. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/351.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/351.js#L4)

```diff
-   43891: (ww, Pw, Uw) => {
+   43813: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/351.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/351.js#L6-L7)

```diff
-       b: () => Dw,
-       c: () => uw
+       c: () => kO,
+       d: () => uO,
+       e: () => IO
```

#### 3. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L9` → after: `L10-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L10-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/351.js#L10-L47) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/351.js#L9)

```diff
-     let Fw = Number.NEGATIVE_INFINITY;
+     var TO = MO(43816),
+       SO = MO(7734),
+       HO = MO(43824);
+ 
+     function IO(OO) {
+       return OO.payloadKind === SO.hc.Msgpack ? (0, TO.d)(OO.payload) : void 0
+     }
+ 
+     function uO(OO, DO) {
+       if (DO.payloadKind === SO.hc.Bytes || DO.payloadKind === SO.hc.MsgpackBin) return (0, HO.e)(OO, DO.payload)
+     }
+ 
+     function kO(OO) {
+       return null !== OO && "object" === typeof OO
+     }
+   },
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L12-L16` → after: `L50-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L50-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/351.js#L50-L91) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/351.js#L12-L16)

```diff
-       Fw = performance.now()
-     }
- 
-     function uw(ww, Pw) {
-       return Pw - Fw <= ww
+       return 0 !== kO
+     }
+ 
+     function gO(OO) {
+       return IO.add(OO), () => {
+         IO.delete(OO)
+       }
+     }
+ 
+     function zO(OO) {
+       return uO.add(OO), () => {
+         uO.delete(OO)
+       }
+     }
+     const EO = "A raw message listener threw";
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L19-L35` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/351.js#L94) · [Before (L19-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/351.js#L19-L35)

```diff
-   43858: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => Fw
-     });
-     const Fw = {
-       stop: () => Fw,
-       fade: () => Fw,
-       rate: () => Fw,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => Fw,
-       setPannerAttr: () => Fw,
-       setPosition: () => Fw,
-       setMuffle: () => Fw
-     }
-   },
- ... (1 more removed lines; see GitHub link above)
+   43816: (OO, DO, MO) => {
```

#### 6. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L38-L39` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/351.js#L97) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/351.js#L38-L39)

```diff
-       g: () => Lw,
-       k: () => ow
+       h: () => QO
```

#### 7. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L41-L52` → after: `L99-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L99-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/351.js#L99-L447) · [Before (L41-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/351.js#L41-L52)

```diff
-     var Fw = Uw(7782),
-       Dw = Uw(4302),
-       uw = Uw(7651);
-     let jw = !1,
-       pw = !1;
- 
-     function ow(ww) {
-       jw = !0;
-       try {
-         ww()
-       } finally {
-         jw = !1
+     const TO = new TextDecoder;
+ 
+     function SO(OO) {
+       const DO = new HO(OO),
+         MO = DO.value();
+       if (DO.at !== OO.length) throw new Error(`msgpack: ${OO.length-DO.at} bytes after the value`);
+       return MO
+     }
+     class HO {
+       constructor(OO) {
+         this.bytes = OO, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(OO.buffer, OO.byteOffset, OO.byteLength)
+       }
+       value() {
+         const OO = this.u8();
+         if (OO <= 127) return OO;
+         if (OO >= 224) return OO - 256;
+ ... (333 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L57` → after: `L452-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L452-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/351.js#L452-L512) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/351.js#L57)

```diff
-       if (jw) return !1;
+       const MO = new HO(DO),
+         SO = (0, TO.gb)(OO, MO);
+       return MO.end(), SO
+     }
+   },
+   43807: (OO, DO, MO) => {
+     MO.d(DO, {
+       $: () => wO,
+       A: () => SO,
+       E: () => uO,
+       G: () => zO,
+       I: () => AO,
+       L: () => sO,
+       O: () => KO,
+       P: () => QO,
+       Q: () => LO,
+ ... (45 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L59-L68` → after: `L514-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L514-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/351.js#L514-L679) · [Before (L59-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/351.js#L59-L68)

```diff
-         case Fw.M.MouseDown:
-         case Fw.M.MouseUp:
-         case Fw.M.TouchStart:
-         case Fw.M.TouchEnd:
-         case Fw.M.TouchCancel:
-         case Fw.M.TouchButton:
-           return !0;
-         case Fw.M.KeyDown:
-         case Fw.M.KeyUp:
-           return 0 === (Pw & Dw.h.Repeat) && !(0, uw.c)(document.activeElement);
+         case TO:
+           return function(OO) {
+             return {
+               vD: vO(OO),
+               GD: OO.float(),
+               nD: OO.long()
+             }
+           }(DO);
+         case SO:
+           return function(OO) {
+             return {
+               DO: fO(OO),
+               MO: fO(OO)
+             }
+           }(DO);
+         case HO:
+ ... (150 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L70-L123` → after: `L681-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L681-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/351.js#L681-L1122) · [Before (L70-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/351.js#L70-L123)

```diff
-           return !1
-       }
-     }
- 
-     function Kw(ww) {
-       pw || (pw = !0, queueMicrotask((() => {
-         pw = !1, ww()
-       })))
-     }
-   },
-   43996: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => Fw
-     });
-     const Fw = 2e3
-   },
- ... (38 more removed lines; see GitHub link above)
+           throw new Error(`no reader for to-client message ${OO}`)
+       }
+     }
+ 
+     function yO(OO) {
+       return {
+         entityName: OO.str()
+       }
+     }
+ 
+     function iO(OO) {
+       const DO = OO.index(4);
+       return 0 === DO ? OO.str() : 1 === DO ? OO.long() : 2 === DO ? OO.bool() : yO(OO)
+     }
+ 
+     function YO(OO) {
+ ... (426 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/352.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/352.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130)

#### 1. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/352.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/352.js#L4)

```diff
-   44029: (ww, Pw, Uw) => {
+   44085: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/352.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/352.js#L6-L8)

```diff
-       b: () => ew,
-       f: () => ow,
-       i: () => Kw
+       e: () => IO,
+       h: () => HO
```

#### 3. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L10-L14` → after: `L9-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L9-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/352.js#L9-L42) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/352.js#L10-L14)

```diff
-     var Fw = Uw(2634),
-       Dw = Uw(1637),
-       uw = Uw(43685),
-       jw = Uw(43694),
-       pw = Uw(43718);
+     var TO = MO(2988),
+       SO = MO(685);
+ 
+     function HO(OO, DO) {
+       return null !== OO.gameSource && (0, TO.m)(DO, OO.gameSource)
+     }
+ 
+     function IO(OO, DO) {
+       if (null === OO.gameSource || "" === OO.gameSource || null === DO) return !0;
+       const MO = (0, SO.m)(DO) ? (0, SO.w)(DO) : null;
+       return null !== MO && HO(OO, MO)
+     }
+   },
+   44037: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => uO
+ ... (18 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L17-L19` → after: `L45-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L45-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/352.js#L45-L265) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/352.js#L17-L19)

```diff
-         this.members = new Map
-       }
-       apply(ww) {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO,
+           DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SO.k;
+         this.decode = OO, this.register = DO, this.decoded = new Map
+       }
+       warm() {
+         for (let OO = 0; OO < TO.e.length; OO++) this.part(OO).catch((DO => {
+           console.warn(`The grayscale armour ${TO.e[OO]} image didn't decode ahead of use`, DO)
+         }))
+       }
+       async load(OO, DO) {
+         const {
+           width: MO,
+           height: HO,
+           pixels: IO
+         } = await this.part(OO), uO = new ImageData(function(OO, DO) {
+           const MO = new Uint8ClampedArray(OO.length);
+ ... (205 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L21-L23` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/352.js#L267) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/352.js#L21-L23)

```diff
-           added: [],
-           removed: [],
-           settingChanges: []
+           key: OO
```

#### 6. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L25-L36` → after: `L269-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L269-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/352.js#L269-L327) · [Before (L25-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/352.js#L25-L36)

```diff
-         for (const Fw of ww.QP) {
-           let ww = this.members.get(Fw.hP);
-           if (ww || (ww = {
-               name: null,
-               settings: {}
-             }, this.members.set(Fw.hP, ww), Pw.added.push(Fw.hP)), null !== Fw.EP && (ww.name = Fw.EP), null !== Fw.ZP || Fw.gP.length > 0) {
-             const Uw = null === Fw.ZP ? {} : JSON.parse(Fw.ZP);
-             Object.assign(ww.settings, Uw);
-             for (const Pw of Fw.gP) delete ww.settings[Pw], Uw[Pw] = void 0;
-             Pw.settingChanges.push({
-               playerId: Fw.hP,
-               settings: Uw
+         this.loading.set(DO, MO), this.loadKey(OO).then((TO => {
+           this.Vg || this.loading.get(DO) !== MO ? this.release(TO.id) : (this.loading.delete(DO), this.answered.set(TO.id, OO), this.ready.push({
+             record: CO(OO, zO, TO),
+             key: OO,
+             id: TO.id
+           }))
+         }), (TO => {
+           if (this.Vg || this.loading.get(DO) !== MO) return;
+           this.loading.delete(DO), this.onFailure({
+             key: OO,
+             error: TO
+           });
+           const SO = TO instanceof IO.c && "decode" === TO.stage ? EO : PO;
+           this.ready.push({
+             record: CO(OO, SO, null),
+             key: OO,
+ ... (43 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L39-L47` → after: `L330-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L330-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/352.js#L330-L335) · [Before (L39-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/352.js#L39-L47)

```diff
-         }
-         for (const Fw of ww.WP) {
-           const ww = this.members.get(Fw);
-           var Uw;
-           if (ww) this.members.delete(Fw), Pw.removed.push({
-             playerId: Fw,
-             name: null !== (Uw = ww.name) && void 0 !== Uw ? Uw : void 0
-           })
-         }
+           this.glbTakenCount.get(OO.word) === DO && this.glbImages.set(OO.word, MO)
+         }
+         const TO = null === (DO = MO) || void 0 === DO ? void 0 : DO[OO.index];
+         if (!TO) throw new IO.c("decode", `image ${OO.index} of file ${2147483647&OO.word}`, {
+           cause: null
+         });
```

#### 8. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L50-L60` → after: `L338-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L338-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/352.js#L338-L482) · [Before (L50-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/352.js#L50-L60)

```diff
-       has(ww) {
-         return this.members.has(ww)
-       }
-       ids() {
-         return [...this.members.keys()]
-       }
-       getName(ww) {
-         var Pw, Uw;
-         return null !== (Pw = null === (Uw = this.members.get(ww)) || void 0 === Uw ? void 0 : Uw.name) && void 0 !== Pw ? Pw : void 0
-       }
-       getSettings(ww) {
+     }
+ 
+     function pO(OO) {
+       let {
+         kind: DO,
+         index: MO,
+         word: TO
+       } = OO;
+       return `${DO}:${MO}:${TO}`
+     }
+ 
+     function wO(OO, DO) {
+       if (null === OO) throw new IO.c("fetch", `no URL for image ${pO(DO)}`, {
+         cause: null
+       });
+       return OO
+ ... (129 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L62-L93` → after: `L484-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L484-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/352.js#L484-L639) · [Before (L62-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/352.js#L62-L93)

```diff
-         return null === (Pw = this.members.get(ww)) || void 0 === Pw ? void 0 : Pw.settings
-       }
-       getSetting(ww, Pw) {
-         var Uw;
-         return null === (Uw = this.members.get(ww)) || void 0 === Uw ? void 0 : Uw.settings[Pw]
-       }
-       clear() {
-         this.members.clear()
-       }
-     };
-     let Lw = {};
- 
-     function Kw(ww) {
-       return Lw[ww]
-     }
-     const tw = new Dw.e;
- ... (16 more removed lines; see GitHub link above)
+         const MO = await uO(),
+           TO = null === MO ? null : DO(MO),
+           SO = null !== (OO = null === TO || void 0 === TO ? void 0 : TO.slice(TO.lastIndexOf("/") + 1)) && void 0 !== OO ? OO : null;
+         return "Player_Atlas" === SO ? null : SO
+       }), MO)
+     }
+     async function aO(OO, DO, MO) {
+       if (null !== OO) {
+         const MO = await DO(),
+           TO = null === MO ? null : OO.textureUrl(MO);
+         if (null !== TO) return TO
+       }
+       return MO()
+     }
+     const QO = 0;
+ 
+ ... (140 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L96-L274` → after: `L871-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L871-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/352.js#L871-L904) · [Before (L96-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/352.js#L96-L274)

```diff
-           added: Dw,
-           removed: pw,
-           settingChanges: Lw
-         } = ow.apply(Pw),
-         Kw = new Set;
-       for (const Fw of Lw)
-         for (const ww in Fw.settings) Kw.add(ww);
-       const tw = Uw || Dw.length > 0 || pw.length > 0;
-       (tw || Kw.has("hideNameSeed")) && function() {
-         const ww = new Map;
-         for (const Pw of ow.ids()) {
-           const Uw = ow.getName(Pw),
-             Fw = ow.getSetting(Pw, "hideNameSeed");
-           void 0 !== Uw && void 0 !== Fw && null !== Fw && ww.set(Uw, Fw)
-         }
-         Fw.b.replaceAll(ww)
- ... (163 more removed lines; see GitHub link above)
+           width: QO,
+           height: gO
+         } = aO,
+         zO = XO++;
+       return TO && QO * gO * 4 >= ((0, SO.k)() ? IO : HO) && pO.set(zO, {
+         bytes: kO.slice(),
+         url: uO,
+         orientation: MO,
+         decoding: !1,
+         failures: 0
+       }), sO(zO, aO), {
+         id: zO,
+         width: QO,
+         height: gO
+       }
+     }
+ ... (18 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/353.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/353.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3)

#### 1. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/353.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/353.js#L4-L9)

```diff
-   44086: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       iconPackKib: () => ew,
-       loadIconPack: () => ow,
-       packedBlockTexture: () => Kw,
-       packedItemSprite: () => tw
+   44006: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => SO,
+       h: () => HO
```

#### 2. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L11-L15` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/353.js#L9) · [Before (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/353.js#L11-L15)

```diff
-     let Fw = null,
-       Dw = null,
-       uw = null;
-     const jw = new Map,
-       pw = new Set;
+     let TO = Number.NEGATIVE_INFINITY;
```

#### 3. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L18-L55` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/353.js#L12) · [Before (L18-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/353.js#L18-L55)

```diff
-       const ww = "static/media/iconpack.d2e34e1b24e7103e.bin";
-       return uw ??= (async () => {
-         const Pw = await fetch(`${Uw.p}${ww}`, {
-           priority: "low"
-         });
-         if (!Pw.ok) throw new Error(`HTTP ${Pw.status}`);
-         const uw = await Pw.blob(),
-           jw = new DataView(await uw.slice(0, 4).arrayBuffer()).getUint32(0, !0),
-           pw = JSON.parse(await uw.slice(4, 4 + jw).text());
-         let ow = 4 + jw;
-         const Lw = ww => {
-             const Pw = new Map;
-             for (const [Uw, Fw] of ww) Pw.set(Uw, {
-               start: ow,
-               end: ow + Fw
-             }), ow += Fw;
- ... (22 more removed lines; see GitHub link above)
+       TO = performance.now()
```

#### 4. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L59` → after: `L16-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L16-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/353.js#L16-L53) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/353.js#L59)

```diff
-       return Lw("blocks", ww, Pw)
+       return DO - TO <= OO
+     }
+   },
+   43978: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => TO
+     });
+     const TO = {
+       stop: () => TO,
+       fade: () => TO,
+       rate: () => TO,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => TO,
+       setPannerAttr: () => TO,
+       setPosition: () => TO,
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L63` → after: `L57-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L57-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/353.js#L57-L99) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/353.js#L63)

```diff
-       return Lw("items", ww, Pw)
+       if (IO) return !1;
+       switch (OO) {
+         case TO.L.MouseDown:
+         case TO.L.MouseUp:
+         case TO.L.TouchStart:
+         case TO.L.TouchEnd:
+         case TO.L.TouchCancel:
+         case TO.L.TouchButton:
+           return !0;
+         case TO.L.KeyDown:
+         case TO.L.KeyUp:
+           return 0 === (DO & SO.f.Repeat) && !(0, HO.h)(document.activeElement);
+         default:
+           return !1
+       }
+     }
+ ... (27 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L67` → after: `L103-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L103-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/353.js#L103-L123) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/353.js#L67)

```diff
-       return null === Fw ? 0 : Math.round(Fw.size / 1024)
+       var OO;
+       null === (OO = TO) || void 0 === OO || OO()
+     }
+   },
+   43985: (OO, DO, MO) => {
+     function TO(OO, DO) {
+       if (!Object.prototype.hasOwnProperty.call(OO, DO)) throw new TypeError("attempted to use private field on non-instance");
+       return OO
+     }
+     MO.d(DO, {
+       b: () => TO
+     })
+   },
+   43989: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => SO
+ ... (5 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/354.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/354.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248)

#### 1. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L4` → after: `L4-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L4-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/354.js#L4-L146) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/354.js#L4)

```diff
-   44105: (ww, Pw, Uw) => {
+   44133: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => gO,
+       g: () => kO,
+       j: () => QO
+     });
+     var TO = MO(2605),
+       SO = MO(1615),
+       HO = MO(43807),
+       IO = MO(43813),
+       uO = MO(43830);
+     const kO = new class {
+       constructor() {
+         this.members = new Map
+       }
+       apply(OO) {
+ ... (127 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L6` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/354.js#L148) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/354.js#L6)

```diff
-       default: () => Fw
+       packetTapSource: () => gO
```

#### 3. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L8-L63` → after: `L150-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L150-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/354.js#L150-L274) · [Before (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/354.js#L8-L63)

```diff
-     const Fw = {
-       welcome: Uw.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: Uw.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: Uw.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: Uw.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: Uw.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: Uw.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: Uw.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: Uw.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: Uw.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: Uw.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: Uw.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: Uw.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: Uw.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: Uw.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: Uw.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
- ... (40 more removed lines; see GitHub link above)
+     var TO = MO(2627),
+       SO = MO(43782),
+       HO = MO(7725),
+       IO = MO(44133),
+       uO = MO(41535),
+       kO = MO(13),
+       aO = (MO(1779), MO(42042), MO(7734));
+ 
+     function QO(OO) {
+       const DO = OO.host(),
+         MO = [],
+         TO = [NaN, NaN, NaN];
+       let HO = Number.MAX_SAFE_INTEGER,
+         IO = !1;
+       if (null !== DO && void 0 !== DO && DO.isCoreRunning)
+         if (DO.api.readPosition(DO.api.localId, TO)) {
+ ... (109 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/355.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/355.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de)

#### 1. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/355.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/355.js#L4)

```diff
-   44413: (ww, Pw, Uw) => {
+   44206: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L6-L9` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/355.js#L6-L9) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/355.js#L6-L9)

```diff
-       AchievementsMenuBody: () => qw,
-       AchievementsTabLabel: () => sw,
-       AchievementsTabShown: () => dw,
-       default: () => Aw
+       iconPackKib: () => gO,
+       loadIconPack: () => kO,
+       packedBlockTexture: () => QO,
+       packedItemSprite: () => LO
```

#### 3. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L11-L64` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/355.js#L11-L15) · [Before (L11-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/355.js#L11-L64)

```diff
-     Uw(41600);
-     var Fw = Uw(76),
-       Dw = Uw(459),
-       uw = Uw(1392),
-       jw = Uw(1527),
-       pw = Uw(1972),
-       ow = Uw(44422),
-       Lw = Uw(44468),
-       Kw = Uw(44475),
-       tw = Uw(44485),
-       ew = Uw(44550),
-       Qw = Uw(44502),
-       hw = Uw(44555),
-       Ew = Uw(41613),
-       Zw = Uw(44570),
-       gw = Uw(38285),
- ... (38 more removed lines; see GitHub link above)
+     let TO = null,
+       SO = null,
+       HO = null;
+     const IO = new Map,
+       uO = new Set;
```

#### 4. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L67-L91` → after: `L18-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L18-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/355.js#L18-L43) · [Before (L67-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/355.js#L67-L91)

```diff
-       const ww = (0, Lw.e)(),
-         Pw = !0 === ww.hidden;
-       (0, Fw.useEffect)((() => {
-         Pw && uw.b.openPage(Dw.p.SETTINGS)
-       }), [Pw]);
-       const Uw = (0, Lw.h)(),
-         jw = (0, Qw.f)(),
-         [ow] = (0, Fw.useState)(Zw.d);
-       (0, Fw.useEffect)((() => {
-         (0, pw.reportAnalyticsClick)({
-           id: "achievements.open_menu"
-         }), (0, Zw.b)()
-       }), []);
-       const Kw = (0, Ew.e)(Uw ? null : hw.f),
-         tw = (0, hw.i)("loaded" === Kw.status ? Kw.response : null, hw.b);
-       return Uw || null !== tw.snapshot ? (0, Ww.jsx)(qw, {
- ... (9 more removed lines; see GitHub link above)
+       const OO = "static/media/iconpack.d2e34e1b24e7103e.bin";
+       return HO ??= (async () => {
+         const DO = await fetch(`${MO.p}${OO}`, {
+           priority: "low"
+         });
+         if (!DO.ok) throw new Error(`HTTP ${DO.status}`);
+         const HO = await DO.blob(),
+           IO = new DataView(await HO.slice(0, 4).arrayBuffer()).getUint32(0, !0),
+           uO = JSON.parse(await HO.slice(4, 4 + IO).text());
+         let kO = 4 + IO;
+         const aO = OO => {
+             const DO = new Map;
+             for (const [MO, TO] of OO) DO.set(MO, {
+               start: kO,
+               end: kO + TO
+             }), kO += TO;
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L94-L113` → after: `L46-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L46-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/355.js#L46-L55) · [Before (L94-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/355.js#L94-L113)

```diff
-     function lw(ww) {
-       let {
-         failed: Pw
-       } = ww;
-       const {
-         t: Uw
-       } = (0, jw.F)();
-       return (0, Ww.jsx)(gw.b, {
-         className: "AchievementsMenu",
-         children: (0, Ww.jsx)("div", {
-           className: "AchievementsMenuInner",
-           children: (0, Ww.jsx)("div", {
-             className: "AchievementsMenuHeader",
-             children: Pw && (0, Ww.jsx)("span", {
-               className: "AchievementsMenuNotice",
-               children: Uw("achievements:loadFailed")
- ... (4 more removed lines; see GitHub link above)
+     function aO(OO, DO, MO) {
+       if (null === MO) return null;
+       const HO = `${OO}/${DO}`;
+       if (null === TO || null === SO) return uO.add(HO), MO;
+       const kO = IO.get(HO);
+       if (void 0 !== kO) return kO;
+       const aO = SO[OO].get(DO);
+       if (void 0 === aO || uO.has(HO)) return MO;
+       const QO = URL.createObjectURL(TO.slice(aO.start, aO.end, "image/png"));
+       return IO.set(HO, QO), QO
```

#### 6. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L116-L128` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/355.js#L58-L59) · [Before (L116-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/355.js#L116-L128)

```diff
-     function dw(ww) {
-       let {
-         children: Pw
-       } = ww;
-       const {
-         hidden: Uw
-       } = (0, Lw.e)();
-       return !0 === Uw ? null : (0, Ww.jsx)(Ww.Fragment, {
-         children: Pw
-       })
-     }
-     async function Hw(ww) {
-       if (!ow.achievementClientState.setShowcase(ww)) throw new Error("The showcase request wasn't sent")
+     function QO(OO, DO) {
+       return aO("blocks", OO, DO)
```

#### 7. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L131-L193` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/355.js#L62-L63) · [Before (L131-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/355.js#L131-L193)

```diff
-     function qw(ww) {
-       let {
-         snapshot: Pw,
-         canChange: Uw,
-         saveShowcase: Fw = (Uw ? Hw : null),
-         claims: Dw = (Uw ? aw : null),
-         friends: uw,
-         openOnKey: pw = null,
-         tabsInMenuBar: ow = !0
-       } = ww;
-       const {
-         t: Qw
-       } = (0, jw.F)(), hw = {
-         claims: Dw,
-         saveShowcase: Fw,
-         rarities: (0, Lw.c)(),
- ... (47 more removed lines; see GitHub link above)
+     function LO(OO, DO) {
+       return aO("items", OO, DO)
```

#### 8. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L197-L201` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/355.js#L67) · [Before (L197-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/355.js#L197-L201)

```diff
-       return Dw && performance.now() - Dw.atMs < Fw ? Dw.key : null
-     }
- 
-     function pw() {
-       Dw = null
+       return null === TO ? 0 : Math.round(TO.size / 1024)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/356.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/356.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9)

#### 1. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/356.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/356.js#L4-L6)

```diff
-   44475: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => wP
+   44318: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       default: () => TO
```

#### 2. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L8-L924` → after: `L8-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/356.js#L8-L63) · [Before (L8-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/356.js#L8-L924)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(97),
-       uw = Uw(1390),
-       jw = Uw.n(uw),
-       pw = Uw(4506),
-       ow = Uw(41611),
-       Lw = Uw(1527),
-       Kw = Uw(4564),
-       tw = Uw(38293),
-       ew = Uw(7036),
-       Qw = Uw(44478),
-       hw = Uw(44480),
-       Ew = Uw(1943),
-       Zw = Uw(1825),
-       gw = Uw(1853),
-       Ww = Uw(44485),
- ... (901 more removed lines; see GitHub link above)
+     const TO = {
+       welcome: MO.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: MO.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: MO.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: MO.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: MO.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: MO.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: MO.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: MO.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: MO.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: MO.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: MO.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: MO.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: MO.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: MO.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: MO.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+ ... (40 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/357.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/357.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b)

#### 1. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/357.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/357.js#L4)

```diff
-   44629: (ww, Pw, Uw) => {
+   44623: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/357.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/357.js#L6)

```diff
-       LobbyManageView: () => Yw
+       AchievementsMenuBody: () => RO,
+       AchievementsTabLabel: () => CO,
+       AchievementsTabShown: () => sO,
+       default: () => KO
```

#### 3. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L8-L19` → after: `L11-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L11-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/357.js#L11-L19) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/357.js#L8-L19)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(1972),
-       uw = Uw(42349),
-       jw = Uw(4341),
-       pw = Uw(4344),
-       ow = Uw(42186),
-       Lw = Uw(1390),
-       Kw = Uw.n(Lw),
-       tw = Uw(1527),
-       ew = Uw(38765),
-       Qw = Uw(1853),
-       hw = Uw(1951),
+     MO(41639);
+     var TO = MO(63),
+       SO = MO(383),
+       HO = MO(1357),
+       IO = MO(1489),
+       uO = MO(1960),
+       kO = MO(44265),
+       aO = MO(44258),
+       QO = MO(44630),
```

#### 4. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L22-L34` → after: `L23-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L23-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/357.js#L23-L117) · [Before (L22-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/357.js#L22-L34)

```diff
-       gw = Uw(44665),
-       Ww = Uw(44672),
-       nw = Uw(44674),
-       sw = Uw(38293),
-       aw = Uw(38285),
-       Aw = Uw(5480),
-       lw = Uw(1428);
- 
-     function dw(ww) {
-       let {
-         sectionRef: Pw,
-         held: Uw,
-         heading: Fw,
+       EO = MO(44673),
+       PO = MO(41666),
+       xO = MO(44691),
+       XO = MO(38727),
+       pO = MO(1386);
+     const wO = 9;
+ 
+     function CO(OO) {
+       var DO, MO;
+       let {
+         nameClassName: TO
+       } = OO;
+       const {
+         t: SO,
+         selectedLanguage: HO
+       } = (0, IO.E)(), {
+ ... (79 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L37-L100` → after: `L120-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L120-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/357.js#L120-L139) · [Before (L37-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/357.js#L37-L100)

```diff
-       return (0, lw.jsxs)("section", {
-         ref: Pw,
-         className: "ScrollSection",
-         "data-pad-initial-area": Uw || void 0,
-         children: [Fw && (0, lw.jsx)("div", {
-           className: "ScrollSectionHeading",
-           "data-pad-focusable": Uw || void 0,
-           "data-pad-unavailable": Uw || void 0,
-           children: (0, lw.jsx)(Aw.e, {
-             label: Fw
-           })
-         }), Dw]
-       })
-     }
-     var Hw = Uw(44478);
-     const qw = {
- ... (48 more removed lines; see GitHub link above)
+       const {
+         hidden: MO
+       } = (0, aO.f)();
+       return !0 === MO ? null : (0, pO.jsx)(pO.Fragment, {
+         children: DO
+       })
+     }
+     async function AO(OO) {
+       if (!kO.achievementClientState.setShowcase(OO)) throw new Error("The showcase request wasn't sent")
+     }
+ 
+     function RO(OO) {
+       let {
+         snapshot: DO,
+         canChange: MO,
+         saveShowcase: TO = (MO ? AO : null),
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L104-L155` → after: `L143-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L143-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/357.js#L143-L148) · [Before (L104-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/357.js#L104-L155)

```diff
-       } = (0, tw.F)(), Fw = qw[Pw];
-       return (0, lw.jsxs)(lw.Fragment, {
-         children: [(0, lw.jsx)(Qw.b, {
-           name: Fw.icon
-         }), " ", Uw(Fw.title)]
-       })
-     }
- 
-     function Bw(ww) {
-       var Pw;
-       const {
-         t: Uw
-       } = (0, tw.F)(), {
-         pages: uw,
-         landing: jw
-       } = ww, pw = (0, Fw.useRef)(null), ow = (0, Fw.useRef)(null), Lw = (0, Fw.useRef)(null), [Qw] = (0, Fw.useState)(null !== (Pw = null === jw || void 0 === jw ? void 0 : jw.page) && void 0 !== Pw ? Pw : null), hw = null !== Qw && uw.includes(Qw) ? [Qw, ...uw.filter((ww => ww  … [truncated]
- ... (36 more removed lines; see GitHub link above)
+       } = (0, IO.E)(), EO = {
+         claims: SO,
+         saveShowcase: TO,
+         rarities: (0, aO.d)(),
+         friends: HO
+       };
```

#### 7. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L158-L191` → after: `L152-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L152-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/357.js#L152-L174) · [Before (L158-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/357.js#L158-L191)

```diff
-           ref: pw,
-           className: "LobbyManage",
-           ...iw.scrollerProps,
-           children: [uw.length > 1 && (0, lw.jsx)(sw.e, {
-             tabs: uw.map((ww => ({
-               value: ww,
-               icon: qw[ww].icon,
-               label: Uw(qw[ww].title)
-             }))),
-             value: iw.lit,
-             ariaLabel: Uw("lobbyManageEntry:manageLobby"),
-             reselectable: !0,
-             onChange: kw,
-             rowRef: Lw
-           }), (0, lw.jsx)(ew.b, {}), (0, lw.jsx)("div", {
-             ref: ow,
- ... (18 more removed lines; see GitHub link above)
+           className: "AchievementsMenuInner",
+           children: [(0, pO.jsxs)("div", {
+             className: "AchievementsMenuHeader",
+             children: [(0, pO.jsx)(gO.d, {
+               level: DO.level,
+               wide: !0
+             }), SO && (0, pO.jsx)(LO.b, {
+               snapshot: DO,
+               claims: SO,
+               className: "AchievementsMenuClaimAll",
+               failedClassName: "AchievementsMenuNotice"
+             }), !DO.hasRecord && (0, pO.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: zO("achievements:noRecordYet")
+             }), !MO && 0 === DO.claimable.length && DO.unclaimed.length > 0 && (0, pO.jsx)("span", {
+               className: "AchievementsMenuNotice",
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L196-L200` → after: `L179-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L179-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/357.js#L179-L192) · [Before (L196-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/357.js#L196-L200)

```diff
- 
-     function zw(ww) {
-       return void 0 === (null === ww || void 0 === ww ? void 0 : ww.page) ? null : {
-         page: ww.page,
-         seq: ww.seq
+   },
+   44691: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => uO,
+       g: () => IO,
+       h: () => HO
+     });
+     const TO = 5e3;
+     let SO = null;
+ 
+     function HO(OO) {
+       SO = {
+         key: OO,
+         atMs: performance.now()
```

#### 9. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L204-L327` → after: `L196-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L196-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/357.js#L196-L201) · [Before (L204-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/357.js#L204-L327)

```diff
-     function Yw(ww) {
-       let {
-         leaderboard: Pw
-       } = ww;
-       const Uw = (0, ow.c)(),
-         Lw = (0, pw.f)((0, uw.b)()),
-         Kw = (0, jw.o)(),
-         [tw, ew] = (0, Fw.useState)((() => zw(Kw))),
-         [Qw, hw] = (0, Fw.useState)(null);
-       return (0, Fw.useEffect)((() => {
-         null === Kw && (0, Dw.reportAnalyticsClick)({
-           id: "lobby_manage.open",
-           value: "menu_tab"
-         })
-       }), []), (0, Fw.useEffect)((() => {
-         null !== Kw && (ew((ww => (null === ww || void 0 === ww ? void 0 : ww.seq) === Kw.seq ? ww : zw(Kw))), void 0 !== Kw.focusName && "players" === Kw.page ? hw({
- ... (108 more removed lines; see GitHub link above)
+     function IO() {
+       return SO && performance.now() - SO.atMs < TO ? SO.key : null
+     }
+ 
+     function uO() {
+       SO = null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/358.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/358.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786)

#### 1. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L4)

```diff
-   44485: (ww, Pw, Uw) => {
+   44630: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L6-L223` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L6) · [Before (L6-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L6-L223)

```diff
-       b: () => tw,
-       e: () => Kw,
-       i: () => Lw
-     });
-     var Fw = Uw(76),
-       Dw = Uw(1527),
-       uw = Uw(1943),
-       jw = Uw(44480),
-       pw = Uw(41606),
-       ow = Uw(1428);
- 
-     function Lw(ww) {
-       const [Pw, Uw] = (0, Fw.useState)(null), [Dw, uw] = (0, Fw.useState)(null);
-       return {
-         claiming: Pw === ww,
-         failed: Dw === ww,
- ... (202 more removed lines; see GitHub link above)
+       d: () => WD
```

#### 3. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L225` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L8-L10) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L225)

```diff
-     var Fw = Uw(1390),
+     var TO = MO(63),
+       SO = MO(80),
+       HO = MO(1348),
```

#### 4. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L227-L231` → after: `L12-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L12-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L12-L26) · [Before (L227-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L227-L231)

```diff
-       uw = Uw(76),
-       jw = Uw(769),
-       pw = Uw(1527),
-       ow = Uw(1853),
-       Lw = Uw(166);
+       uO = MO(4412),
+       kO = MO(41661),
+       aO = MO(1489),
+       QO = MO(4464),
+       LO = MO(38733),
+       gO = MO(7035),
+       zO = MO(44632),
+       EO = MO(44301),
+       PO = MO(1940),
+       xO = MO(1812),
+       XO = MO(1844),
+       pO = MO(44636),
+       wO = MO(44296),
+       CO = MO(654),
+       ZO = MO(115);
```

#### 5. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L237-L242` → after: `L32-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L32-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L32-L37) · [Before (L237-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L237-L242)

```diff
-     var ew = Uw(5488),
-       Qw = Uw(4957),
-       hw = Uw(1455),
-       Ew = Uw(2191),
-       Zw = Uw(44502),
-       gw = Uw(1428);
+     var sO = MO(5443),
+       AO = MO(4853),
+       RO = MO(1410),
+       jO = MO(2160),
+       eO = MO(44643),
+       yO = MO(1386);
```

#### 6. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L253` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L48) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L253)

```diff
-       } = (0, pw.F)(), {
+       } = (0, aO.E)(), {
```

#### 7. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L255` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L50) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L255)

```diff
-       } = (0, hw.b)(), [Ww, aw] = (0, uw.useState)(null), [Aw, lw] = (0, uw.useState)(null), dw = (0, uw.useRef)(!0);
+       } = (0, RO.d)(), [QO, LO] = (0, TO.useState)(null), [gO, zO] = (0, TO.useState)(null), EO = (0, TO.useRef)(!0);
```

#### 8. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L277-L278` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L72-L73) · [Before (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L277-L278)

```diff
-         Mw = qw && qw.length > 0 ? qw : null,
-         mw = null !== Mw && void 0 !== Mw ? Mw : Hw.named,
+         pO = xO && xO.length > 0 ? xO : null,
+         wO = null !== pO && void 0 !== pO ? pO : PO.named,
```

#### 9. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L301` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L96) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L301)

```diff
-               lw(ww), (0, Zw.e)(Qw, ww).then((Pw => {
+               zO(OO), (0, eO.b)(kO, OO).then((DO => {
```

#### 10. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L307` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L102) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L307)

```diff
-                 console.error("Failed to load an achievement's friends", ww), dw.current && Ew.d.showMessage({
+                 console.error("Failed to load an achievement's friends", OO), EO.current && jO.g.showMessage({
```

#### 11. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L341` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L136) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L341)

```diff
-         [Qw.e]: !0,
+         [AO.g]: !0,
```

#### 12. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L343` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L138) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L343)

```diff
-           const ww = (0, ew.e)(Pw.achName);
+           const OO = (0, sO.c)(DO.achName);
```

#### 13. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L345` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L140) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L345)

```diff
-             playerSocialPreview: null !== ww && void 0 !== ww ? ww : aw(Pw),
+             playerSocialPreview: null !== OO && void 0 !== OO ? OO : fO(DO),
```

#### 14. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L362` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L157) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L362)

```diff
-         nameColour: jw.d,
+         nameColour: CO.c,
```

#### 15. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L368-L379` → after: `L163-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L163-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L163-L169) · [Before (L368-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L368-L379)

```diff
-   },
-   44550: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => Kw
-     });
-     var Fw = Uw(1390),
-       Dw = Uw.n(Fw),
-       uw = Uw(41190),
-       jw = Uw(1527),
-       pw = Uw(1853),
-       ow = Uw(41606),
-       Lw = Uw(1428);
+     var NO = MO(38485),
+       lO = MO(44299),
+       dO = MO(44649),
+       qO = MO(44284),
+       hO = MO(44309),
+       rO = MO(41655),
+       cO = MO(1564);
```

#### 16. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L383-L385` → after: `L173-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L173-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L173-L179) · [Before (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L383-L385)

```diff
-         level: Pw,
-         totalXp: Uw,
-         wide: Fw = !1
+         badge: DO,
+         snapshot: MO,
+         context: SO,
+         shownKey: HO,
+         onShowTier: uO,
+         onClose: kO,
+         nowMs: QO
```

#### 17. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L390-L399` → after: `L184-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L184-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L184-L197) · [Before (L390-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L390-L399)

```diff
-       } = (0, jw.F)();
-       if (!uw.d) return null;
-       const ew = tw.code,
-         Qw = (0, ow.$)(Kw, ew, Pw);
-       let hw;
-       return Fw ? hw = Qw : void 0 !== Uw && (hw = Kw("achievements:xp", {
-         xp: Uw.toLocaleString(ew)
-       })), (0, Lw.jsxs)("div", {
-         className: Dw()("AchievementLevelChip", {
-           Wide: Fw
+       } = (0, aO.E)(), xO = (0, EO.A)(DO, HO), CO = (0, EO.v)(DO, xO), ZO = null === xO.unlockedAt, KO = (0, rO.m)(LO, xO), UO = ZO ? xO : DO.next, sO = null === UO || null === UO.countsIn || UO.hidden ? null : (0, rO.j)(LO, UO.countsIn, UO.scope, UO.countsInMaxPerMinute), AO = S … [truncated]
+         after: WO
+       } = (0, gO.e)(eO, "y", xO.key), fO = (0, TO.useRef)(!0);
+       return (0, TO.useEffect)((() => {
+         var OO;
+         null === HO || fO.current || (null === (OO = YO.current) || void 0 === OO || OO.focus());
+         fO.current = !1
+       }), [HO]), (0, yO.jsxs)(cO.b, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         ref: eO,
+         className: IO()("AchievementCabinetDetail", (0, wO.d)(xO.difficulty), {
+           MoreBelow: WO
```

#### 18. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L401-L406` → after: `L199-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L199-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L199-L249) · [Before (L401-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L401-L406)

```diff
-         title: Qw,
-         children: [(0, Lw.jsxs)("span", {
-           className: "AchievementLevelChipBadge",
-           style: {
-             color: (0, uw.g)(Pw.level)
-           },
+         children: [(0, yO.jsx)(PO.R, {
+           className: "AchievementCabinetDetailClose",
+           ariaLabel: LO("notifications:close"),
+           onClick: kO,
+           children: (0, yO.jsx)(XO.b, {
+             name: "xmark"
+           })
+         }), (0, yO.jsxs)("div", {
+           ref: YO,
+           className: "AchievementCabinetDetailHead",
+           tabIndex: -1,
+           children: [(0, yO.jsx)(NO.c, {
+             className: "AchievementCabinetDetailIcon",
+             scope: xO.scope,
+             id: xO.id,
+             locked: ZO,
+ ... (35 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L408-L410` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L251-L253) · [Before (L408-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L408-L410)

```diff
-             name: "trophy"
-           }), Kw("achievements:accountLevel", {
-             level: Pw.level.toLocaleString(ew)
+             name: "user-group"
+           }), LO("achievements:earnedWith", {
+             name: xO.companion
```

#### 20. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L412-L419` → after: `L255-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L255-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L255-L280) · [Before (L412-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L412-L419)

```diff
-         }), (Fw || void 0 !== hw) && (0, Lw.jsxs)("span", {
-           className: "AchievementLevelChipBody",
-           children: [Fw && (0, Lw.jsx)("span", {
-             className: "AchievementLevelChipBar",
-             children: (0, Lw.jsx)("span", {
-               className: "AchievementLevelChipFill",
-               style: {
-                 width: 100 * Pw.xpIntoLevel / Pw.xpForNextLevel + "%"
+         }), SO.friends && (0, yO.jsx)(iO, {
+           friends: SO.friends,
+           achievementKey: xO.key,
+           companion: xO.companion
+         }), (SO.claims || SO.saveShowcase) && (0, yO.jsxs)("div", {
+           className: IO()("AchievementCabinetDetailActions", {
+             Hidden: ZO
+           }),
+           children: [SO.claims && (0, yO.jsx)(pO.c, {
+             badge: DO,
+             claims: SO.claims,
+             className: "AchievementCabinetDetailAction",
+             failedClassName: "AchievementCabinetDetailActionFailed"
+           }), null !== DO.face.unlockedAt && SO.saveShowcase && (0, yO.jsx)(tO, {
+             badge: DO,
+             snapshot: MO,
+ ... (10 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L422-L425` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L283) · [Before (L422-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L422-L425)

```diff
-           }), void 0 !== hw && (0, Lw.jsx)("span", {
-             className: "AchievementLevelChipText",
-             children: hw
-           })]
+           }, OO.key)))
```

#### 22. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L429-L462` → after: `L287-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L287-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L287-L307) · [Before (L429-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L429-L462)

```diff
-   },
-   44561: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => ow
-     });
-     const Fw = 64;
-     var Dw = Uw(1998),
-       uw = Uw(1462),
-       jw = Uw(5321),
-       pw = Uw(41613);
-     async function ow(ww) {
-       const Pw = await uw.userContextManager.getCurrentUserContext(),
-         Uw = [];
-       try {
-         for (let uw = 0; uw < ww.length; uw += Fw) {
-           const pw = {
- ... (18 more removed lines; see GitHub link above)
+ 
+     function BO(OO) {
+       let {
+         view: DO
+       } = OO;
+       const {
+         t: MO,
+         selectedLanguage: TO
+       } = (0, aO.E)();
+       return null !== DO.unlockedAt ? (0, yO.jsx)("span", {
+         className: "AchievementCabinetDetailDate",
+         children: DO.undated ? MO("achievements:earned") : MO("achievements:unlockedOn", {
+           date: (0, rO.e)(TO.code, DO.unlockedAt)
+         })
+       }) : DO.hidden ? (0, yO.jsx)("span", {
+         className: "AchievementCabinetDetailSecret",
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L478-L479` → after: `L311-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L311-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L311-L359) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L478-L479)

```diff
-       pw = ww;
-       for (const Pw of ow) Pw()
+       let {
+         view: DO,
+         next: MO,
+         onPick: TO
+       } = OO;
+       const {
+         t: SO,
+         selectedLanguage: HO
+       } = (0, aO.E)(), uO = null === DO.unlockedAt, kO = uO ? (0, rO.W)(SO, HO.code, DO.xp) : DO.undated ? SO("achievements:earned") : (0, rO.e)(HO.code, DO.unlockedAt);
+       return (0, yO.jsxs)("button", {
+         type: "button",
+         className: IO()("AchievementCabinetTier", (0, wO.d)(DO.difficulty), {
+           Locked: uO,
+           Next: MO
+         }),
+         onClick: TO,
+ ... (33 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L482-L491` → after: `L362-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L362-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L362-L382) · [Before (L482-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L482-L491)

```diff
-     function Kw() {
-       const [ww, Pw] = (0, Fw.useState)(pw > 0);
-       return (0, Fw.useEffect)((() => {
-         const ww = () => {
-           Pw(pw > 0)
-         };
-         return ww(), ow.add(ww), () => {
-           ow.delete(ww)
-         }
-       }), []), ww
+     function FO(OO) {
+       let {
+         text: DO
+       } = OO;
+       return (0, yO.jsx)(xO.d, {
+         delayShow: 0,
+         tapToggles: !0,
+         edgeGap: 8,
+         tooltipInner: (0, yO.jsx)("div", {
+           className: "CircleInfoTooltip",
+           children: DO
+         }),
+         children: (0, yO.jsx)("button", {
+           type: "button",
+           className: "AchievementCabinetDetailCountsIn",
+           "aria-label": DO,
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L493-L505` → after: `L384-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L384-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L384-L418) · [Before (L493-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L493-L505)

```diff
-     async function tw(ww) {
-       Lw(pw + 1);
-       try {
-         const Pw = {
-             achKeys: [...ww]
-           },
-           Uw = await Dw.e.makeSocialApiRequest("/social/set-achievement-showcase", await uw.userContextManager.getCurrentUserContext(), Pw, {
-             retries: 0
-           });
-         return (0, jw.c)(), Uw.achShowcase
-       } finally {
-         Lw(pw - 1)
-       }
+ 
+     function tO(OO) {
+       let {
+         badge: DO,
+         snapshot: MO,
+         save: SO
+       } = OO;
+       const {
+         t: HO
+       } = (0, aO.E)(), [IO, uO] = (0, TO.useState)(!1), QO = (0, dO.f)(), [LO, gO] = (0, TO.useState)(null), zO = OO => (0, EO.b)(DO, OO), pO = MO.showcase.some(zO), wO = !pO && MO.showcase.length >= kO.d;
+       return (0, yO.jsxs)(yO.Fragment, {
+         children: [(0, yO.jsx)(xO.d, {
+           tooltipInner: HO("achievements:showcaseFull"),
+           hideTooltip: !wO,
+           children: (0, yO.jsxs)(PO.X, {
+             className: "AchievementCabinetDetailAction",
+ ... (19 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L507-L513` → after: `L420-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L420-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L420-L478) · [Before (L507-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L507-L513)

```diff
-   },
-   44542: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => jw,
-       g: () => uw
-     });
-     var Fw = Uw(4498);
+     var oO = MO(390);
+     const vO = (0, TO.memo)((function(OO) {
+       let {
+         badge: DO,
+         rarities: MO,
+         picked: TO,
+         onPick: SO,
+         dragProps: HO,
+         endsIn: uO = null,
+         caption: kO = null
+       } = OO;
+       const {
+         t: QO,
+         selectedLanguage: LO
+       } = (0, aO.E)(), {
+         face: gO
+ ... (43 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L516-L521` → after: `L481-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L481-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L481-L488) · [Before (L516-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L516-L521)

```diff
-       let Uw = 0;
-       for (const uw in ww.unlocks) {
-         var Dw;
-         (null === (Dw = (0, Fw.l)(uw)) || void 0 === Dw ? void 0 : Dw.scope) === Pw && Uw++
-       }
-       return Uw
+       let {
+         endsIn: MO = null,
+         ...TO
+       } = OO, {
+         endsIn: SO = null,
+         ...HO
+       } = DO;
+       return (0, oO.Ad)(TO, HO) && (0, oO.Ad)(MO, SO)
```

#### 28. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L526-L564` → after: `L507-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L507-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L507-L510) · [Before (L526-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L526-L564)

```diff
-         creatorSet: Pw
-       } = ww, Uw = [];
-       if (Pw) {
-         const {
-           scope: uw,
-           name: jw
-         } = Pw.game, pw = Pw.achievements.map((Pw => {
-           const Uw = (0, Fw.f)(uw, Pw.id),
-             Dw = Object.hasOwn(ww.unlocks, Uw) ? ww.unlocks[Uw] : null,
-             jw = Object.hasOwn(ww.counters, Uw) ? ww.counters[Uw] : 0;
-           return {
-             key: Uw,
-             scope: uw,
-             id: Pw.id,
-             title: Pw.title,
-             description: Pw.description,
- ... (23 more removed lines; see GitHub link above)
+         t: EO,
+         selectedLanguage: PO
+       } = (0, aO.E)(), xO = PO.code, pO = (0, bO.t)(DO, MO.scope), wO = null === HO || SO.mastered ? null : (0, lO.b)(HO, uO), CO = EO("achievements:toClaim", {
+         count: SO.toClaim.toLocaleString(xO)
```

#### 29. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L566` → after: `L512-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L512-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L512-L559) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L566)

```diff
-       return Uw
+       return (0, yO.jsxs)("section", {
+         ref: zO,
+         className: "AchievementCabinetShelf",
+         children: [(0, yO.jsxs)("div", {
+           className: "AchievementCabinetShelfLabel",
+           children: [SO.mastered && (0, yO.jsx)(XO.b, {
+             name: "crown"
+           }), (0, yO.jsx)("span", {
+             children: (0, rO.z)(EO, MO.scope)
+           }), pO > 0 && (0, yO.jsx)("span", {
+             className: "AchievementCabinetShelfSecrets",
+             children: 1 === pO ? EO("achievements:secretsEarnedOne") : EO("achievements:secretsEarnedMany", {
+               count: pO.toLocaleString(xO)
+             })
+           }), wO && (0, yO.jsx)("span", {
+             className: "AchievementCabinetShelfEndsIn",
+ ... (32 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L569-L576` → after: `L562-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L562-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L562-L610) · [Before (L569-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L569-L576)

```diff
-     function jw(ww, Pw) {
-       const Uw = (0, Fw.l)(Pw);
-       if (!Uw || !(0, Fw.j)(Uw.scope)) return null;
-       const [Dw] = uw(ww), jw = null !== Dw && void 0 !== Dw && Dw.current && Dw.scope === Uw.scope ? Dw.achievements.find((ww => ww.key === Pw)) : void 0;
-       return jw ? {
-         ...jw,
-         gameName: Dw.name
-       } : null
+     function nO(OO) {
+       let {
+         groups: DO,
+         rarities: MO,
+         picked: TO,
+         onPick: SO,
+         dragProps: HO
+       } = OO;
+       const {
+         t: IO,
+         selectedLanguage: uO
+       } = (0, aO.E)();
+       return (0, yO.jsxs)("section", {
+         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
+         children: [(0, yO.jsx)("div", {
+           className: "AchievementCabinetShelfLabel",
+ ... (33 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L578-L588` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L612-L613) · [Before (L578-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L578-L588)

```diff
-   },
-   44502: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => Kw,
-       f: () => ow
-     });
-     var Fw = Uw(76),
-       Dw = Uw(1998),
-       uw = Uw(1455);
-     const jw = 6e4;
-     let pw = null;
+     var OD = MO(44656),
+       DD = MO(38739);
```

#### 32. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L590` → after: `L615-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L615-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L615-L671) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L590)

```diff
-     function ow() {
+     function MD(OO) {
+       let {
+         tabs: DO,
+         onPick: MO
+       } = OO;
+       const SO = (0, TO.useRef)(null),
+         HO = DO.map((OO => OO.value)).join(),
+         {
+           before: uO,
+           after: kO
+         } = (0, gO.e)(SO, "x", HO),
+         aO = (OO, DO) => {
+           const MO = SO.current,
+             TO = OO * MO.clientWidth * .75,
+             HO = (0, gO.c)(MO, "x", MO.scrollLeft + TO),
+             IO = OO < 0 ? MO.firstElementChild : MO.lastElementChild;
+ ... (41 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L592-L618` → after: `L673-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L673-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L673-L686) · [Before (L592-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L592-L618)

```diff
-         userContext: ww,
-         isUserContextUpdating: Pw
-       } = (0, uw.b)(), [Uw, ow] = (0, Fw.useState)(null);
-       return (0, Fw.useEffect)((() => {
-         if (Pw) return;
-         let Uw = !0;
-         return ow(null),
-           function(ww, Pw) {
-             var Uw;
-             if ((null === (Uw = pw) || void 0 === Uw ? void 0 : Uw.userContext) === ww && Pw - pw.requestedAtMs < jw) return pw.response;
-             const Fw = Dw.e.makeSocialApiRequest("/social/get-friends-achievements", ww, {}),
-               uw = {
-                 userContext: ww,
-                 response: Fw,
-                 requestedAtMs: Pw
-               };
- ... (11 more removed lines; see GitHub link above)
+         t: TO
+       } = (0, aO.E)();
+       return (0, yO.jsx)("button", {
+         type: "button",
+         className: IO()("AchievementSetPickerArrow", DO < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
+         "aria-label": TO(DO < 0 ? "achievements:setsBack" : "achievements:setsMore"),
+         "data-pad-ignore": !0,
+         onClick: OO => {
+           MO(DO, OO.currentTarget)
+         },
+         children: (0, yO.jsx)(XO.b, {
+           name: DO < 0 ? "caret-left" : "caret-right"
+         })
+       })
```

#### 34. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L620` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L688) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L620)

```diff
-     let Lw = null;
+     var SD = MO(44665);
```

#### 35. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L622-L772` → after: `L690-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L690-L692) · [Before (L622-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L622-L772)

```diff
-     function Kw(ww, Pw) {
-       if (Lw) return Lw(Pw);
-       const Uw = {
-         achKey: Pw
-       };
-       return Dw.e.makeSocialApiRequest("/social/get-achievement-friends", ww, Uw).then((ww => ww.achFriends))
-     }
-   },
-   44555: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => Kw,
-       f: () => tw,
-       i: () => ew
-     });
-     var Fw = Uw(76),
-       Dw = Uw(38034),
- ... (135 more removed lines; see GitHub link above)
+     function HD(OO, DO, MO) {
+       const TO = [...OO];
+       return MO < TO.length ? [TO[DO], TO[MO]] = [TO[MO], TO[DO]] : TO.push(...TO.splice(DO, 1)), TO
```

#### 36. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L829` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L749) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L829)

```diff
-     var aw = Uw(12322);
+     var CD = MO(12777);
```

#### 37. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L835` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L755) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L835)

```diff
-       return "off" === (Dw = null === (Uw = document.elementFromPoint(ww, Pw)) || void 0 === Uw || null === (Fw = Uw.closest(`[${hw}]`)) || void 0 === Fw ? void 0 : Fw.getAttribute(hw)) || "row" === Dw ? Dw : null !== Dw && void 0 !== Dw && /^\d+$/.test(Dw) ? Number(Dw) : null
+       return "off" === (SO = null === (MO = document.elementFromPoint(OO, DO)) || void 0 === MO || null === (TO = MO.closest(`[${zD}]`)) || void 0 === TO ? void 0 : TO.getAttribute(zD)) || "row" === SO ? SO : null !== SO && void 0 !== SO && /^\d+$/.test(SO) ? Number(SO) : null
```

#### 38. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L915` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L835) · [Before (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L915)

```diff
-               return aw.h.play("badgePickedUp"), Aw = function(ww) {
+               return CD.f.play("badgePickedUp"), LO = function(OO) {
```

#### 39. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L917` → after: `L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L837) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L917)

```diff
-                 const Fw = null !== (Pw = ww.querySelector(".AchievementIcon")) && void 0 !== Pw ? Pw : ww,
+                 const TO = null !== (DO = OO.querySelector(".AchievementIcon")) && void 0 !== DO ? DO : OO,
```

#### 40. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L919` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L839) · [Before (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L919)

```diff
-                 Dw.className = "AchievementShowcaseTouchDragBadge", Dw.style.fontSize = getComputedStyle(ww).fontSize, Dw.append(Fw.cloneNode(!0)), (null !== (Uw = ww.closest(".AchievementCabinetView")) && void 0 !== Uw ? Uw : document.body).append(Dw);
+                 SO.className = "AchievementShowcaseTouchDragBadge", SO.style.fontSize = getComputedStyle(OO).fontSize, SO.append(TO.cloneNode(!0)), (null !== (MO = OO.closest(".AchievementCabinetView")) && void 0 !== MO ? MO : document.body).append(SO);
```

#### 41. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L924` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L844) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L924)

```diff
-                     Dw.style.transform = `translate(${ww-uw.left-uw.width/2}px, ${Pw-uw.top-uw.height/2}px)`
+                     SO.style.transform = `translate(${OO-HO.left-HO.width/2}px, ${DO-HO.top-HO.height/2}px)`
```

#### 42. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L1152` → after: `L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/358.js#L1072) · [Before (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/358.js#L1152)

```diff
-           ow(null !== Uw && null !== pw(ww, Pw, Uw) ? Uw : null)
+           uO(null !== MO && null !== ID(OO, DO, MO) ? MO : null)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/359.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/359.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa)

#### 1. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/359.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/359.js#L4-L8)

```diff
-   44570: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => pw,
-       d: () => jw,
-       h: () => uw
+   44698: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       BloxdInformation: () => zO
```

#### 2. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L10-L11` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/359.js#L8-L16) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/359.js#L10-L11)

```diff
-     const Fw = 5e3;
-     let Dw = null;
+     var TO = MO(1489),
+       SO = MO(63),
+       HO = MO(96),
+       IO = MO(1940),
+       uO = MO(761),
+       kO = MO(1844),
+       aO = MO(1386);
+     const QO = (0, SO.lazy)((() => Promise.all([MO.e(189), MO.e(725)]).then((() => MO(9969))))),
+       LO = (0, SO.lazy)((() => MO.e(192).then((() => MO(9991)))));
```

#### 3. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L13-L17` → after: `L18-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L18-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/359.js#L18-L80) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/359.js#L13-L17)

```diff
-     function uw(ww) {
-       Dw = {
-         key: ww,
-         atMs: performance.now()
-       }
+     function gO() {
+       return (0, aO.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, aO.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+         }), (0, aO.jsx)("p", {
+           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
+         }), (0, aO.jsx)("h3", {
+           children: "1. How to Report"
+         }), (0, aO.jsxs)("p", {
+           children: ["Please follow the instructions on", " ", (0, aO.jsx)("a", {
+             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "this form"
+ ... (47 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L114-L123` → after: `L86-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L86-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/359.js#L86-L141) · [Before (L114-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/359.js#L114-L123)

```diff
-       } = (0, pw.F)();
-       return (0, Ww.jsx)("div", {
-         className: "AchievementsMenu",
-         children: (0, Ww.jsx)("div", {
-           className: "AchievementsMenuInner",
-           children: (0, Ww.jsx)("div", {
-             className: "AchievementsMenuHeader",
-             children: Pw && (0, Ww.jsx)("span", {
-               className: "AchievementsMenuNotice",
-               children: Uw("achievements:loadFailed")
+       } = (0, TO.E)(), [DO, MO] = (0, SO.useState)("partnersAndCredits"), zO = {
+         partnersAndCredits: {
+           title: HO.featureFlags.usePartnerLinks ? OO("homePage:partnersAndCredits") : OO("homePage:credits"),
+           content: (0, aO.jsxs)(aO.Fragment, {
+             children: [(0, aO.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: HO.featureFlags.usePartnerLinks ? OO("homePage:partnersAndCredits") : OO("homePage:credits")
+             }), HO.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+           })
+         },
+         bloxdIngameRules: {
+           title: OO("homePage:bloxdIngameRules"),
+           content: (0, aO.jsxs)(aO.Fragment, {
+             children: [(0, aO.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: OO("homePage:bloxdIngameRules")
+ ... (40 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L190` → after: `L144-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L144-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/359.js#L144-L150) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/359.js#L190)

```diff
-         })
+         }), (0, aO.jsx)("div", {
+           className: "BloxdInformationContentWrapper",
+           children: zO[DO].content
+         }), (0, aO.jsxs)("div", {
+           className: "BloxdInformationText",
+           children: ["SiteUsed: ", uO.siteUsed, " | SubSiteUsed: ", uO.subsiteUsed]
+         })]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/360.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/360.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99)

#### 1. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/360.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/360.js#L4)

```diff
-   44577: (ww, Pw, Uw) => {
+   44707: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/360.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/360.js#L6)

```diff
-       BloxdInformation: () => Qw
+       blankPhotoCode: () => kO,
+       reportBlankPhoto: () => aO
```

#### 3. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L8-L16` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/360.js#L9-L13) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/360.js#L8-L16)

```diff
-     var Fw = Uw(1527),
-       Dw = Uw(76),
-       uw = Uw(127),
-       jw = Uw(1943),
-       pw = Uw(868),
-       ow = Uw(1853),
-       Lw = Uw(1428);
-     const Kw = (0, Dw.lazy)((() => Promise.all([Uw.e(179), Uw.e(728)]).then((() => Uw(9554))))),
-       tw = (0, Dw.lazy)((() => Uw.e(182).then((() => Uw(9567)))));
+     var TO = MO(2386),
+       SO = MO(1624),
+       HO = MO(96),
+       IO = MO(915),
+       uO = MO(6862);
```

#### 4. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L18-L80` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/360.js#L15-L16) · [Before (L18-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/360.js#L18-L80)

```diff
-     function ew() {
-       return (0, Lw.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, Lw.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, Lw.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, Lw.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, Lw.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, Lw.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
- ... (47 more removed lines; see GitHub link above)
+     function kO(OO, DO, MO, TO, SO) {
+       return `${OO}-${DO}-${null===MO?"noloss":MO>=TO?"loss_photo":`loss_${(0,uO.f)(TO-MO)}`}-${SO}`
```

#### 5. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L83-L151` → after: `L19-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/360.js#L19-L24) · [Before (L83-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/360.js#L83-L151)

```diff
-     function Qw() {
-       const {
-         t: ww
-       } = (0, Fw.F)(), [Pw, Uw] = (0, Dw.useState)("partnersAndCredits"), Qw = {
-         partnersAndCredits: {
-           title: uw.featureFlags.usePartnerLinks ? ww("homePage:partnersAndCredits") : ww("homePage:credits"),
-           content: (0, Lw.jsxs)(Lw.Fragment, {
-             children: [(0, Lw.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: uw.featureFlags.usePartnerLinks ? ww("homePage:partnersAndCredits") : ww("homePage:credits")
-             }), uw.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
-           })
-         },
-         bloxdIngameRules: {
-           title: ww("homePage:bloxdIngameRules"),
-           content: (0, Lw.jsxs)(Lw.Fragment, {
- ... (53 more removed lines; see GitHub link above)
+     function aO(OO, DO, MO, uO) {
+       var aO, QO;
+       const LO = (0, HO.getOperatingSystem)(),
+         gO = "ios" === LO ? `ios_${(0,IO.b)()}` : LO,
+         zO = kO(null !== (aO = null === (QO = (0, SO.fb)().gameRender()) || void 0 === QO ? void 0 : QO.renderer) && void 0 !== aO ? aO : "unknown", gO, uO, MO, DO);
+       (0, TO.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${OO} times on ${(0,HO.getBrowserName)()}, then ${DO}`), zO)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/361.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/361.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4)

#### 1. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/361.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/361.js#L4-L7)

```diff
-   44586: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       blankPhotoCode: () => ow,
-       reportBlankPhoto: () => Lw
+   44901: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => aO,
+       d: () => kO,
+       h: () => uO
```

#### 2. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L9-L13` → after: `L10-L3964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L10-L3964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/361.js#L10-L3964) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/361.js#L9-L13)

```diff
-     var Fw = Uw(2414),
-       Dw = Uw(1644),
-       uw = Uw(127),
-       jw = Uw(1002),
-       pw = Uw(6851);
+     var TO = MO(115);
+     const SO = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
+     let HO = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       IO = SO;
+     new Map, new Map, new Map;
+ 
+     function uO(OO) {
+       var DO;
+       return null !== (DO = (0, TO.e)(HO, OO)) && void 0 !== DO ? DO : null
+     }
+ 
+     function kO(OO) {
+       var DO;
+       return null !== (DO = (0, TO.e)(IO, OO)) && void 0 !== DO ? DO : null
+     }
+ 
+ ... (3939 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L16` → after: `L3967-L3971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R3967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L3967-L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/361.js#L3967-L3971) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/361.js#L16)

```diff
-       return `${ww}-${Pw}-${null===Uw?"noloss":Uw>=Fw?"loss_photo":`loss_${(0,pw.h)(Fw-Uw)}`}-${Dw}`
+       var kO;
+       let QO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : OO(DO[0], DO[1], DO[2]);
+       if (!(aO[QO - IO] & 1 << MO)) return null;
+       const [LO, gO, zO] = SO.y[uO][MO], EO = [DO[0] + LO, DO[1] + gO, DO[2] + zO], PO = OO(EO[0], EO[1], EO[2]), xO = null === (kO = TO.j[PO]) || void 0 === kO ? void 0 : kO.meta;
+       return (null === xO || void 0 === xO ? void 0 : xO.rootId) === HO && xO.rot === uO && aO[PO - IO] & 1 << (1 ^ MO) ? EO : null
```

#### 4. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L20-L24` → after: `L3975-L5031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R3975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L3975-L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/361.js#L3975-L5031) · [Before (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/361.js#L20-L24)

```diff
-       var Lw, Kw;
-       const tw = (0, uw.getOperatingSystem)(),
-         ew = "ios" === tw ? `ios_${(0,jw.c)()}` : tw,
-         Qw = ow(null !== (Lw = null === (Kw = (0, Dw.eb)().gameRender()) || void 0 === Kw ? void 0 : Kw.renderer) && void 0 !== Lw ? Lw : "unknown", ew, pw, Uw, Pw);
-       (0, Fw.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ww} times on ${(0,uw.getBrowserName)()}, then ${Pw}`), Qw)
+       const IO = OO(DO, MO, HO);
+       if (!kO(IO)) return null;
+       const {
+         rootId: uO,
+         rot: aO
+       } = TO.j[IO].meta, LO = (DO, MO) => {
+         let TO = DO,
+           SO = 1;
+         for (let HO = wO(OO, TO, MO, uO, aO); HO && SO < QO; HO = wO(OO, TO, MO, uO, aO)) TO = HO, SO++;
+         return {
+           end: TO,
+           cells: SO
+         }
+       }, xO = LO(LO([DO, MO, HO], gO).end, EO).end, XO = LO(xO, zO).cells, [pO, , CO] = SO.y[aO][zO];
+       let ZO = 1;
+       OO: for (; ZO < QO; ZO++)
+ ... (1041 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/362.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/362.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46)

#### 1. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L4)

```diff
-   44665: (ww, Pw, Uw) => {
+   45565: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L6)

```diff
-       b: () => Yw
+       e: () => LO,
+       i: () => TO,
+       l: () => aO,
+       m: () => SO,
+       n: () => IO,
+       q: () => uO,
+       t: () => kO
```

#### 3. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L8-L28` → after: `L14-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L14-L21) · [Before (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L8-L28)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(7080),
-       uw = Uw(1527),
-       jw = Uw(2683),
-       pw = Uw(2180),
-       ow = Uw(1972),
-       Lw = Uw(5480),
-       Kw = Uw(1943),
-       tw = Uw(1951),
-       ew = Uw(2581),
-       Qw = Uw(42064),
-       hw = Uw(42079),
-       Ew = Uw(42075),
-       Zw = Uw(42068),
-       gw = Uw(3074),
-       Ww = Uw(42186),
- ... (5 more removed lines; see GitHub link above)
+     const TO = 1.001,
+       SO = .501,
+       HO = .025,
+       IO = .75,
+       uO = .375,
+       kO = 1 - (1 - IO) / (1 - uO);
+     const aO = .08,
+       QO = 4;
```

#### 4. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L30-L32` → after: `L23-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L23-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L23-L37) · [Before (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L30-L32)

```diff
-     function dw(ww) {
-       const Pw = new Set;
-       for (const Uw of ww) Pw.add(Uw.toLowerCase());
+     function LO() {
+       const OO = SO,
+         DO = HO,
+         MO = OO - DO / 2,
+         TO = (2 * OO - 2 * DO) / (2 * QO - 1),
+         IO = [];
+       for (const SO of [-MO, MO])
+         for (const HO of [-MO, MO])
+           for (let MO = 0; MO < QO; MO++) {
+             const uO = -OO + DO + TO * (2 * MO + .5);
+             IO.push([TO, DO, DO, uO, SO, HO]), IO.push([DO, TO, DO, SO, uO, HO]), IO.push([DO, DO, TO, SO, HO, uO])
+           }
+       for (const SO of [-MO, MO])
+         for (const OO of [-MO, MO])
+           for (const TO of [-MO, MO]) IO.push([DO, DO, DO, SO, OO, TO]);
```

#### 5. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L35-L38` → after: `L40-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L40-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L40-L60) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L35-L38)

```diff
-     var Hw = Uw(44652),
-       qw = Uw(44659),
-       Mw = Uw(5565),
-       mw = Uw(1428);
+   },
+   45603: (OO, DO, MO) => {
+     MO.d(DO, {
+       D: () => UO,
+       E: () => ZO,
+       F: () => CO,
+       J: () => gO,
+       K: () => PO,
+       O: () => XO,
+       Q: () => SO,
+       c: () => QO,
+       e: () => kO,
+       h: () => wO,
+       l: () => aO,
+       o: () => uO,
+       q: () => IO,
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L41-L151` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L63) · [Before (L41-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L41-L151)

```diff
-       var Pw, Uw;
-       let {
-         state: Dw,
-         lobbyName: ow,
-         listed: Kw,
-         isListed: tw,
-         uH: ew,
-         EY: Qw,
-         statusOf: hw
-       } = ww;
-       const {
-         t: Ew,
-         selectedLanguage: gw
-       } = (0, uw.F)(), Ww = (0, pw.l)(), fw = (0, jw.i)("players"), Bw = null === fw.localId ? null : null !== (Pw = null === (Uw = fw.byId[fw.localId]) || void 0 === Uw ? void 0 : Uw.name) && void 0 !== Pw ? Pw : null, zw = (0, Fw.useMemo)((() => (0, Zw.k)(Ww.friends, ow, Dw.her … [truncated]
-         let {
-           refused: Pw,
- ... (95 more removed lines; see GitHub link above)
+       return Math.floor(OO).toLocaleString("en-US")
```

#### 7. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L155-L215` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L74-L75) · [Before (L155-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L155-L215)

```diff
-       let {
-         manage: Pw,
-         listing: Uw
-       } = ww;
-       const {
-         t: Fw
-       } = (0, uw.F)(), Dw = (ww, Uw) => ((0, ow.reportAnalyticsClick)({
-         id: "lobby_manage.set_listing",
-         value: ww
-       }), Pw.send({
-         type: "setListing",
-         field: ww,
-         value: Uw
-       }, `listing:${ww}`)), jw = ww => {
-         const Uw = Pw.statusOf(`listing:${ww}`);
-         return Uw && !Uw.ok && (0, mw.jsx)("div", {
- ... (45 more removed lines; see GitHub link above)
+       const DO = OO.split("|")[0];
+       return (0, TO.l)(DO) ? DO === TO.d ? "cryo" : "water" : null
```

#### 8. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L219-L260` → after: `L88-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L88-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L88-L105) · [Before (L219-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L219-L260)

```diff
-       let {
-         value: Pw,
-         ariaLabel: Uw,
-         onSave: Dw
-       } = ww;
-       const uw = (0, Fw.useRef)(null),
-         jw = (0, Fw.useRef)({
-           value: Pw,
-           onSave: Dw
-         });
-       jw.current = {
-         value: Pw,
-         onSave: Dw
-       };
-       const pw = (0, Fw.useRef)(null),
-         ow = (0, Fw.useRef)(!1),
- ... (26 more removed lines; see GitHub link above)
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const MO = DO ? function(OO, DO, MO) {
+         const TO = zO.findIndex((TO => {
+           let [SO, HO, IO] = TO;
+           return SO === OO && HO === DO && IO === MO
+         }));
+         return TO < 0 ? 0 : 1 << TO
+       }(DO[0], DO[1], DO[2]) : 0;
+       return "maker" === OO ? {
+         kind: OO,
+         faces: MO
+       } : "user" === OO ? {
+         kind: OO,
+         faces: EO & ~MO
+       } : {
+         kind: OO,
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L264-L278` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L109) · [Before (L264-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L264-L278)

```diff
-       let {
-         manage: Pw
-       } = ww;
-       const {
-         lobbyName: Uw,
-         shownLobbyName: Fw
-       } = (0, jw.i)("connectedGame");
-       return Pw.state.you.canSetVisibility && null !== Uw ? (0, mw.jsx)(iw, {
-         manage: Pw,
-         lobbyName: Uw,
-         worldCode: null !== Fw && void 0 !== Fw ? Fw : Uw
-       }, Uw) : (0, mw.jsx)(kw, {
-         manage: Pw,
-         lobbyName: null !== Uw && void 0 !== Uw ? Uw : ""
-       })
+       return "pipe" === OO || "tank" === OO || "maker" === OO
```

#### 10. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L281-L282` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L112-L113) · [Before (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L281-L282)

```diff
-     function Sw(ww) {
-       return ww.map((ww => ww.toLowerCase())).sort().join(",")
+     function XO(OO, DO, MO) {
+       return 0 !== (OO.faces & 1 << MO) && 0 !== (DO.faces & 1 << (1 ^ MO)) && (xO(OO.kind) || xO(DO.kind))
```

#### 11. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L285-L424` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L170-L171) · [Before (L285-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L285-L424)

```diff
-     function iw(ww) {
-       var Pw;
-       let {
-         manage: Uw,
-         lobbyName: jw,
-         worldCode: ew
-       } = ww;
-       const {
-         t: Ww
-       } = (0, uw.F)(), {
-         settings: nw,
-         loading: sw,
-         change: aw,
-         retry: Aw,
-         refresh: lw
-       } = (0, Qw.j)(jw), dw = (0, pw.l)(), {
- ... (124 more removed lines; see GitHub link above)
+     function CO(OO, DO) {
+       return 1e3 * (null !== DO && void 0 !== DO ? DO : 0) / OO.opMs
```

#### 12. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L428-L495` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L175-L177) · [Before (L428-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L428-L495)

```diff
-       var Pw;
-       let {
-         manage: Uw,
-         lobbyName: Fw
-       } = ww;
-       const {
-         t: Dw
-       } = (0, uw.F)(), {
-         state: jw
-       } = Uw, pw = (0, Ww.d)(), Kw = null !== (Pw = jw.whitelist) && void 0 !== Pw ? Pw : [];
-       return (0, mw.jsxs)("div", {
-         className: "LobbyManagePage",
-         children: [(0, mw.jsxs)(Mw.c, {
-           className: "LobbyManageBox",
-           children: [(0, mw.jsx)(Lw.e, {
-             label: Dw("worldSocial:whoCanJoin")
- ... (52 more removed lines; see GitHub link above)
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const MO = CO(wO["Coolant Mixer"], LO) * DO;
+       return OO <= 0 ? 0 : Math.ceil(OO / MO - 1e-9)
```

#### 13. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L498` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L182) · [Before (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L498)

```diff
-   44659: (ww, Pw, Uw) => {
+   45589: (OO, DO, MO) => {
```

#### 14. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L501-L502` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L185) · [Before (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L501-L502)

```diff
-       f: () => ew,
-       j: () => hw
+       h: () => hO
```

#### 15. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L504-L512` → after: `L187-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L187-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L187-L205) · [Before (L504-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L504-L512)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(1390),
-       uw = Uw.n(Dw),
-       jw = Uw(1527),
-       pw = Uw(2581),
-       ow = Uw(2289),
-       Lw = Uw(5480),
-       Kw = Uw(1853),
-       tw = Uw(1428);
+     var TO = MO(9579),
+       SO = MO(9611);
+     const HO = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1],
+       [0, 1, 0],
+       [0, -1, 0]
+     ];
+     var IO = MO(9626),
+       uO = MO(45436),
+       kO = MO(9620);
+     const aO = {
+       1: [0, -1],
+       2: [-1, 0],
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L515-L525` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L208-L209) · [Before (L515-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L515-L525)

```diff
-       let {
-         status: Pw
-       } = ww;
-       return (0, tw.jsx)("span", {
-         className: uw()("LobbyManageStatus", {
-           LobbyManageStatusRefused: !Pw.ok
-         }),
-         children: (0, tw.jsx)(pw.d, {
-           text: Pw.text
-         })
-       })
+       let [DO, MO] = OO;
+       return [-MO, DO]
```

#### 17. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L528-L565` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L212-L213) · [Before (L528-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L528-L565)

```diff
-     function Qw(ww) {
-       let {
-         names: Pw,
-         cap: Uw,
-         filterFrom: Dw,
-         moreLabel: uw,
-         reveal: pw = null,
-         renderRow: ew
-       } = ww;
-       const {
-         t: Qw
-       } = (0, jw.F)(), [hw, Ew] = (0, Fw.useState)(!1), [Zw, gw] = (0, Fw.useState)(""), Ww = hw || null !== pw && Pw.indexOf(pw) >= Uw, nw = (Ww || Pw.length <= Uw) && null !== Dw && Pw.length > Dw, sw = Zw.trim().toLowerCase();
-       let aw = Ww ? Pw : Pw.slice(0, Uw);
-       return nw && "" !== sw && (aw = aw.filter((ww => ww.toLowerCase().includes(sw)))), (0, tw.jsxs)(tw.Fragment, {
-         children: [nw && (0, tw.jsx)(ow.e, {
-           className: "LobbyManageFilter",
- ... (22 more removed lines; see GitHub link above)
+     function LO(OO, DO) {
+       return OO[0] === DO[0] && OO[1] === DO[1]
```

#### 18. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L569-L615` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L245-L246) · [Before (L569-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L569-L615)

```diff
-       let {
-         value: Pw,
-         placeholder: Uw,
-         ariaLabel: Dw,
-         maxLength: jw,
-         wide: pw = !1,
-         onSave: Lw
-       } = ww;
-       const Kw = (0, Fw.useRef)(null),
-         [ew, Qw] = (0, Fw.useState)(0),
-         hw = (0, Fw.useRef)(!0),
-         Ew = (0, Fw.useRef)(null),
-         Zw = (0, Fw.useRef)({
-           value: Pw,
-           onSave: Lw
-         });
- ... (31 more removed lines; see GitHub link above)
+       var DO, MO;
+       return null !== (DO = null === (MO = TO.j[OO]) || void 0 === MO ? void 0 : MO.meta.rootName) && void 0 !== DO ? DO : ""
```

#### 19. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L649-L853` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L250) · [Before (L649-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L649-L853)

```diff
-       var Pw, Uw, uw, jw;
-       let {
-         name: lw,
-         place: dw,
-         openedIn: Hw,
-         isYou: qw,
-         manage: Mw,
-         hiddenNames: mw,
-         zIndex: fw
-       } = ww;
-       const {
-         t: Bw,
-         selectedLanguage: zw
-       } = (0, Dw.F)(), [Yw, Sw] = (0, Fw.useState)(null), {
-         state: iw
-       } = Mw, kw = `player:${lw}`, xw = (0, Lw.g)(dw, null !== iw.gamemodes), Gw = Mw.statusOf(kw), vw = Mw.isPending(kw), Cw = (0, gw.d)(), yw = Date.now(), Rw = ww => {
- ... (189 more removed lines; see GitHub link above)
+       return KO(OO) === EO.f && (0, EO.P)(TO.j[OO].name)
```

#### 20. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L855-L858` → after: `L252-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L252-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L252-L259) · [Before (L855-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L855-L858)

```diff
-     var dw = Uw(5565);
-     const Hw = 5,
-       qw = 20,
-       Mw = 20;
+     var sO = MO(9617),
+       AO = MO(9639);
+     const RO = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1]
+     ];
```

#### 21. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L861-L983` → after: `L262-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L262-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L262-L267) · [Before (L861-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L861-L983)

```diff
-       var Pw, Uw, Kw, tw;
-       let {
-         manage: ew,
-         focusRequest: Qw,
-         onFocused: hw
-       } = ww;
-       const {
-         t: Ew
-       } = (0, Dw.F)(), Zw = (0, uw.i)("players"), gw = (0, uw.i)("hiddenPlayerNames"), Ww = (0, Fw.useRef)(null), {
-         state: aw
-       } = ew, Aw = null === Zw.localId ? null : null !== (Pw = null === (Uw = Zw.byId[Zw.localId]) || void 0 === Uw ? void 0 : Uw.name) && void 0 !== Pw ? Pw : null, [mw] = (0, Fw.useState)((() => (0, Lw.p)(aw, Aw))), fw = (0, Lw.j)(mw, aw, Aw), [Bw, zw] = (0, Fw.useState)(!1), Y … [truncated]
-       (0, Fw.useEffect)((() => {
-         var ww, Pw;
-         if (null === Qw) return;
-         const Uw = null === (ww = Ww.current) || void 0 === ww ? void 0 : ww.querySelector(`[data-lobby-manage-row="${CSS.escape(Qw.name)}"]`);
-         null === Uw || void 0 === Uw || Uw.scrollIntoView({
- ... (107 more removed lines; see GitHub link above)
+       var DO, MO;
+       const SO = null === (DO = TO.j[OO]) || void 0 === DO ? void 0 : DO.meta;
+       return (null === SO || void 0 === SO ? void 0 : SO.rootName) !== AO.n ? null : {
+         rot: null !== (MO = SO.rot) && void 0 !== MO ? MO : 1,
+         half: (0, AO.f)(SO.rootName, SO.metaStr)
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L985-L1007` → after: `L269-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L269-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L269-L278) · [Before (L985-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L985-L1007)

```diff
-   },
-   44672: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => Aw
-     });
-     var Fw = Uw(76),
-       Dw = Uw(1527),
-       uw = Uw(2683),
-       jw = Uw(1972),
-       pw = Uw(5480),
-       ow = Uw(42186),
-       Lw = Uw(9697),
-       Kw = Uw(1825),
-       tw = Uw(1943),
-       ew = Uw(5241),
-       Qw = Uw(2289),
- ... (7 more removed lines; see GitHub link above)
+ 
+     function eO(OO, DO, MO, TO) {
+       return jO(OO(DO, MO, TO))
+     }
+ 
+     function yO(OO, DO) {
+       return null !== DO ? (0, AO.e)(AO.n, OO, DO) : 1 === OO ? AO.n : `${AO.n}|meta|rot${OO}`
+     }
+ 
+     function iO(OO, DO, MO, TO, SO) {
```

#### 23. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L1009-L1015` → after: `L280-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L280-L281) · [Before (L1009-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L1009-L1015)

```diff
-         rule: Uw,
-         value: Fw,
-         status: uw,
-         pending: jw,
-         hiddenNames: pw,
-         Xow: ow,
-         onAction: Qw
+         rot: HO,
+         half: IO
```

#### 24. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L1017-L1115` → after: `L283-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L283-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L283-L288) · [Before (L1017-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L1017-L1115)

```diff
-       const {
-         t: hw
-       } = (0, Dw.F)(), nw = ww => ow(Uw, ww), aw = (ww, Pw) => {
-         Qw(Uw, ww, Pw)
-       }, Aw = (0, Ew.c)(hw, Uw.label, pw), lw = Uw.info ? (0, Ew.c)(hw, Uw.info, pw) : void 0, dw = Uw.placeholder ? (0, Ew.c)(hw, Uw.placeholder, pw) : void 0, Hw = (null !== (Pw = Uw.options) && void 0 !== Pw ? Pw : []).map((ww => ({
-         value: ww.value,
-         label: (0, Ew.c)(hw, ww.label, pw)
-       }))), qw = Math.max(0, ...Hw.map((ww => function(ww) {
-         let Pw = 0;
-         for (const Uw of ww) Pw += Ww.test(Uw) ? 2 : 1;
-         return Pw
-       }(ww.label)))), Mw = uw && (0, gw.jsx)("div", {
-         className: "LobbyManageRuleStatus",
-         children: (0, gw.jsx)(Zw.f, {
-           status: uw
-         })
- ... (83 more removed lines; see GitHub link above)
+       const [uO, kO] = (0, AO.j)(HO, IO), aO = eO(OO, DO + uO, MO, TO + kO);
+       return null !== aO && aO.rot === HO && aO.half === AO.q[IO]
+     }
+     var YO = MO(9698);
+     var WO = MO(45597),
+       fO = MO(6126);
```

#### 25. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L1118-L1122` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L291-L292) · [Before (L1118-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L1118-L1122)

```diff
-       let {
-         names: Pw,
-         pending: Uw,
-         onAction: uw
-       } = ww;
+       const DO = TO.j[OO];
+       if (void 0 === DO || 0 === OO) return null;
```

#### 26. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L1124-L1167` → after: `L294-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L294-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L294-L304) · [Before (L1124-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L1124-L1167)

```diff
-         t: jw
-       } = (0, Dw.F)(), pw = (0, Fw.useRef)(null), [ow, Lw] = (0, Fw.useState)(""), Kw = () => {
-         const ww = ow.trim();
-         "" !== ww && (uw(ww, "add"), pw.current && (pw.current.value = ""), Lw(""))
-       };
-       return (0, gw.jsxs)("div", {
-         className: "LobbyManageNames",
-         children: [Pw.map((ww => (0, gw.jsxs)("div", {
-           className: "LobbyManageName",
-           children: [(0, gw.jsx)("span", {
-             className: "LobbyManageNameText",
-             children: ww
-           }), (0, gw.jsx)(tw.k, {
-             className: "LobbyManageIconButton SmallTextLight",
-             ariaLabel: jw("lobbyManage:removeName", {
-               name: ww
- ... (28 more removed lines; see GitHub link above)
+         rootName: MO,
+         rot: SO,
+         open: HO,
+         metaStr: IO
+       } = DO.meta;
+       return "door" !== TO.j[MO].model || MO.startsWith("_") || null === SO || null === HO ? null : {
+         root: MO,
+         rot: SO,
+         open: HO,
+         hingeRight: (0, fO.j)(IO)
+       }
```

#### 27. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L1173-L1174` → after: `L309-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L309-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L309-L312) · [Before (L1173-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L1173-L1174)

```diff
-         manage: Pw,
-         rowsShown: Uw
+         root: DO,
+         rot: MO,
+         open: SO,
+         hingeRight: HO
```

#### 28. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L1176-L1204` → after: `L314-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L314-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L314-L356) · [Before (L1176-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L1176-L1204)

```diff
-       const {
-         t: Lw
-       } = (0, Dw.F)(), Kw = (0, uw.i)("hiddenPlayerNames"), {
-         rules: tw
-       } = Pw.state, ew = (0, ow.d)(), Qw = ww => {
-         const Pw = ew.get(ww.key);
-         return void 0 === Pw ? ww.value : Pw
-       }, hw = (0, aw.h)(tw, Qw), [Ew] = (0, Fw.useState)((() => (0, aw.e)(hw).map((ww => ww.key)))), Zw = Uw === 1 / 0 ? null : new Set(Ew.slice(0, Uw)), Ww = ww => null === Zw || Zw.has(ww.key), {
-         hold: sw
-       } = ew, Aw = (0, Fw.useCallback)(((ww, Uw) => {
-         (0, jw.reportAnalyticsClick)({
-           id: "lobby_manage.set_rule",
-           value: ww.key
-         });
-         const Fw = Pw.send({
-           type: "setRule",
- ... (13 more removed lines; see GitHub link above)
+       return HO ? (0, TO.k)((0, fO.q)(DO, MO, SO)) : 1 !== MO || SO ? (0, TO.k)(`${DO}|meta|rot${MO}|${SO?"open":"closed"}`) : (0, TO.k)(DO)
+     }
+     const dO = [new class {
+       constructor() {
+         this.reshapeOffsets = zO
+       }
+       handles(OO) {
+         var DO;
+         return "Stairs" === (null === (DO = TO.j[OO]) || void 0 === DO ? void 0 : DO.model)
+       }
+       affects(OO) {
+         return this.handles(OO)
+       }
+       shape(OO, DO, MO, SO, HO) {
+         const IO = this.stairsOf(HO),
+           uO = this.cornerAt(OO, DO, MO, SO, IO),
+ ... (27 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L1206-L1207` → after: `L358-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L358-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L358-L420) · [Before (L1206-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L1206-L1207)

```diff
-           ...void 0 === Fw ? {} : {
-             op: Fw
+           zO = this.stairsAt(OO, DO + uO[0], MO, TO + uO[1]);
+         if (null !== zO && zO.half === IO) {
+           const OO = aO[zO.rot];
+           if (gO(uO, OO) && !kO([-OO[0], -OO[1]])) return LO(OO, QO(uO)) ? "outerLeft" : "outerRight"
+         }
+         const EO = this.stairsAt(OO, DO - uO[0], MO, TO - uO[1]);
+         if (null !== EO && EO.half === IO) {
+           const OO = aO[EO.rot];
+           if (gO(uO, OO) && !kO(OO)) return LO(OO, QO(uO)) ? "innerLeft" : "innerRight"
+         }
+         return null
+       }
+     }, new class {
+       constructor() {
+         this.reshapeOffsets = HO, this.rootIds = new Set(SO.h.map((OO => (0, TO.k)(OO))))
+       }
+ ... (47 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L1209-L1251` → after: `L422-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L422-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L422-L537) · [Before (L1209-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L1209-L1251)

```diff
-         }, `rule:${ww.key}`, void 0 === Fw ? Lw("lobbyManage:setJustNow") : void 0)
-       }), [Pw, Lw]), dw = ww => {
-         const Uw = `rule:${ww.key}`;
-         return (0, gw.jsx)(nw, {
-           rule: ww,
-           value: Qw(ww),
-           status: Pw.statusOf(Uw),
-           pending: Pw.isPending(Uw),
-           hiddenNames: Kw,
-           Xow: Aw,
-           onAction: lw
-         }, ww.key)
-       };
-       return (0, gw.jsx)("div", {
-         className: "LobbyManagePage LobbyManageRules",
-         children: hw.map((ww => {
- ... (27 more removed lines; see GitHub link above)
+           return (0, TO.k)((0, EO.V)(HO, !1))
+         }(OO, DO, MO, SO, kO) : (0, TO.k)((0, EO.G)(uO, kO, function(OO, DO, MO, SO, HO) {
+           const [IO, uO] = EO.c[HO - 1], kO = (HO, IO) => function(OO, DO, MO) {
+             var SO;
+             const HO = null === (SO = TO.j[OO]) || void 0 === SO ? void 0 : SO.meta;
+             if (!HO) return !1;
+             const IO = HO.rootName,
+               uO = wO.has(IO) || UO(OO);
+             if (!uO && !CO.has(IO) && IO !== xO) return !1;
+             const [kO, aO] = EO.c[HO.rot - 1];
+             if (uO && kO === -DO && aO === -MO) return !0;
+             if (CO.has(IO)) return kO === DO && aO === MO;
+             const QO = TO.j[OO].name;
+             return (IO === xO ? (0, EO.R)(QO, kO, aO) : IO === XO ? [(0, EO.J)(QO, kO, aO)] : []).some((OO => {
+               let [TO, SO] = OO;
+               return TO === -DO && SO === -MO
+ ... (100 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L1254` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L540) · [Before (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L1254)

```diff
-   44652: (ww, Pw, Uw) => {
+   45597: (OO, DO, MO) => {
```

#### 32. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L1256-L1257` → after: `L542-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L542-L544) · [Before (L1256-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L1256-L1257)

```diff
-       c: () => uw,
-       f: () => jw
+       e: () => AO,
+       h: () => CO,
+       l: () => wO
```

#### 33. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L1259-L1260` → after: `L546-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L546-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L546-L554) · [Before (L1259-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L1259-L1260)

```diff
-     var Fw = Uw(472),
-       Dw = Uw(1527);
+     var TO = MO(9579),
+       SO = MO(9601),
+       HO = MO(9671),
+       IO = MO(45603),
+       uO = MO(9661);
+     const kO = (0, IO.K)("pipe"),
+       aO = (0, IO.K)("tank"),
+       QO = (0, IO.K)("port"),
+       LO = "Reactor Port";
```

#### 34. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L1263-L1267` → after: `L557-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L557-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L557-L561) · [Before (L1263-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L1263-L1267)

```diff
-       return Pw.map((Pw => {
-         if ("string" === typeof Pw) return Pw;
-         const Fw = "str" in Pw ? Pw.str : Pw;
-         return "string" === typeof Fw ? Fw : "entityName" in Fw ? Fw.entityName : "translationKey" in Fw ? ww(Fw.translationKey, (0, Dw.u)(Fw.params, Uw)) : ""
-       })).join("")
+       const TO = new Set([HO.g, HO.d, LO, ...DO, ...MO, ...OO ? [IO.l] : []]);
+       return {
+         makers: new Set(DO),
+         roots: TO
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L1270-L1273` → after: `L585-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L585-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L585-L595) · [Before (L1270-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L1270-L1273)

```diff
-     function jw(ww, Pw, Uw, uw, jw) {
-       return jw - uw < 6e4 ? ww(`${Uw}JustNow`) : ww(Uw, {
-         time: (0, Fw.fb)((0, Dw.r)(Pw, Uw), uw, jw)
-       })
+     function pO(OO) {
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
+       const MO = TO.j[OO],
+         SO = null === MO || void 0 === MO ? void 0 : MO.meta.rootName,
+         gO = zO[DO];
+       if (!SO || !gO.roots.has(SO)) return null;
+       if ((0, HO.l)(SO)) return (0, IO.J)(MO.name) === DO ? kO : null;
+       if (SO === IO.l) return aO;
+       if (SO === LO) return MO.name.endsWith("|Water") ? QO : null;
+       const [EO, PO] = uO.c[(MO.meta.rot || 1) - 1];
+       return (0, IO.K)(gO.makers.has(SO) ? "maker" : "user", [-EO, 0, -PO])
```

#### 36. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L1289-L1306` → after: `L598-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L598-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L598-L608) · [Before (L1289-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L1289-L1306)

```diff
-     function Dw(ww, Pw) {
-       return Fw.map((Uw => {
-         let {
-           group: Fw,
-           title: Dw
-         } = Uw;
-         const uw = ww.filter((ww => ww.group === Fw && void 0 === ww.parent)).map((Uw => {
-           const Fw = !0 === Pw(Uw) ? ww.filter((ww => ww.parent === Uw.key)) : [];
-           return {
-             rule: Uw,
-             children: Fw
-           }
-         }));
-         return {
-           group: Fw,
-           title: Dw,
- ... (2 more removed lines; see GitHub link above)
+     function wO(OO, DO, MO, SO) {
+       let HO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
+       const {
+         makers: uO
+       } = zO[HO];
+       return xO.some(((aO, QO) => {
+         var LO, gO;
+         let [zO, EO, PO] = aO;
+         const xO = OO(DO + zO, MO + EO, SO + PO),
+           wO = pO(xO, HO);
+         return null !== wO && uO.has(null !== (LO = null === (gO = TO.j[xO]) || void 0 === gO ? void 0 : gO.meta.rootName) && void 0 !== LO ? LO : "") && !(0, IO.O)(kO, wO, XO[QO])
```

#### 37. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L1311-L1321` → after: `L613-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L613-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L613-L645) · [Before (L1311-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L1311-L1321)

```diff
-       return ww.flatMap((ww => {
-         let {
-           items: Pw
-         } = ww;
-         return Pw.flatMap((ww => {
-           let {
-             rule: Pw,
-             children: Uw
-           } = ww;
-           return [Pw, ...Uw]
-         }))
+       const DO = TO.j[OO];
+       return DO ? (0, IO.J)(DO.name) : null
+     }
+     let ZO = null;
+ 
+     function KO(OO) {
+       if (!ZO) {
+         ZO = new Map;
+         for (const OO of ["water", "cryo"])
+           for (let DO = 0; DO < 64; DO++)
+             for (const MO of [!1, !0]) ZO.set((0, HO.m)(OO, DO, MO), {
+               bL: OO,
+               mask: DO,
+               full: MO
+             })
+       }
+ ... (17 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L1325` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L690) · [Before (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L1325)

```diff
-   44636: (ww, Pw, Uw) => {
+   45376: (OO, DO, MO) => {
```

#### 39. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L1329-L1330` → after: `L695-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L695-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L695-L714) · [Before (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L1329-L1330)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(6345);
+     const TO = ["Chest", "Loot Chest", "Moonstone Chest"],
+       SO = [{
+         name: "Workbench",
+         exactMatch: !0
+       }, {
+         name: "Furnace",
+         exactMatch: !0
+       }, {
+         name: "Artisan Bench",
+         exactMatch: !0
+       }, {
+         name: "Potion Table",
+         exactMatch: !0
+       }, {
+         name: "Salvaging Table",
+         exactMatch: !0
+ ... (4 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L1332-L1342` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/362.js#L716-L717) · [Before (L1332-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/362.js#L1332-L1342)

```diff
-     function uw(ww, Pw) {
-       const [Uw, uw] = (0, Fw.useState)(ww), jw = Uw >= Pw;
-       return jw && Uw !== 1 / 0 && uw(1 / 0), (0, Fw.useLayoutEffect)((() => {
-         if (jw) return;
-         let ww = !0;
-         return (0, Dw.c)().then((() => {
-           ww && uw((ww => ww + 1))
-         })), () => {
-           ww = !1
-         }
-       }), [Uw, jw]), jw ? 1 / 0 : Uw
+     function HO(OO) {
+       return SO.find((DO => DO.exactMatch ? OO === DO.name : OO.includes(DO.name)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/363.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/363.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a)

#### 1. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/363.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/363.js#L4)

```diff
-   45500: (ww, Pw, Uw) => {
+   45415: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L9-L52` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/363.js#L8) · [Before (L9-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/363.js#L9-L52)

```diff
-       k: () => Dw,
-       m: () => jw,
-       n: () => pw,
-       p: () => ow
-     });
-     const Fw = 1.001,
-       Dw = .501,
-       uw = .025,
-       jw = .75,
-       pw = .375,
-       ow = 1 - (1 - jw) / (1 - pw);
-     const Lw = .08,
-       Kw = 4;
- 
-     function tw() {
-       const ww = Dw,
- ... (28 more removed lines; see GitHub link above)
+       j: () => LO,
```

#### 3. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L55-L58` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/363.js#L11-L12) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/363.js#L55-L58)

```diff
-       p: () => uw,
-       s: () => Qw,
-       v: () => Aw,
-       y: () => lw
+       r: () => kO,
+       v: () => gO
```

#### 4. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L60` → after: `L14-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L14-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/363.js#L14-L47) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/363.js#L60)

```diff
-     var Fw = Uw(12897);
+     var TO = MO(9680),
+       SO = MO(9579);
+     const HO = TO.n.map((OO => {
+         const DO = (0, TO.l)(OO.source, OO.reach).map((OO => SO.j[OO].id)),
+           MO = "water" === OO.family;
+         return Object.freeze({
+           name: OO.kind,
+           family: OO.family,
+           reach: OO.reach,
+           stepTicks: MO ? 5 : 10,
+           slopeDistance: MO ? 4 : 2,
+           sourceId: SO.j[OO.source].id,
+           fallingId: SO.j[(0, TO.i)(OO.source)].id,
+           flowingIds: Object.freeze(DO),
+           makesSources: "placedWater" === OO.kind,
+           stillId: SO.j[OO.still].id
+ ... (18 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L63-L105` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/363.js#L50) · [Before (L63-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/363.js#L63-L105)

```diff
-       return Math.floor(ww).toLocaleString("en-US")
-     }
-     const uw = 2e3,
-       jw = .005,
-       pw = .001,
-       ow = 2,
-       Lw = "Fluid Tank",
-       Kw = "Coolant Mixer",
-       tw = 144;
- 
-     function ew(ww) {
-       const Pw = ww.split("|")[0];
-       return (0, Fw.j)(Pw) ? Pw === Fw.b ? "cryo" : "water" : null
-     }
-     const Qw = [
-         [1, 0, 0],
- ... (27 more removed lines; see GitHub link above)
+       return HO.find((DO => DO.name === OO))
```

#### 6. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L109` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/363.js#L54) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/363.js#L109)

```diff
-       return "pipe" === ww || "tank" === ww || "maker" === ww
+       return null === OO ? void 0 : IO.get(OO)
```

#### 7. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L112-L171` → after: `L61-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/363.js#L61-L63) · [Before (L112-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/363.js#L112-L171)

```diff
-     function gw(ww, Pw, Uw) {
-       return 0 !== (ww.faces & 1 << Uw) && 0 !== (Pw.faces & 1 << (1 ^ Uw)) && (Zw(ww.kind) || Zw(Pw.kind))
-     }
-     const Ww = (ww, Pw, Uw, Fw) => ({
-         input: ww,
-         inputAmount: Fw,
-         output: Pw,
-         outputAmount: Uw
-       }),
-       nw = {
-         Condenser: {
-           kind: "Condenser",
-           opMs: 2e3,
-           inputSlot: null,
-           fuelSlot: null,
-           outputSlots: [],
- ... (44 more removed lines; see GitHub link above)
+     function LO(OO) {
+       var DO, MO;
+       return null !== (DO = null === (MO = kO(OO)) || void 0 === MO ? void 0 : MO.kind.family) && void 0 !== DO ? DO : gO(OO)
```

#### 8. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L175-L177` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/363.js#L67-L68) · [Before (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/363.js#L175-L177)

```diff
-       let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       const Uw = sw(nw["Coolant Mixer"], tw) * Pw;
-       return ww <= 0 ? 0 : Math.ceil(ww / Uw - 1e-9)
+       var DO;
+       return null === OO ? null : null !== (DO = QO.get(OO)) && void 0 !== DO ? DO : null
```

#### 9. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L179-L205` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/363.js#L70) · [Before (L179-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/363.js#L179-L205)

```diff
-     const Aw = "baf2Water",
-       lw = "baf2WaterRequest"
-   },
-   45518: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => Gw,
-       h: () => vw
-     });
-     var Fw = Uw(12813),
-       Dw = Uw(12847);
-     const uw = [
-       [1, 0, 0],
-       [-1, 0, 0],
-       [0, 0, 1],
-       [0, 0, -1],
-       [0, 1, 0],
- ... (11 more removed lines; see GitHub link above)
+     SO.j.Obsidian.id, SO.j["Messy Stone"].id;
```

#### 10. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L208-L209` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/363.js#L73) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/363.js#L208-L209)

```diff
-       let [Pw, Uw] = ww;
-       return [-Uw, Pw]
+       return HO.filter((DO => DO.family === OO)).flatMap((OO => [OO.stillId, OO.sourceId, OO.fallingId, ...OO.flowingIds]))
```

#### 11. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L213` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/363.js#L78) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/363.js#L213)

```diff
-       return ww[0] === Pw[0] && ww[1] === Pw[1]
+       return DO && "water" === OO ? EO : 0
```

#### 12. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L216-L266` → after: `L84-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L84-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/363.js#L84-L94) · [Before (L216-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/363.js#L216-L266)

```diff
-     function ew(ww, Pw) {
-       return ww[0] * Pw[0] + ww[1] * Pw[1] === 0
-     }
-     const Qw = [
-       [1, 0, 0],
-       [-1, 0, 0],
-       [0, 0, 1],
-       [0, 0, -1]
-     ];
-     var hw = Uw(12887);
- 
-     function Ew(ww, Pw, Uw, Fw, Dw) {
-       return Pw < hw.v || Pw >= hw.v + hw.w || Math.floor(ww / hw.D) === Math.floor(Fw / hw.D) && Math.floor(Uw / hw.D) === Math.floor(Dw / hw.D)
-     }
-     const Zw = "Splitter",
-       gw = "Sorting Gate",
- ... (35 more removed lines; see GitHub link above)
+     function wO() {
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : CO() + 1,
+         DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TO.e,
+         MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TO.b;
+       const SO = new Uint8Array(OO);
+       for (const TO of HO) {
+         const HO = ("water" === TO.family ? 1 : 2) << 4,
+           kO = DO && "water" === TO.family ? pO : 0,
+           aO = HO | kO | PO(TO.family, DO);
+         for (const DO of [TO.stillId, TO.sourceId]) DO < OO && (SO[DO] = aO);
+         for (const DO of [TO.fallingId, ...TO.flowingIds]) DO < OO && (SO[DO] = MO ? HO | kO | xO | ("flowing" !== (uO = IO.get(DO)).state ? 0 : 2 + Math.round(12 * uO.distance / uO.kind.reach)) : aO)
```

#### 13. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L268-L528` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/363.js#L96) · [Before (L268-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/363.js#L268-L528)

```diff
-     }
- 
-     function mw(ww, Pw, Uw, Fw) {
-       return Mw(ww(Pw, Uw, Fw))
-     }
- 
-     function fw(ww, Pw) {
-       return null !== Pw ? (0, Hw.b)(Hw.j, ww, Pw) : 1 === ww ? Hw.j : `${Hw.j}|meta|rot${ww}`
-     }
- 
-     function Bw(ww, Pw, Uw, Fw, Dw) {
-       let {
-         rot: uw,
-         half: jw
-       } = Dw;
-       const [pw, ow] = (0, Hw.g)(uw, jw), Lw = mw(ww, Pw + pw, Uw, Fw + ow);
- ... (245 more removed lines; see GitHub link above)
+       var uO;
```

#### 14. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L532-L717` → after: `L100-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/363.js#L100-L103) · [Before (L532-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/363.js#L532-L717)

```diff
-     function vw(ww) {
-       for (const Fw of xw) {
-         var Pw, Uw;
-         if (Fw.handles(ww)) return null !== (Pw = null === (Uw = Fw.placedBy) || void 0 === Uw ? void 0 : Uw.call(Fw, ww)) && void 0 !== Pw ? Pw : null
-       }
-       return null
-     }
-   },
-   45526: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => Hw,
-       f: () => sw,
-       i: () => nw
-     });
-     var Fw = Uw(12813),
-       Dw = Uw(12837),
- ... (170 more removed lines; see GitHub link above)
+     function CO() {
+       let OO = 0;
+       for (const DO of HO) OO = Math.max(OO, DO.stillId, DO.sourceId, DO.fallingId, ...DO.flowingIds);
+       return OO
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/364.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/364.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e)

#### 1. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/364.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/364.js#L4)

```diff
-   45347: (ww, Pw, Uw) => {
+   45678: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L6-L12` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/364.js#L6-L7) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/364.js#L6-L12)

```diff
-       e: () => gw,
-       i: () => Qw,
-       l: () => tw,
-       o: () => pw,
-       r: () => nw,
-       t: () => ow,
-       v: () => ew
+       c: () => ZO,
+       g: () => wO
```

#### 3. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L14-L47` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/364.js#L9-L19) · [Before (L14-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/364.js#L14-L47)

```diff
-     var Fw = Uw(12903),
-       Dw = Uw(12813);
-     const uw = Fw.n.map((ww => {
-         const Pw = (0, Fw.g)(ww.source, ww.reach).map((ww => Dw.h[ww].id)),
-           Uw = "water" === ww.family;
-         return Object.freeze({
-           name: ww.kind,
-           family: ww.family,
-           reach: ww.reach,
-           stepTicks: Uw ? 5 : 10,
-           slopeDistance: Uw ? 4 : 2,
-           sourceId: Dw.h[ww.source].id,
-           fallingId: Dw.h[(0, Fw.f)(ww.source)].id,
-           flowingIds: Object.freeze(Pw),
-           makesSources: "placedWater" === ww.kind,
-           stillId: Dw.h[ww.still].id
- ... (18 more removed lines; see GitHub link above)
+     var TO = MO(43223),
+       SO = MO(43227),
+       HO = MO(43027),
+       IO = MO(43183),
+       uO = MO(43220),
+       kO = MO(43214),
+       aO = MO(43074),
+       QO = MO(43085),
+       LO = MO(43331),
+       gO = MO(43434),
+       zO = MO(43280);
```

#### 4. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L49-L50` → after: `L21-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L21-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/364.js#L21-L45) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/364.js#L49-L50)

```diff
-     function pw(ww) {
-       return uw.find((Pw => Pw.name === ww))
+     function EO(OO, DO) {
+       let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const TO = DO.width,
+         SO = DO.height;
+       if (OO instanceof Float32Array) {
+         let DO = OO.byteLength / OO.BYTES_PER_ELEMENT;
+         const MO = new Uint8Array(DO);
+         for (; --DO >= 0;) {
+           let TO = OO[DO];
+           TO < 0 ? TO = 0 : TO > 1 && (TO = 1), MO[DO] = 255 * TO
+         }
+         OO = MO
+       }
+       const HO = document.createElement("canvas");
+       HO.width = TO, HO.height = SO;
+       const IO = HO.getContext("2d");
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L54` → after: `L49-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L49-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/364.js#L49-L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/364.js#L54)

```diff
-       return null === ww ? void 0 : jw.get(ww)
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const TO = OO.getInternalTexture();
+       if (!TO) return null;
+       const SO = OO._readPixelsSync(DO, MO);
+       return SO ? EO(SO, OO.getSize(), TO.invertY) : null
```

#### 6. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L56-L63` → after: `L56-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L56-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/364.js#L56-L62) · [Before (L56-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/364.js#L56-L63)

```diff
-     const Lw = new Uint8Array(65536);
-     for (const [aw, Aw] of jw) Lw[aw] = "source" === Aw.state ? 1 : 2;
-     const Kw = new Map;
-     for (const aw of uw) Kw.set(aw.stillId, aw.family);
- 
-     function tw(ww) {
-       var Pw, Uw;
-       return null !== (Pw = null === (Uw = ow(ww)) || void 0 === Uw ? void 0 : Uw.kind.family) && void 0 !== Pw ? Pw : ew(ww)
+     async function xO(OO) {
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const TO = OO.getInternalTexture();
+       if (!TO) return null;
+       const SO = await OO.readPixels(DO, MO);
+       return SO ? EO(SO, OO.getSize(), TO.invertY) : null
```

#### 7. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L65-L82` → after: `L64-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L64-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/364.js#L64-L536) · [Before (L65-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/364.js#L65-L82)

```diff
- 
-     function ew(ww) {
-       var Pw;
-       return null === ww ? null : null !== (Pw = Kw.get(ww)) && void 0 !== Pw ? Pw : null
-     }
-     Dw.h.Obsidian.id, Dw.h["Messy Stone"].id;
- 
-     function Qw(ww) {
-       return uw.filter((Pw => Pw.family === ww)).flatMap((ww => [ww.stillId, ww.sourceId, ww.fallingId, ...ww.flowingIds]))
-     }
-     const hw = 2;
- 
-     function Ew(ww, Pw) {
-       return Pw && "water" === ww ? hw : 0
-     }
-     const Zw = 64,
- ... (2 more removed lines; see GitHub link above)
+     var XO = MO(43667),
+       pO = MO(43247);
+     let wO = (() => {
+         var OO;
+         let DO, MO, EO, wO, CO, ZO, KO, UO, sO, AO, RO, jO, eO, yO = uO.e,
+           iO = [],
+           YO = [],
+           WO = [],
+           fO = [],
+           NO = [],
+           lO = [],
+           dO = [],
+           qO = [],
+           hO = [],
+           rO = [],
+           cO = [],
+ ... (457 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L85-L103` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/364.js#L539) · [Before (L85-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/364.js#L85-L103)

```diff
-       let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sw() + 1,
-         Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fw.d,
-         Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fw.c;
-       const Dw = new Uint8Array(ww);
-       for (const Fw of uw) {
-         const uw = ("water" === Fw.family ? 1 : 2) << 4,
-           ow = Pw && "water" === Fw.family ? Ww : 0,
-           Lw = uw | ow | Ew(Fw.family, Pw);
-         for (const Pw of [Fw.stillId, Fw.sourceId]) Pw < ww && (Dw[Pw] = Lw);
-         for (const Pw of [Fw.fallingId, ...Fw.flowingIds]) Pw < ww && (Dw[Pw] = Uw ? uw | ow | Zw | ("flowing" !== (pw = jw.get(Pw)).state ? 0 : 2 + Math.round(12 * pw.distance / pw.kind.reach)) : Lw)
-       }
-       var pw;
-       return Dw
-     }
- 
-     function sw() {
- ... (3 more removed lines; see GitHub link above)
+       CO || (CO = !0, (0, kO.d)("BABYLON.Texture", wO), pO.d._TextureParser = wO.Parse)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/365.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/365.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999)

#### 1. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4-L7` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/365.js#L4-L11) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/365.js#L4-L7)

```diff
-   45610: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => aw,
-       f: () => nw
+   46388: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       RESET_AFTER_PICK_MS: () => ZO,
+       chromiumMajorOf: () => XO,
+       pageGpuClass: () => pO,
+       resetStaleWebGpuOff: () => CO,
+       scheduleWebGpuOffReset: () => UO,
+       webGpuOffResetSkip: () => xO
```

#### 2. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L9-L19` → after: `L13-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/365.js#L13-L54) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/365.js#L9-L19)

```diff
-     var Fw = Uw(43112),
-       Dw = Uw(43117),
-       uw = Uw(42913),
-       jw = Uw(43082),
-       pw = Uw(43104),
-       ow = Uw(43099),
-       Lw = Uw(42965),
-       Kw = Uw(42973),
-       tw = Uw(43218),
-       ew = Uw(43311),
-       Qw = Uw(43169);
+     var TO = MO(383),
+       SO = MO(2218),
+       HO = MO(897),
+       IO = MO(96),
+       uO = MO(761),
+       kO = MO(732),
+       aO = MO(741),
+       QO = MO(27),
+       LO = MO(720),
+       gO = MO(1e3),
+       zO = MO(994),
+       EO = MO(41373);
+     const PO = 134;
+ 
+     function xO(OO) {
+       if (OO.override()) return "override";
+ ... (26 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L22-L32` → after: `L57-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L57-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/365.js#L57-L65) · [Before (L22-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/365.js#L22-L32)

```diff
-       let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const Fw = Pw.width,
-         Dw = Pw.height;
-       if (ww instanceof Float32Array) {
-         let Pw = ww.byteLength / ww.BYTES_PER_ELEMENT;
-         const Uw = new Uint8Array(Pw);
-         for (; --Pw >= 0;) {
-           let Fw = ww[Pw];
-           Fw < 0 ? Fw = 0 : Fw > 1 && (Fw = 1), Uw[Pw] = 255 * Fw
-         }
-         ww = Uw
+       const MO = null === DO || void 0 === DO ? void 0 : DO.find((OO => {
+         let {
+           brand: DO
+         } = OO;
+         return "Chromium" === DO
+       }));
+       if (void 0 !== MO) {
+         const OO = Number.parseInt(MO.version, 10);
+         return Number.isFinite(OO) ? OO : null
```

#### 4. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L34-L45` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/365.js#L67-L69) · [Before (L34-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/365.js#L34-L45)

```diff
-       const uw = document.createElement("canvas");
-       uw.width = Fw, uw.height = Dw;
-       const jw = uw.getContext("2d");
-       if (!jw) return null;
-       const pw = jw.createImageData(Fw, Dw);
-       if (pw.data.set(ww), jw.putImageData(pw, 0, 0), Uw) {
-         const ww = document.createElement("canvas");
-         ww.width = Fw, ww.height = Dw;
-         const Pw = ww.getContext("2d");
-         return Pw ? (Pw.translate(0, Dw), Pw.scale(1, -1), Pw.drawImage(uw, 0, 0), ww.toDataURL("image/png")) : null
-       }
-       return uw.toDataURL("image/png")
+       if (/\b(Firefox|FxiOS|Edge)\//.test(OO)) return null;
+       const TO = /\bChrome\/(\d+)/.exec(OO);
+       return null === TO ? null : Number.parseInt(TO[1], 10)
```

#### 5. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L48-L54` → after: `L72-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L72-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/365.js#L72-L75) · [Before (L48-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/365.js#L48-L54)

```diff
-     function Ew(ww) {
-       let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const Fw = ww.getInternalTexture();
-       if (!Fw) return null;
-       const Dw = ww._readPixelsSync(Pw, Uw);
-       return Dw ? hw(Dw, ww.getSize(), Fw.invertY) : null
+     function pO() {
+       var OO;
+       const DO = (0, kO.n)();
+       return "windows" === (0, IO.getOperatingSystem)() ? null === DO ? null : (0, HO.u)(DO) : (0, HO.q)(null !== (OO = null === DO || void 0 === DO ? void 0 : DO.vendor) && void 0 !== OO ? OO : "")
```

#### 6. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L56-L62` → after: `L77-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L77-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/365.js#L77-L122) · [Before (L56-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/365.js#L56-L62)

```diff
-     async function Zw(ww) {
-       let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const Fw = ww.getInternalTexture();
-       if (!Fw) return null;
-       const Dw = await ww.readPixels(Pw, Uw);
-       return Dw ? hw(Dw, ww.getSize(), Fw.invertY) : null
+     const wO = 2592e6;
+ 
+     function CO() {
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           override: () => null !== (0, EO.U)(),
+           heldBack: () => gO.g,
+           os: IO.getOperatingSystem,
+           chromiumMajor: () => {
+             var OO;
+             const DO = null === (OO = navigator.userAgentData) || void 0 === OO ? void 0 : OO.brands;
+             return XO(navigator.userAgent, DO)
+           },
+           stored: OO => QO.g.getItem(OO),
+           oldIntelSeen: aO.n,
+           gpuClass: pO,
+           androidApp: () => "mobileAndroid" === uO.siteUsed,
+ ... (30 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L64-L525` → after: `L124-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L124-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/365.js#L124-L132) · [Before (L64-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/365.js#L64-L525)

```diff
-     var gw = Uw(43547),
-       Ww = Uw(43140);
-     let nw = (() => {
-         var ww;
-         let Pw, Uw, hw, nw, sw, aw, Aw, lw, dw, Hw, qw, Mw, mw, fw = pw.d,
-           Bw = [],
-           zw = [],
-           Yw = [],
-           Sw = [],
-           iw = [],
-           kw = [],
-           xw = [],
-           Gw = [],
-           vw = [],
-           Cw = [],
-           yw = [],
- ... (446 more removed lines; see GitHub link above)
+     const ZO = 2e4;
+     let KO = !1;
+ 
+     function UO() {
+       KO || (KO = !0, setTimeout((() => {
+         try {
+           const OO = CO();
+           null !== OO && (0, SO.e)({
+             id: "device.webgpu_off_reset",
```

#### 8. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L528-L539` → after: `L135-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/365.js#L135-L138) · [Before (L528-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/365.js#L528-L539)

```diff
-         })(), ww.SerializeBuffers = !0, ww.ForceSerializeBuffers = !1, ww.OnTextureLoadErrorObservable = new uw.c, ww._SerializeInternalTextureUniqueId = !1, ww._CubeTextureParser = (ww, Pw, Uw) => {
-           throw (0, Lw.k)("CubeTexture")
-         }, ww._CreateMirror = (ww, Pw, Uw, Fw) => {
-           throw (0, Lw.k)("MirrorTexture")
-         }, ww._CreateRenderTargetTexture = (ww, Pw, Uw, Fw, Dw) => {
-           throw (0, Lw.k)("RenderTargetTexture")
-         }, ww.NEAREST_SAMPLINGMODE = 1, ww.NEAREST_NEAREST_MIPLINEAR = 8, ww.BILINEAR_SAMPLINGMODE = 2, ww.LINEAR_LINEAR_MIPNEAREST = 11, ww.TRILINEAR_SAMPLINGMODE = 3, ww.LINEAR_LINEAR_MIPLINEAR = 3, ww.NEAREST_NEAREST_MIPNEAREST = 4, ww.NEAREST_LINEAR_MIPNEAREST = 5, ww.NEAREST … [truncated]
-       })(),
-       sw = !1;
- 
-     function aw() {
-       sw || (sw = !0, (0, ow.e)("BABYLON.Texture", nw), Ww.c._TextureParser = nw.Parse)
+         } catch (OO) {
+           console.error("The WebGPU setting's off reset failed", OO)
+         }
+       }), ZO))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/366.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/366.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c)

#### 1. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L4-L6)

```diff
-   45706: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => Jw
+   55472: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       default: () => TT
```

#### 2. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L8-L9` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L8-L19) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L8-L9)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(1390),
+     var TO = MO(55478),
+       SO = MO(55528),
+       HO = MO(55532),
+       IO = MO(63),
+       uO = MO(80),
+       kO = MO(55542),
+       aO = MO(55551),
+       QO = MO(7698),
+       LO = MO(55554),
+       gO = MO(2558),
+       zO = MO(55562),
+       EO = MO(55583),
```

#### 3. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L11-L46` → after: `L21-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L21-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L21-L165) · [Before (L11-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L11-L46)

```diff
-       jw = Uw(41611),
-       pw = Uw(1527),
-       ow = Uw(1853),
-       Lw = Uw(7036),
-       Kw = Uw(44480),
-       tw = Uw(472),
-       ew = Uw(38027),
-       Qw = Uw(41606),
-       hw = Uw(1428);
-     const Ew = (0, Fw.memo)((function(ww) {
-       let {
-         badge: Pw,
-         rarities: Uw,
-         picked: Fw,
-         onPick: Dw,
-         dragProps: jw,
- ... (20 more removed lines; see GitHub link above)
+       xO = MO(55536),
+       XO = MO(55538),
+       pO = MO(1951),
+       wO = MO(42248),
+       CO = MO(706),
+       ZO = MO(4232),
+       KO = MO(41313),
+       UO = MO(1926),
+       sO = MO(675),
+       AO = MO(1538),
+       RO = MO(55628),
+       jO = MO(55481),
+       eO = MO(55489),
+       yO = MO(2601),
+       iO = MO(3411),
+       YO = MO(18),
+ ... (129 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L48-L58` → after: `L167-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L167-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L167-L203) · [Before (L48-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L48-L58)

```diff
-         children: [(0, hw.jsxs)("span", {
-           className: "AchievementCabinetBadgeTile",
-           children: [(0, hw.jsx)(ew.d, {
-             scope: Zw.scope,
-             id: Zw.id,
-             locked: null === Zw.unlockedAt,
-             hidden: Zw.hidden,
-             lockBadge: !1
-           }), nw && (0, hw.jsx)("span", {
-             className: uw()("AchievementCabinetBadgeClaim", {
-               Here: nw.here
+         provide: OO => eO.j.eS.from(OO)
+       }),
+       GO = jO.A.define({
+         create: () => !1,
+         update: (OO, DO) => OO || void 0 !== DO.annotation(jO.C.userEvent) && !DO.annotation(jO.C.remote)
+       }),
+       nO = [bO, GO];
+ 
+     function OD(OO) {
+       return OO.field(GO)
+     }
+     const DD = jO.y.define(),
+       MD = ["CodeLineFlash", "CodeLineFlashAgain"].map((OO => eO.b.line({
+         class: "CodeLineFlash",
+         attributes: {
+           style: `animation: ${OO} 1500ms ease-out`
+ ... (21 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L60-L77` → after: `L205-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L205-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L205-L211) · [Before (L60-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L60-L77)

```diff
-           }), ow && (0, hw.jsx)("span", {
-             className: "AchievementCabinetBadgeEndsIn",
-             children: (0, Qw.G)(tw, Ew.code, ow)
-           }), gw && (0, hw.jsx)("span", {
-             className: "AchievementCabinetBadgeTiers",
-             children: Pw.tiers.map((ww => (0, hw.jsx)("span", {
-               className: uw()("AchievementCabinetBadgeTier", {
-                 Earned: null !== ww.unlockedAt,
-                 ToClaim: ww.toClaim
-               })
-             }, ww.key)))
-           })]
-         }), null !== Lw && (0, hw.jsx)("span", {
-           className: "AchievementCabinetBadgeCaption",
-           children: Lw
-         })]
- ... (2 more removed lines; see GitHub link above)
+           }), 1500))
+         }
+         destroy() {
+           window.clearTimeout(this.timer)
+         }
+       })],
+       SD = 3e4;
```

#### 6. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L80-L98` → after: `L214-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L214-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L214-L288) · [Before (L80-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L80-L98)

```diff
-       let {
-         endsIn: Uw = null,
-         ...Fw
-       } = ww, {
-         endsIn: Dw = null,
-         ...uw
-       } = Pw;
-       return (0, tw.rd)(Fw, uw) && (0, tw.rd)(Uw, Dw)
-     }
-     var gw = Uw(1943),
-       Ww = Uw(1825),
-       nw = Uw(44485),
-       sw = Uw(44488),
-       aw = Uw(44497),
-       Aw = Uw(44508),
-       lw = Uw(44516),
- ... (3 more removed lines; see GitHub link above)
+       const MO = (0, IO.useRef)(null);
+       (0, IO.useEffect)((() => {
+         var OO;
+         (null === (OO = MO.current) || void 0 === OO ? void 0 : OO.path) !== DO && (MO.current = null)
+       }), [DO]);
+       const TO = OO => {
+         var TO;
+         const SO = MO.current;
+         if (null === OO || void 0 === OO || !OO.dom.isConnected || !SO || SO.path !== DO) return;
+         MO.current = null;
+         const {
+           LL: IO
+         } = SO;
+         if (IO && null !== IO.text && performance.now() - IO.at < SD) {
+           const DO = function(OO, DO) {
+             if (OO === DO) return null;
+ ... (59 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L100-L109` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L290) · [Before (L100-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L100-L109)

```diff
-     function Mw(ww) {
-       let {
-         badge: Pw,
-         snapshot: Uw,
-         context: Dw,
-         shownKey: jw,
-         onShowTier: tw,
-         onClose: Ew,
-         nowMs: Zw
-       } = ww;
+     function kD(OO, DO) {
```

#### 8. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L111-L133` → after: `L292-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L292-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L292-L326) · [Before (L111-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L111-L133)

```diff
-         t: Ww,
-         selectedLanguage: lw
-       } = (0, pw.F)(), dw = (0, Kw.C)(Pw, jw), Mw = (0, Kw.u)(Pw, dw), Yw = null === dw.unlockedAt, Sw = (0, Qw.k)(Ww, dw), iw = Yw ? dw : Pw.next, kw = null === iw || null === iw.countsIn || iw.hidden ? null : (0, Qw.j)(Ww, iw.countsIn, iw.scope, iw.countsInMaxPerMinute), xw = D … [truncated]
-         after: Rw
-       } = (0, Lw.g)(Cw, "y", dw.key), Ow = (0, Fw.useRef)(!0);
-       return (0, Fw.useEffect)((() => {
-         var ww;
-         null === jw || Ow.current || (null === (ww = yw.current) || void 0 === ww || ww.focus());
-         Ow.current = !1
-       }), [jw]), (0, hw.jsxs)(qw.d, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         ref: Cw,
-         className: uw()("AchievementCabinetDetail", (0, sw.d)(dw.difficulty), {
-           MoreBelow: Rw
- ... (7 more removed lines; see GitHub link above)
+         t: MO
+       } = (0, uD.E)();
+       (0, UO.f)("CodeEditorInsertText", (TO => {
+         let {
+           text: SO,
+           focus: HO
+         } = TO;
+         const IO = OO.current,
+           uO = null !== IO && void 0 !== IO && IO.dom.isConnected ? function(OO, DO) {
+             if (!OD(OO)) return null;
+             const {
+               from: MO,
+               to: TO
+             } = OO.selection.main, SO = MO + DO.length;
+             return {
+               changes: {
+ ... (19 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L135-L214` → after: `L328-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L328-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L328-L343) · [Before (L135-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L135-L214)

```diff
-         }), (0, hw.jsxs)("div", {
-           ref: yw,
-           className: "AchievementCabinetDetailHead",
-           tabIndex: -1,
-           children: [(0, hw.jsx)(ew.d, {
-             className: "AchievementCabinetDetailIcon",
-             scope: dw.scope,
-             id: dw.id,
-             locked: Yw,
-             hidden: dw.hidden
-           }), (0, hw.jsxs)("div", {
-             className: "AchievementCabinetDetailHeading",
-             children: [(0, hw.jsx)("span", {
-               className: "AchievementCabinetDetailTitle",
-               children: (0, Qw.H)(Ww, dw)
-             }), (0, hw.jsxs)("span", {
- ... (64 more removed lines; see GitHub link above)
+         }), 1500)) : (0, ID.l)(SO).then((() => {
+           DO({
+             message: MO("codeEditorWorld:pickCopied", {
+               coords: SO
+             }),
+             type: "success"
+           })
+         }), (OO => {
+           console.error("Pick could not copy the coordinates", OO), DO({
+             message: MO("codeEditorWorld:pickPlaceCursor", {
+               coords: SO
+             }),
+             type: "warning"
+           })
+         }))
+       }))
```

#### 10. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L218-L236` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L362) · [Before (L218-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L218-L236)

```diff
-       let {
-         view: Pw
-       } = ww;
-       const {
-         t: Uw,
-         selectedLanguage: Fw
-       } = (0, pw.F)();
-       return null !== Pw.unlockedAt ? (0, hw.jsx)("span", {
-         className: "AchievementCabinetDetailDate",
-         children: Pw.undated ? Uw("achievements:earned") : Uw("achievements:unlockedOn", {
-           date: (0, Qw.e)(Fw.code, Pw.unlockedAt)
-         })
-       }) : Pw.hidden ? (0, hw.jsx)("span", {
-         className: "AchievementCabinetDetailSecret",
-         children: Uw("achievements:secretProgress")
-       }) : Pw.progress && (0, hw.jsx)(dw.d, {
- ... (3 more removed lines; see GitHub link above)
+       return OO >= 10 ? 5 * Math.round(OO / 5) : Math.max(1, Math.round(OO))
```

#### 11. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L241-L243` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L392) · [Before (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L241-L243)

```diff
-         view: Pw,
-         next: Uw,
-         onPick: Fw
+         agoMs: MO
```

#### 12. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L246-L287` → after: `L396-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L396-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L396-L400) · [Before (L246-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L246-L287)

```diff
-         t: Dw,
-         selectedLanguage: jw
-       } = (0, pw.F)(), ow = null === Pw.unlockedAt, Lw = ow ? (0, Qw.U)(Dw, jw.code, Pw.xp) : Pw.undated ? Dw("achievements:earned") : (0, Qw.e)(jw.code, Pw.unlockedAt);
-       return (0, hw.jsxs)("button", {
-         type: "button",
-         className: uw()("AchievementCabinetTier", (0, sw.d)(Pw.difficulty), {
-           Locked: ow,
-           Next: Uw
-         }),
-         onClick: Fw,
-         children: [(0, hw.jsx)(ew.d, {
-           scope: Pw.scope,
-           id: Pw.id,
-           locked: ow,
-           hidden: Pw.hidden,
-           lockBadge: !1
- ... (26 more removed lines; see GitHub link above)
+         unit: TO,
+         count: SO
+       } = PD(MO);
+       return DO("s" === TO ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
+         count: String(SO)
```

#### 13. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L291` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L404) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L291)

```diff
-     function Bw(ww) {
+     function ZD(OO, DO) {
```

#### 14. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L293` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L406) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L293)

```diff
-         text: Pw
+         errors: MO
```

#### 15. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L295-L310` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L408-L409) · [Before (L295-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L295-L310)

```diff
-       return (0, hw.jsx)(Ww.f, {
-         delayShow: 0,
-         tapToggles: !0,
-         edgeGap: 8,
-         tooltipInner: (0, hw.jsx)("div", {
-           className: "CircleInfoTooltip",
-           children: Pw
-         }),
-         children: (0, hw.jsx)("button", {
-           type: "button",
-           className: "AchievementCabinetDetailCountsIn",
-           "aria-label": Pw,
-           children: (0, hw.jsx)(ow.b, {
-             name: "circle-question"
-           })
-         })
+       return 1 === MO ? DO("codeEditorConsole:activityErrorsOne") : DO("codeEditorConsole:activityErrors", {
+         count: String(MO)
```

#### 16. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L314` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L413) · [Before (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L314)

```diff
-     function zw(ww) {
+     function KD(OO, DO) {
```

#### 17. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L316-L318` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L415) · [Before (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L316-L318)

```diff
-         badge: Pw,
-         snapshot: Uw,
-         save: Dw
+         ms: MO
```

#### 18. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L320-L346` → after: `L417-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L417-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L417-L446) · [Before (L320-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L320-L346)

```diff
-       const {
-         t: uw
-       } = (0, pw.F)(), [Lw, tw] = (0, Fw.useState)(!1), ew = (0, lw.e)(), [Qw, Ew] = (0, Fw.useState)(null), Zw = ww => (0, Kw.b)(Pw, ww), nw = Uw.showcase.some(Zw), sw = !nw && Uw.showcase.length >= jw.d;
-       return (0, hw.jsxs)(hw.Fragment, {
-         children: [(0, hw.jsx)(Ww.f, {
-           tooltipInner: uw("achievements:showcaseFull"),
-           hideTooltip: !sw,
-           children: (0, hw.jsxs)(gw.W, {
-             className: "AchievementCabinetDetailAction",
-             active: nw,
-             disabled: sw || Lw || ew,
-             onClick: () => {
-               const ww = Pw.face.key;
-               tw(!0), Ew(null), Dw(nw ? Uw.showcase.filter((ww => !Zw(ww))) : [...Uw.showcase, ww]).catch((Pw => {
-                 console.warn("Couldn't save the achievement showcase", Pw), Ew(ww)
-               })).finally((() => {
- ... (11 more removed lines; see GitHub link above)
+       const TO = ED(MO);
+       return TO < 1e3 ? DO("codeEditorWhatRan:msTotal", {
+         ms: String(TO)
+       }) : DO("codeEditorWhatRan:secondsTotal", {
+         seconds: (TO / 1e3).toFixed(1)
+       })
+     }
+ 
+     function UD(OO, DO) {
+       let MO;
+       return "waiting" === OO.state ? DO("codeEditorWhatRan:notYet") : (MO = "running" === OO.state ? DO("codeEditorWhatRan:running", {
+         count: String(zD(OO.perSecond))
+       }) : 1 === OO.runs ? DO("codeEditorWhatRan:ranOnce", {
+         ago: CD(OO, DO)
+       }) : DO("codeEditorWhatRan:ranTimes", {
+         count: String(OO.runs),
+ ... (14 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L352-L356` → after: `L480-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L480-L481) · [Before (L352-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L352-L356)

```diff
-         groups: Pw,
-         rarities: Uw,
-         picked: Fw,
-         onPick: Dw,
-         dragProps: uw
+         source: MO,
+         now: TO
```

#### 20. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L359-L370` → after: `L484-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L484-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L484-L489) · [Before (L359-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L359-L370)

```diff
-         t: jw,
-         selectedLanguage: ow
-       } = (0, pw.F)();
-       return (0, hw.jsxs)("section", {
-         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
-         children: [(0, hw.jsx)("div", {
-           className: "AchievementCabinetShelfLabel",
-           children: (0, hw.jsx)("span", {
-             children: jw("achievements:limitedTime")
-           })
-         }), Pw.map((ww => {
-           var Pw;
+         activity: SO,
+         runs: HO
+       } = MO.getState();
+       return null === SO || "notStarted" === (null === (DO = (0, aD.g)(HO)) || void 0 === DO ? void 0 : DO.verdict) ? null : function(OO, DO) {
+         const MO = Math.max(1, OO.windowMs / 1e3);
+         return OO.callbacks.filter((OO => {
```

#### 21. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L372-L373` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L491) · [Before (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L372-L373)

```diff
-             set: pw,
-             badges: Lw
+             callback: DO
```

#### 22. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L375-L398` → after: `L493-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L493-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L493-L517) · [Before (L375-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L375-L398)

```diff
-           return (0, hw.jsxs)("div", {
-             className: "AchievementCabinetLimitedTimeGroup",
-             children: [pw && (0, hw.jsx)("span", {
-               className: "AchievementCabinetLimitedTimeGame",
-               children: (0, Qw.y)(jw, pw.scope)
-             }), (0, hw.jsx)(qw.d, {
-               level: 3,
-               surface: "panel",
-               className: "AchievementCabinetShelfItems",
-               children: Lw.map((ww => {
-                 const Pw = (0, Aw.o)(ww.face.definition);
-                 return (0, hw.jsx)(Ew, {
-                   badge: ww,
-                   rarities: Uw,
-                   picked: ww === Fw,
-                   onPick: Dw,
- ... (8 more removed lines; see GitHub link above)
+           return DO !== LD.i
+         })).map((OO => {
+           let {
+             callback: TO,
+             runs: SO,
+             recentRuns: HO,
+             errors: IO,
+             ms: uO,
+             lastRanAt: kO
+           } = OO;
+           const aO = null === kO ? null : Math.max(0, DO - kO),
+             QO = HO / MO;
+           let LO = "waiting";
+           return null !== aO && (LO = QO > 1 ? "running" : "ran"), {
+             callback: TO,
+             state: LO,
+ ... (9 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L400-L463` → after: `L519-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L519-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L519-L540) · [Before (L400-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L400-L463)

```diff
-     var Sw = Uw(44530),
-       iw = Uw(44483),
-       kw = Uw(44542);
-     const xw = (0, Fw.memo)((function(ww) {
-       let {
-         snapshot: Pw,
-         sets: Uw,
-         onPick: Dw,
-         onCreatorGames: jw
-       } = ww;
-       const {
-         t: ow
-       } = (0, pw.F)(), Kw = (0, kw.g)(Pw), tw = (0, Fw.useRef)(null), ew = `${Uw.map((ww=>ww.scope)).join()}/${Kw.length>0}`, {
-         before: Ew,
-         after: Zw
-       } = (0, Lw.g)(tw, "x", ew), gw = (ww, Pw) => {
- ... (48 more removed lines; see GitHub link above)
+ 
+     function YD(OO) {
+       return eO.q.fromClass(class {
+         constructor(DO) {
+           this.view = DO, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = yD(DO.state.field(eD)), this.unsubscribe = OO.source.subscribe((() => {
+             this.refresh()
+           })), this.clock = window.setInterval((() => {
+             this.refresh()
+           }), AD)
+         }
+         refresh() {
+           let DO = iD(OO);
+           const MO = this.view.state.field(eD);
+           null === DO && null !== MO ? (this.clearedAt ??= OO.now(), OO.now() - this.clearedAt < RD && (DO = MO)) : this.clearedAt = null;
+           const TO = yD(DO);
+           TO !== this.shown && (this.shown = TO, this.view.dispatch({
+ ... (6 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L465` → after: `L542-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L542-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L542-L568) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L465)

```diff
-     }));
+     }
+     class WD extends eO.t {
+       constructor(OO, DO) {
+         super(), this.text = OO, this.className = DO
+       }
+       eq(OO) {
+         return OO.text === this.text && OO.className === this.className
+       }
+       toDOM() {
+         const OO = document.createElement("span");
+         return OO.className = this.className, OO.textContent = this.text, OO
+       }
+     }
+     class fD extends eO.t {
+       constructor(OO, DO) {
+         super(), this.title = OO, this.text = DO
+ ... (11 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L469-L470` → after: `L572-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L572-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L572-L574) · [Before (L469-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L469-L470)

```diff
-         direction: Pw,
-         onClick: Uw
+         state: DO,
+         fresh: MO,
+         errors: TO
```

#### 26. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L472-L486` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L576) · [Before (L472-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L472-L486)

```diff
-       const {
-         t: Fw
-       } = (0, pw.F)();
-       return (0, hw.jsx)("button", {
-         type: "button",
-         className: uw()("AchievementSetPickerArrow", Pw < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
-         "aria-label": Fw(Pw < 0 ? "achievements:setsBack" : "achievements:setsMore"),
-         "data-pad-ignore": !0,
-         onClick: ww => {
-           Uw(Pw, ww.currentTarget)
-         },
-         children: (0, hw.jsx)(ow.b, {
-           name: Pw < 0 ? "caret-left" : "caret-right"
-         })
-       })
+       return `WhatRan-${DO}${MO?" WhatRanFresh":""}${TO>0?" WhatRanErrors":""}`
```

#### 27. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L489` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L579) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L489)

```diff
-     function vw(ww) {
+     function lD(OO, DO) {
```

#### 28. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L491-L495` → after: `L581-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L581-L582) · [Before (L491-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L491-L495)

```diff
-         name: Pw,
-         count: Uw,
-         toClaim: Fw = 0,
-         mastered: Dw,
-         onClick: jw
+         translate: MO,
+         plainWords: TO
```

#### 29. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L497-L522` → after: `L584-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L584-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L584-L637) · [Before (L497-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L497-L522)

```diff
-       const {
-         t: ow,
-         selectedLanguage: Lw
-       } = (0, pw.F)(), Kw = ow("achievements:toClaim", {
-         count: Fw.toLocaleString(Lw.code)
-       });
-       return (0, hw.jsxs)("div", {
-         ...(0, gw.ib)({
-           focusOnClick: !1
-         }),
-         className: uw()("AchievementSetPickerChip", {
-           Mastered: Dw
-         }),
-         onClick: jw,
-         children: [(0, hw.jsx)("span", {
-           className: "AchievementSetPickerName",
- ... (10 more removed lines; see GitHub link above)
+       const SO = OO.field(eD);
+       if (null === SO) return eO.b.none;
+       const HO = new Map(SO.map((OO => [OO.callback, OO]))),
+         IO = (DO, MO) => OO.sliceDoc(DO, MO),
+         uO = TO(),
+         kO = [];
+       for (const {
+           callback: aO,
+           from: QO,
+           to: LO
+         }
+         of
+         function(OO, DO, MO) {
+           const TO = new Map;
+           for (let SO = OO.topNode.firstChild; null !== SO; SO = SO.nextSibling)
+             for (const OO of QD(SO, DO)) {
+ ... (38 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L525-L528` → after: `L640-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L640-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L640-L860) · [Before (L525-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L525-L528)

```diff
-     var Cw = Uw(44544);
-     const yw = "(max-width: 600px)",
-       Rw = .6,
-       Ow = 120;
+     var qD = MO(55519);
+     const hD = "#e45649",
+       rD = "#383a42",
+       cD = "#696c77",
+       JD = "#986801",
+       BD = "#e5e5e6",
+       mD = "#fafafa",
+       FD = "#eaeaeb",
+       tD = "#526fff",
+       oD = eO.j.theme({
+         "&": {
+           color: rD,
+           backgroundColor: mD
+         },
+         ".cm-content": {
+           caretColor: tD
+ ... (205 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L531` → after: `L863-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L863-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L863-L878) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L531)

```diff
-       return Pw.offsetHeight + (parseFloat(getComputedStyle(ww).rowGap) || 0)
+       const MO = OO[DO];
+       let TO = "",
+         SO = !1,
+         HO = DO + 1;
+       for (; HO < OO.length && OO[HO] !== MO && ("`" === MO || "\n" !== OO[HO]);)
+         if ("\\" !== OO[HO]) "`" === MO && "$" === OO[HO] && "{" === OO[HO + 1] && (SO = !0), SO || (TO += OO[HO]), HO++;
+         else {
+           var IO;
+           const DO = null !== (IO = OO[HO + 1]) && void 0 !== IO ? IO : "";
+           var uO;
+           SO || (TO += null !== (uO = HM[DO]) && void 0 !== uO ? uO : DO), HO += 2
+         } return {
+         end: HO + 1,
+         text: TO,
+         dynamic: SO
+       }
```

#### 32. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L535-L539` → after: `L882-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L882-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L882-L932) · [Before (L535-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L535-L539)

```diff
-       let {
-         snapshot: Pw,
-         context: Uw,
-         openOnKey: Dw = null
-       } = ww;
+       const DO = [],
+         MO = new Map,
+         TO = [];
+       let SO = 1,
+         HO = 0;
+       for (; HO < OO.length;) {
+         const uO = OO[HO];
+         if ("\n" === uO) SO++, HO++;
+         else if ("/" === uO && "/" === OO[HO + 1]) HO = OO.indexOf("\n", HO), HO = -1 === HO ? OO.length : HO;
+         else if ("/" === uO && "*" === OO[HO + 1]) {
+           const DO = OO.indexOf("*/", HO + 2),
+             MO = -1 === DO ? OO.length : DO + 2;
+           SO += OO.slice(HO, MO).split("\n").length - 1, HO = MO
+         } else if ("'" === uO || '"' === uO || "`" === uO) {
+           const {
+             end: DO
+ ... (35 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L541-L562` → after: `L934-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L934-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L934-L1095) · [Before (L541-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L541-L562)

```diff
-         t: tw,
-         selectedLanguage: Zw
-       } = (0, pw.F)(), [gw, Ww] = (0, Fw.useState)(null), nw = (0, Fw.useRef)(new Map), sw = (0, Fw.useRef)(null), aw = (0, Fw.useRef)(null), dw = (0, Fw.useRef)(null), Hw = (0, Fw.useRef)(null), mw = (0, Fw.useRef)(null), fw = (0, Aw.s)(Pw.shown.sets), Bw = (0, Fw.useMemo)((() = … [truncated]
-         const [Uw, Dw] = (0, Fw.useState)(null), uw = Pw && !1 !== Uw, {
-           cabinet: jw,
-           column: pw,
-           showcase: ow,
-           shelves: Lw
-         } = ww;
-         (0, Fw.useLayoutEffect)((() => {
-           const ww = jw.current,
-             Pw = pw.current,
-             Uw = ow.current;
-           if (null === ww || null === Pw || null === Uw) return;
-           const Fw = () => {
-             const Fw = window.matchMedia(yw).matches ? ww.clientHeight * Rw : 0;
- ... (6 more removed lines; see GitHub link above)
+         index: HO
+       } = SO[0];
+       return {
+         line: OO.slice(0, HO).split("\n").length,
+         index: HO,
+         end: HO + SO[0][0].length
+       }
+     }
+ 
+     function aM(OO, DO) {
+       var MO;
+       return null === (MO = kM(OO, DO)) || void 0 === MO ? void 0 : MO.line
+     }
+ 
+     function QM(OO, DO) {
+       const MO = kM(OO.code, DO);
+ ... (146 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L564-L577` → after: `L1097-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1097-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L1097-L1259) · [Before (L564-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L564-L577)

```diff
-         }), [jw, pw, ow, uw]);
-         const Kw = (0, Fw.useRef)(null);
-         return (0, Fw.useLayoutEffect)((() => {
-           if (null === Uw) return;
-           const ww = Kw.current;
-           if (Kw.current = uw, !1 !== ww || !uw) return;
-           const Pw = pw.current,
-             Fw = ow.current,
-             Dw = Lw.current,
-             jw = null === Dw || void 0 === Dw ? void 0 : Dw.querySelector(".AchievementCabinetBadge.Picked");
-           if (Pw && Fw && Dw && jw) {
-             const ww = jw.getBoundingClientRect(),
-               Uw = Dw.getBoundingClientRect().top - ww.top;
-             Uw > 0 && Uw < Tw(Pw, Fw) + ww.height && (Dw.scrollTop -= Uw)
+         }(DO.ran, DO.changes, TO.line);
+         return SO ? [{
+           ...TO,
+           path: OO,
+           lineNow: MO.lineAt(SO.pos).number,
+           stale: SO.stale || DO.lostEdits
+         }] : []
+       }))
+     }
+ 
+     function RM(OO) {
+       return JSON.stringify(OO.map((OO => {
+         let {
+           line: DO,
+           kind: MO,
+           anchor: TO,
+ ... (147 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L579-L630` → after: `L1261-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1261-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L1261-L1268) · [Before (L579-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L579-L630)

```diff
-         }), [pw, ow, Lw, uw, Uw]), uw
-       }({
-         cabinet: mw,
-         column: dw,
-         showcase: Hw,
-         shelves: aw
-       }, kw && Pw.showcase.length > 0), vw = (0, Fw.useMemo)((() => (0, Aw.k)(Pw, fw)), [Pw, fw]), {
-         after: Jw
-       } = (0, Lw.g)(aw, "y", `${zw}|${Gw}|${vw.length>0}`), {
-         saveShowcase: Vw
-       } = Uw, rw = (0, lw.e)(), Iw = (0, Cw.b)(Pw.showcase, Vw && !rw ? ww => {
-         Vw(ww).catch((ww => {
-           console.warn("Couldn't save the achievement showcase", ww)
-         }))
-       } : null, aw), Xw = (0, Fw.useMemo)((() => Bw.map((ww => ({
-         set: ww,
- ... (36 more removed lines; see GitHub link above)
+         }, IO.set(OO, DO)), DO
+       }
+       const kO = eO.q.fromClass(class {
+         constructor(OO) {
+           this.view = OO, this.eS = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = OO => {
+             const DO = this.view.state.field(HO).openLine;
+             this.view.dispatch({
+               effects: sM.of(DO === OO ? null : OO)
```

#### 36. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L633-L643` → after: `L1273-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1273-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L1273-L1278) · [Before (L633-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L633-L643)

```diff
-         }), []),
-         LP = (0, Fw.useCallback)((ww => {
-           var Pw, Uw, Fw;
-           const Dw = Xw.find((Pw => Pw.set.scope === ww)).badges,
-             uw = null !== (Pw = (0, Kw.q)(Dw)) && void 0 !== Pw ? Pw : null === (Uw = Dw[0]) || void 0 === Uw ? void 0 : Uw.key;
-           uw && (Ww(uw), PP(null)), FP(!1), null === (Fw = nw.current.get(ww)) || void 0 === Fw || Fw.scrollIntoView({
-             block: "start",
-             behavior: "smooth"
-           })
-         }), [Xw]),
-         KP = (0, Fw.useCallback)((() => {
+         }
+         update(DO) {
+           const MO = DO.state.field(HO);
+           (DO.docChanged || DO.viewportChanged || DO.startState.field(HO) !== MO) && (this.eS = this.chips()), DO.docChanged && this.schedule(), SO.set(OO, MO)
+         }
+         destroy() {
```

#### 37. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L645-L647` → after: `L1280-L1315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1280-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L1280-L1315) · [Before (L645-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L645-L647)

```diff
-           FP(!1), null === (ww = sw.current) || void 0 === ww || ww.scrollIntoView({
-             block: "start",
-             behavior: "smooth"
+           window.clearTimeout(null !== (OO = this.timer) && void 0 !== OO ? OO : void 0), this.unsubscribe()
+         }
+         chips() {
+           const {
+             state: OO
+           } = this.view, DO = [... function(OO, DO, MO) {
+             const TO = OO.filter(DO).sort(((OO, DO) => PM(DO) - PM(OO) || OO.line - DO.line));
+             return new Set(TO.slice(0, MO))
+           }(OO.field(HO).placed, (DO => {
+             const {
+               from: MO,
+               to: TO
+             } = OO.doc.line(DO.lineNow);
+             return this.view.HMO.some((OO => OO.from <= TO && OO.to >= MO))
+           }), CM)].map((DO => eO.b.widget({
+             widget: new jM(DO, this.toggle),
+ ... (20 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L649-L658` → after: `L1317-L1385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1317-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L1317-L1385) · [Before (L649-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L649-L658)

```diff
-         }), []),
-         tP = kw && (0, hw.jsxs)("div", {
-           ...Iw.row(),
-           ref: Hw,
-           className: "AchievementCabinetShowcase",
-           children: [Array.from({
-             length: jw.d
-           }, ((ww, Uw) => {
-             const Fw = Uw < Pw.showcase.length ? (0, iw.i)(Pw, Pw.showcase[Uw]) : null,
-               Dw = Iw.slot(Uw, null !== Fw),
+         }
+       }, {
+         provide: OO => eO.j.eS.of((DO => {
+           var MO, TO;
+           return null !== (MO = null === (TO = DO.plugin(OO)) || void 0 === TO ? void 0 : TO.eS) && void 0 !== MO ? MO : eO.b.none
+         }))
+       });
+       return [HO, kO, (0, eO.F)({
+         class: "cm-codeNotesGutter",
+         markers: OO => {
+           const {
+             doc: DO
+           } = OO.state, MO = OO.state.field(HO).placed.map((OO => new eM(OO).range(DO.line(OO.lineNow).from)));
+           return jO.u.of(MO, !0)
+         },
+         initialSpacer: () => new eM(null),
+ ... (53 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L660-L665` → after: `L1387-L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1387-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L1387-L1404) · [Before (L660-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L660-L665)

```diff
-                 ...Dw.props,
-                 className: uw()("AchievementCabinetShowcaseSlot", {
-                   Dragged: Dw.dragged,
-                   DropTarget: Dw.target,
-                   DropOver: Dw.over
-                 })
+                 label: MO.name,
+                 info: () => {
+                   var OO;
+                   const DO = PO().displayPartsToString(null === (OO = XO()) || void 0 === OO ? void 0 : OO.documentation);
+                   return DO ? document.createTextNode(DO) : null
+                 },
+                 apply: OO => {
+                   OO.dispatch({
+                     changes: {
+                       from: gO,
+                       to: zO,
+                       insert: EO
+                     },
+                     selection: {
+                       anchor: gO + EO.length
+                     }
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L667-L777` → after: `L1406-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1406-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L1406-L1570) · [Before (L667-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L667-L777)

```diff
-             return Fw ? (0, hw.jsx)("button", {
-               ...jw,
-               type: "button",
-               onClick: ww => {
-                 oP(Fw.key, Gw ? null : ww.currentTarget)
-               },
-               children: (0, hw.jsx)(ew.d, {
-                 scope: Fw.scope,
-                 id: Fw.id,
-                 locked: !1
-               })
-             }, Uw) : (0, hw.jsx)("span", {
-               ...jw
-             }, Uw)
-           })), (0, hw.jsx)("span", {
-             className: "AchievementCabinetShowcaseLabel",
- ... (95 more removed lines; see GitHub link above)
+             return WM.set(pO, {
+               details: XO,
+               whenVisible: kO,
+               knownType: TO,
+               typeKey: `${MO.name}\0${null!==(aO=MO.source)&&void 0!==aO?aO:""}`
+             }), pO
+           }))
+         }
+       }
+     }
+     const NM = {
+       position: 80,
+       render(OO) {
+         const DO = WM.get(OO);
+         if (!DO) return null;
+         const MO = document.createElement("span");
+ ... (149 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L779-L780` → after: `L1572-L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1572-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L1572-L1862) · [Before (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L779-L780)

```diff
-             onClose: () => {
-               FP(!1)
+             MO = HO.displayParts.findIndex((OO => "punctuation" === OO.kind && "(" === OO.text)); - 1 !== MO && (DO.prefixDisplayParts = HO.displayParts.slice(0, MO + 1), HO.displayParts = HO.displayParts.slice(MO + 1));
+           const TO = HO.displayParts.findLastIndex((OO => "punctuation" === OO.kind && ")" === OO.text)); - 1 !== TO && (DO.suffixDisplayParts = HO.displayParts.slice(TO), HO.displayParts = HO.displayParts.slice(0, TO));
+           let SO = 0,
+             kO = [];
+           for (const IO of HO.displayParts)
+             if (qM.has(IO.text) ? SO++ : hM.has(IO.text) && SO--, "lineBreak" !== IO.kind) {
+               if ("space" === IO.kind) {
+                 if (0 === kO.length) continue;
+                 kO.push({
+                   kind: "space",
+                   text: " "
+                 })
+               } else kO.push(IO);
+               0 === SO && "," === IO.text && (DO.parameters.push({
+                 displayParts: kO
+               }), kO = [])
+ ... (275 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L782-L785` → after: `L1864-L2088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1864-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/366.js#L1864-L2088) · [Before (L782-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/366.js#L782-L785)

```diff
-             nowMs: fw
-           }, pP.key)]
-         })]
-       })
+             provide: OO => HO.w.computeN([OO], (DO => DO.field(OO)))
+           }), (0, HO.u)(nM(OO, WD)), (0, XO.f)(VM(DO, OO, WD)), HO.q.fromClass(class {
+             constructor(OO) {
+               this.view = OO, this.searchPanel = null
+             }
+             update(OO) {
+               const DO = OO.view.dom.querySelector(".cm-search");
+               if (DO !== this.searchPanel) {
+                 if (this.searchPanel = DO, !this.searchPanel) return;
+                 this.searchPanel.addEventListener("keydown", (OO => {
+                   "Escape" === OO.key && (0, xO.c)(this.view), OO.stopPropagation()
+                 }))
+               }
+             }
+           })];
+         var kO;
+ ... (209 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/367.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/367.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4)

#### 1. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L4-L38` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/367.js#L4-L54) · [Before (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/367.js#L4-L38)

```diff
-   45711: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       LegacyShaderPackCategory: () => fw
-     });
-     var Fw = Uw(76),
-       Dw = Uw(1943),
-       uw = Uw(1527),
-       jw = Uw(127),
-       pw = Uw(9641),
-       ow = Uw(1045),
-       Lw = Uw(5724),
-       Kw = Uw(9664),
-       tw = Uw(9657),
-       ew = Uw(5749),
-       Qw = Uw(9659),
-       hw = Uw(5758),
- ... (19 more removed lines; see GitHub link above)
+   55478: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => WD,
+       h: () => sD,
+       j: () => pD,
+       n: () => kO,
+       r: () => fD,
+       v: () => aO,
+       y: () => gD
+     });
+     var TO = MO(55481),
+       SO = MO(55489),
+       HO = MO(55507);
+     class IO {
+       constructor(OO, DO, MO, TO) {
+         this.state = OO, this.pos = DO, this.explicit = MO, this.view = TO, this.abortListeners = [], this.abortOnDocChange = !1
+ ... (35 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L41` → after: `L57-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L57-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/367.js#L57-L95) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/367.js#L41)

```diff
-       return null !== ww && void 0 === ww.preset ? ww : null
+       let DO = OO.map((OO => "string" == typeof OO ? {
+           label: OO
+         } : OO)),
+         [MO, TO] = DO.every((OO => /^\w+$/.test(OO.label))) ? [/\w*$/, /\w+$/] : function(OO) {
+           let DO = Object.create(null),
+             MO = Object.create(null);
+           for (let {
+               label: SO
+             }
+             of OO) {
+             DO[SO[0]] = !0;
+             for (let OO = 1; OO < SO.length; OO++) MO[SO[OO]] = !0
+           }
+           let TO = uO(DO) + uO(MO) + "*$";
+           return [new RegExp("^" + TO), new RegExp(TO)]
+         }(DO);
+ ... (23 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L47-L62` → after: `L105-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L105-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/367.js#L105-L109) · [Before (L47-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/367.js#L47-L62)

```diff
-         setApplySettingsCallback: Uw
-       } = ww;
-       const {
-         t: fw
-       } = (0, uw.F)(), Bw = (0, nw.i)(), [zw, Yw] = (0, Fw.useState)(null), [Sw, iw] = (0, Fw.useState)(null), [kw, xw] = (0, Fw.useState)(null), [Gw, vw] = (0, Fw.useState)(null), [Cw] = (0, Fw.useState)(ow.m), [yw, Rw] = (0, Fw.useState)(!1), [Ow, Tw] = (0, Fw.useState)(!0), [J … [truncated]
-         loading: Nw,
-         error: bw,
-         setError: wP,
-         onFiles: PP
-       } = (0, Ww.g)((async ww => {
-         const Pw = await (0, pw.loadPageShaderPackCompiler)();
-         if (!Pw) return void wP(fw("shaderPack:compilerUnavailable"));
-         xw(Pw);
-         const Uw = (0, Kw.toStoredShaderPack)(ww, await (0, tw.k)(Pw, ww.files));
-         (0, hw.noteShaderPackChosen)(), await (0, Kw.saveShaderPack)(Uw, Pw) ? (iw(null), Yw(Uw), UP(zw, Uw, Pw)) : wP(fw("shaderPack:saveFailed"))
-       }));
+         source: TO
+       } = OO, SO = DO && "^" != TO[0], HO = "$" != TO[TO.length - 1];
+       return SO || HO ? new RegExp(`${SO?"^":""}(?:${TO})${HO?"$":""}`, null !== (MO = OO.flags) && void 0 !== MO ? MO : OO.ignoreCase ? "i" : "") : OO
+     }
+     const zO = TO.d.define();
```

#### 4. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L64-L65` → after: `L111-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L111-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/367.js#L111-L131) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/367.js#L64-L65)

```diff
-       function UP(ww, Pw, Fw) {
-         (0, sw.i)(ww, Pw, (0, Lw.e)(), Fw) && ((0, Lw.h)(), Uw((() => Zw.n)))
+     function EO(OO, DO, MO, SO) {
+       let {
+         main: HO
+       } = OO.selection, IO = MO - HO.from, uO = SO - HO.from;
+       return {
+         ...OO.changeByRange((kO => {
+           if (kO != HO && MO != SO && OO.sliceDoc(kO.from + IO, kO.from + uO) != OO.sliceDoc(MO, SO)) return {
+             range: kO
+           };
+           let aO = OO.toText(DO);
+           return {
+             changes: {
+               from: kO.from + IO,
+               to: SO == HO.from ? kO.to : kO.from + uO,
+               insert: aO
+             },
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L67-L74` → after: `L133-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L133-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/367.js#L133-L152) · [Before (L67-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/367.js#L67-L74)

```diff
-       async function FP(ww, Pw) {
-         Tw(!0), Xw(ww), wP(null), (0, hw.noteShaderPackChosen)();
-         try {
-           await Pw()
-         } catch (Uw) {
-           console.error("Failed to change the shader pack", Uw), wP(fw("shaderPack:unexpectedError"))
-         } finally {
-           Tw(!1), Xw(null)
+     }
+     const PO = new WeakMap;
+ 
+     function xO(OO) {
+       if (!Array.isArray(OO)) return OO;
+       let DO = PO.get(OO);
+       return DO || PO.set(OO, DO = kO(OO)), DO
+     }
+     const XO = TO.y.define(),
+       pO = TO.y.define();
+     class wO {
+       constructor(OO) {
+         this.pattern = OO, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
+         for (let DO = 0; DO < OO.length;) {
+           let MO = (0, TO.G)(OO, DO),
+             SO = (0, TO.K)(MO);
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L76-L87` → after: `L154-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L154-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/367.js#L154-L778) · [Before (L76-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/367.js#L76-L87)

```diff
-       }(0, Fw.useEffect)((() => {
-         let ww = !1;
-         return async function() {
-           const Pw = (0, jw.hasUsableWebGpuAdapter)(),
-             [Uw, Fw] = await Promise.all([(0, ew.g)(), (0, Kw.loadOwnShaderPack)()]);
-           if (ww) return;
-           Yw(Uw), iw(Fw), Vw(!0), Tw(!1);
-           const Dw = null !== Uw ? (0, pw.loadPageShaderPackCompiler)() : null,
-             uw = await Pw;
-           if (ww) return;
-           vw(uw), uw || (0, Hw.d)().then((Pw => {
-             ww || Rw(Pw)
+         this.astral = OO.length != this.chars.length
+       }
+       ret(OO, DO) {
+         return this.score = OO, this.matched = DO, this
+       }
+       match(OO) {
+         if (0 == this.pattern.length) return this.ret(-100, []);
+         if (OO.length < this.pattern.length) return null;
+         let {
+           chars: DO,
+           folded: MO,
+           any: SO,
+           precise: HO,
+           byWord: IO
+         } = this;
+         if (1 == DO.length) {
+ ... (609 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L89-L100` → after: `L780-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L780-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/367.js#L780-L794) · [Before (L89-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/367.js#L89-L100)

```diff
-           const ow = await Dw;
-           if (ww) return;
-           if (xw(ow), null === Uw || null === ow) return;
-           const Lw = await (0, Qw.withCurrentPreset)(Uw, ow),
-             hw = uw && !(0, lw.e)() && (0, Kw.shaderPackNeedsCheck)(Lw, ow) ? await (0, tw.i)(Lw, ow) : Lw;
-           ww || hw === Uw || Yw((ww => ww === Uw ? hw : ww))
-         }().catch((Pw => {
-           console.error("Failed to load the stored shader pack", Pw), ww || wP(fw("shaderPack:unexpectedError"))
-         })).finally((() => {
-           ww || (Tw(!1), Vw(!1))
-         })), () => {
-           ww = !0
+           for (let uO = 0; uO < this.running.length; uO++) {
+             let DO = this.running[uO];
+             if (TO || DO.context.abortOnDocChange && OO.docChanged || DO.updates.length + OO.transactions.length > 50 && Date.now() - DO.time > 1e3) {
+               for (let OO of DO.context.abortListeners) try {
+                 OO()
+               } catch (IO) {
+                 (0, SO._)(this.view.state, IO)
+               }
+               DO.context.abortListeners = null, this.running.splice(uO--, 1)
+             } else DO.updates.push(...OO.transactions)
+           }
+           this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), OO.transactions.some((OO => OO.effects.some((OO => OO.is(XO))))) && (this.pendingStart = !0);
+           let HO = this.pendingStart ? 50 : MO.activateOnTypingDelay;
+           if (this.debounceUpdate = DO.active.some((OO => OO.isPending && !this.running.some((DO => DO.active.source == OO.source)))) ? setTimeout((() => this.startUpdate()), HO) : -1, 0 != this.composing)
+             for (let SO of OO.transactions) SO.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && SO.selection && (this.composing = 3)
```

#### 8. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L102-L111` → after: `L796-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L796-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/367.js#L796-L1179) · [Before (L102-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/367.js#L102-L111)

```diff
-       }), []);
-       const DP = null !== Iw && void 0 !== Iw ? Iw : Ow ? null : (0, sw.m)(zw),
-         uP = mw(zw),
-         jP = null !== uP && void 0 !== uP ? uP : Sw,
-         pP = {
-           checking: Jw,
-           webGpuUsable: Gw,
-           changePending: (0, Lw.e)(),
-           compiler: kw,
-           t: fw
+         startUpdate() {
+           this.debounceUpdate = -1, this.pendingStart = !1;
+           let {
+             state: OO
+           } = this.view, DO = OO.field(rO);
+           for (let MO of DO.active) MO.isPending && !this.running.some((OO => OO.active.source == MO.source)) && this.startQuery(MO);
+           this.running.length && DO.open && DO.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(ZO).updateSyncTime))
+         }
+         startQuery(OO) {
+           let {
+             state: DO
+           } = this.view, MO = LO(DO), TO = new IO(DO, MO, OO.explicit, this.view), HO = new FO(OO, TO);
+           this.running.push(HO), Promise.resolve(OO.source(TO)).then((OO => {
+             HO.context.aborted || (HO.done = OO || null, this.scheduleAccept())
+           }), (OO => {
+             this.view.dispatch({
+ ... (368 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L113-L151` → after: `L1181-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L1181-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/367.js#L1181-L1330) · [Before (L113-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/367.js#L113-L151)

```diff
-       return (0, qw.jsxs)("div", {
-         className: "ShaderPackCategory SettingsMenuRightInner",
-         children: [(0, qw.jsx)("div", {
-           className: "ShaderPackIntro",
-           children: fw("shaderPack:intro")
-         }), (0, qw.jsx)(gw.b, {
-           value: DP,
-           onChange: function(ww) {
-             const Pw = (0, sw.m)(zw);
-             ww !== Pw && ("custom" === ww && null === Sw || (0, Aw.reportAnalyticsClick)({
-               id: Mw[ww],
-               value: Pw
-             }), "custom" !== ww ? function(ww) {
-               FP(ww, (async () => {
-                 let Pw = kw,
-                   Uw = null;
- ... (23 more removed lines; see GitHub link above)
+         if (uO.length && (aO.selection = ID(uO, 0)), uO.some((OO => OO.field > 0))) {
+           let DO = new MD(uO, 0),
+             MO = aO.effects = [TD.of(DO)];
+           void 0 === OO.state.field(HD, !1) && MO.push(TO.y.appendConfig.of([HD, LD, zD, VO]))
+         }
+         OO.dispatch(OO.state.update(aO))
+       }
+     }
+ 
+     function kD(OO) {
+       return DO => {
+         let {
+           state: MO,
+           dispatch: TO
+         } = DO, SO = MO.field(HD, !1);
+         if (!SO || OO < 0 && 0 == SO.active) return !1;
+ ... (134 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L153-L195` → after: `L1332-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L1332-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/367.js#L1332-L1394) · [Before (L153-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/367.js#L153-L195)

```diff
-                 }
-               } else wP(fw("shaderPack:saveFailed"))
-             })) : Bw(Ew.Z))
-           },
-           busy: Ow || Nw,
-           presetsDisabled: Jw || !0 !== Gw,
-           onlyNone: rw,
-           ownPackName: null !== (Pw = null === jP || void 0 === jP ? void 0 : jP.manifest.name) && void 0 !== Pw ? Pw : null,
-           t: fw
-         }), rw ? (0, qw.jsx)("div", {
-           className: "SettingsBoxWarning",
-           children: fw(null !== zw ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
-         }) : !1 === Gw && (0, qw.jsx)("div", {
-           className: "SettingsBoxWarning",
-           children: fw(Cw ? "shaderPack:needsWebGpuDisabledUntilRestart" : yw ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
-         }), null !== bw && (0, qw.jsxs)("div", {
- ... (27 more removed lines; see GitHub link above)
+               }
+               return {
+                 range: HO = OO
+               }
+             }));
+           return HO || MO(DO.update(IO, {
+             scrollIntoView: !0,
+             userEvent: "delete.backward"
+           })), !HO
+         }
+       }];
+ 
+     function AD(OO, DO) {
+       let MO = !1;
+       return OO.field(XD).between(0, OO.doc.length, (OO => {
+         OO == DO && (MO = !0)
+ ... (47 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L197-L203` → after: `L1396-L1626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L1396-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/367.js#L1396-L1626) · [Before (L197-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/367.js#L197-L203)

```diff
-           paused: rw,
-           ...pP
-         }), (0, qw.jsx)(Ww.e, {
-           busy: Ow || Nw || Jw,
-           disabled: Ow || Nw || Jw || !0 !== Gw || rw,
-           onFiles: PP
-         })]
+           range: TO.i.cursor(DO.head + MO.length)
+         } : SO = {
+           range: DO
+         }));
+       return SO ? null : OO.update(HO, {
+         scrollIntoView: !0,
+         userEvent: "input.type"
+       })
+     }
+ 
+     function yD(OO, DO, MO, SO) {
+       let IO = SO.stringPrefixes || ED.stringPrefixes,
+         uO = null,
+         kO = OO.changeByRange((SO => {
+           if (!SO.empty) return {
+             changes: [{
+ ... (215 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/368.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/368.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64)

#### 1. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L4-L6` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/368.js#L4-L28) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/368.js#L4-L6)

```diff
-   45721: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       LegacyLobbyManageView: () => mw
+   55481: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => pD,
+       e: () => YO,
+       ChangeSet: () => WO,
+       g: () => yD,
+       i: () => cO,
+       k: () => fD,
+       l: () => mO,
+       m: () => iO,
+       n: () => SD,
+       u: () => cD,
+       r: () => JD,
+       v: () => lD,
+       y: () => ZD,
+       A: () => GO,
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L8-L42` → after: `L30-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L30-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/368.js#L30-L40) · [Before (L8-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/368.js#L8-L42)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(1972),
-       uw = Uw(42349),
-       jw = Uw(4341),
-       pw = Uw(4344),
-       ow = Uw(42186),
-       Lw = Uw(1390),
-       Kw = Uw.n(Lw),
-       tw = Uw(1527),
-       ew = Uw(1853),
-       Qw = Uw(1951),
-       hw = Uw(5480),
-       Ew = Uw(5074),
-       Zw = Uw(44636);
-     var gw = Uw(44643),
-       Ww = Uw(44665),
- ... (19 more removed lines; see GitHub link above)
+     let TO = [],
+       SO = [];
+ 
+     function HO(OO) {
+       if (OO < 768) return !1;
+       for (let DO = 0, MO = TO.length;;) {
+         let HO = DO + MO >> 1;
+         if (OO < TO[HO]) MO = HO;
+         else {
+           if (!(OO >= SO[HO])) return !0;
+           DO = HO + 1
```

#### 3. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L44-L71` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/368.js#L42-L44) · [Before (L44-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/368.js#L44-L71)

```diff
-       },
-       lw = 5,
-       dw = (0, Fw.memo)((function(ww) {
-         let {
-           page: Pw,
-           manage: Uw,
-           leaderboard: Dw,
-           focusRequest: uw,
-           onFocused: jw,
-           ruleRowsShown: pw
-         } = ww;
-         return "leaderboard" === Pw ? (0, aw.jsx)(Fw.Suspense, {
-           fallback: (0, aw.jsx)("div", {
-             className: "LobbyManageLoading",
-             children: (0, aw.jsx)(Qw.d, {})
-           }),
- ... (12 more removed lines; see GitHub link above)
+         if (DO == MO) return !1
+       }
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L74-L87` → after: `L47-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L47-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/368.js#L47-L92) · [Before (L74-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/368.js#L74-L87)

```diff
-       let {
-         page: Pw
-       } = ww;
-       const {
-         t: Uw
-       } = (0, tw.F)(), Fw = Aw[Pw];
-       return (0, aw.jsxs)(aw.Fragment, {
-         children: [(0, aw.jsx)(ew.b, {
-           name: Fw.icon
-         }), " ", (0, aw.jsx)("span", {
-           className: "LobbyManagePageTitle",
-           children: Uw(Fw.title)
-         })]
-       })
+       return OO >= 127462 && OO <= 127487
+     }(() => {
+       let OO = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
+       for (let DO = 0, MO = 0; DO < OO.length; DO++)(DO % 2 ? SO : TO).push(MO += OO[DO])
+     })();
+     const uO = 8205;
+ 
+     function kO(OO, DO) {
+       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? aO : QO)(OO, DO, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+     }
+ 
+     function aO(OO, DO, MO) {
+       if (DO == OO.length) return DO;
+       DO && gO(OO.charCodeAt(DO)) && zO(OO.charCodeAt(DO - 1)) && DO--;
+       let TO = LO(OO, DO);
+       for (DO += EO(TO); DO < OO.length;) {
+ ... (30 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L91-L124` → after: `L96-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L96-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/368.js#L96-L418) · [Before (L91-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/368.js#L91-L124)

```diff
-       var Pw;
-       const {
-         t: Uw
-       } = (0, tw.F)(), {
-         pages: uw,
-         landing: jw
-       } = ww, pw = (0, Fw.useRef)(null), ow = (0, Fw.useRef)(null), Lw = (0, Fw.useRef)(null), ew = (0, Fw.useRef)(new Map), [Qw, gw] = (0, Fw.useState)(null), Ww = (0, Fw.useRef)(Qw), nw = (0, Fw.useRef)(0), [qw, Mw] = (0, Fw.useState)(uw[0]), mw = null !== Qw && void 0 !== Qw ? … [truncated]
-         const Pw = (0, sw.e)((0, sw.h)(ww.manage.state.rules, (ww => ww.value)));
-         return Math.max(1, Math.ceil(Pw.length / lw))
-       })), Yw = Bw.flatMap((ww => "rules" === ww ? Array(zw).fill(ww) : [ww])), Sw = (0, Zw.e)(1, Yw.length), iw = Yw.slice(0, Sw), kw = new Set(iw), xw = Sw < Yw.length, Gw = xw ? iw.filter((ww => "rules" === ww)).length * lw : 1 / 0, vw = (0, Fw.useRef)(ww.focusRequest);
-       vw.current = ww.focusRequest;
-       const Cw = ww => {
-           Ww.current = ww, gw(ww)
-         },
-         yw = () => {
-           var ww, Pw;
- ... (18 more removed lines; see GitHub link above)
+       return OO >= 56320 && OO < 57344
+     }
+ 
+     function zO(OO) {
+       return OO >= 55296 && OO < 56320
+     }
+ 
+     function EO(OO) {
+       return OO < 65536 ? 1 : 2
+     }
+     class PO {
+       lineAt(OO) {
+         if (OO < 0 || OO > this.length) throw new RangeError(`Invalid position ${OO} in document of length ${this.length}`);
+         return this.lineInner(OO, !1, 1, 0)
+       }
+       line(OO) {
+ ... (307 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L126-L179` → after: `L420-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L420-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/368.js#L420-L1072) · [Before (L126-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/368.js#L126-L179)

```diff
-           }), Cw(ww), Rw(ww)
-         },
-         Tw = () => {
-           var ww, Pw;
-           const Uw = pw.current,
-             Fw = Uw.getBoundingClientRect().top + (null !== (ww = null === (Pw = Lw.current) || void 0 === Pw ? void 0 : Pw.offsetHeight) && void 0 !== ww ? ww : 0),
-             Dw = uw.map((ww => {
-               var Pw, Uw;
-               return (null !== (Pw = null === (Uw = ew.current.get(ww)) || void 0 === Uw ? void 0 : Uw.getBoundingClientRect().top) && void 0 !== Pw ? Pw : 1 / 0) - Fw
-             })),
-             jw = !xw && Uw.scrollTop + Uw.clientHeight >= Uw.scrollHeight - 1;
-           Mw(uw[function(ww, Pw) {
-             if (Pw) return ww.length - 1;
-             const Uw = ww.findLastIndex((ww => ww <= 1));
-             return Math.max(0, Uw)
-           }(Dw, jw)])
- ... (38 more removed lines; see GitHub link above)
+           } = this.inner.next(OO);
+         return DO && this.afterBreak ? (this.value = "", this.afterBreak = !1) : DO ? (this.done = !0, this.value = "") : MO ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = TO, this.afterBreak = !1), this
+       }
+       get lineBreak() {
+         return !1
+       }
+     }
+     "undefined" != typeof Symbol && (PO.prototype[Symbol.iterator] = function() {
+       return this.iter()
+     }, CO.prototype[Symbol.iterator] = ZO.prototype[Symbol.iterator] = KO.prototype[Symbol.iterator] = function() {
+       return this
+     });
+     class UO {
+       constructor(OO, DO, MO, TO) {
+         this.from = OO, this.to = DO, this.number = MO, this.text = TO
+       }
+ ... (637 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L181-L184` → after: `L1074-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1074-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/368.js#L1074-L1077) · [Before (L181-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/368.js#L181-L184)

```diff
-         onFocus: ww => {
-           var Pw;
-           const Uw = null === Ww.current ? null : ew.current.get(Ww.current);
-           !Uw || Uw.contains(ww.target) || null !== (Pw = Lw.current) && void 0 !== Pw && Pw.contains(ww.target) || Jw()
+         update(OO, MO) {
+           if (!vO(OO, HO)) return 0;
+           let TO = uO(OO);
+           return DO.compare(TO, OO.values[IO]) ? 0 : (OO.values[IO] = TO, 1)
```

#### 8. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L186-L234` → after: `L1079-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1079-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/368.js#L1079-L1123) · [Before (L186-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/368.js#L186-L234)

```diff
-         children: [uw.length > 1 && (0, aw.jsx)("div", {
-           ref: Lw,
-           className: "LobbyManageChips",
-           children: (0, aw.jsx)(Ew.c, {
-             options: uw.map((ww => ({
-               value: ww,
-               label: (0, aw.jsx)(Hw, {
-                 page: ww
-               }),
-               ariaLabel: Uw(Aw[ww].title)
-             }))),
-             value: mw,
-             padTabs: "2",
-             ariaLabel: Uw("lobbyManageEntry:manageLobby"),
-             reselectable: !0,
-             onChange: Ow
- ... (33 more removed lines; see GitHub link above)
+         reconfigure(OO, SO) {
+           let HO = vO(OO, TO),
+             kO = SO.config.facets[DO.id],
+             aO = SO.facet(DO);
+           if (kO && !HO && FO(MO, kO)) return OO.values[IO] = aO, 0;
+           let QO = uO(OO);
+           return DO.compare(QO, aO) ? (OO.values[IO] = aO, 0) : (OO.values[IO] = QO, 1)
+         }
+       }
+     }
+     const bO = mO.define({
+       static: !0
+     });
+     class GO {
+       constructor(OO, DO, MO, TO, SO) {
+         this.id = OO, this.createF = DO, this.updateF = MO, this.compareF = TO, this.spec = SO, this.provides = void 0
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L236` → after: `L1125-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1125-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/368.js#L1125-L1128) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/368.js#L236)

```diff
-       })
+       }
+       get extension() {
+         return this
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L240-L242` → after: `L1136-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1136-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/368.js#L1136-L1296) · [Before (L240-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/368.js#L240-L242)

```diff
-       return void 0 === (null === ww || void 0 === ww ? void 0 : ww.page) ? null : {
-         page: ww.page,
-         seq: ww.seq
+       return DO => new HD(DO, OO)
+     }
+     const SD = {
+       highest: TD(0),
+       high: TD(MD),
+       default: TD(DD),
+       low: TD(OD),
+       lowest: TD(nO)
+     };
+     class HD {
+       constructor(OO, DO) {
+         this.inner = OO, this.prec = DO
+       }
+     }
+     class ID {
+       of(OO) {
+ ... (145 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L247-L273` → after: `L1433-L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1433-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/368.js#L1433-L1562) · [Before (L247-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/368.js#L247-L273)

```diff
-       let {
-         leaderboard: Pw
-       } = ww;
-       const Uw = (0, ow.c)(),
-         Lw = (0, pw.f)((0, uw.b)()),
-         Kw = (0, jw.o)(),
-         [tw, ew] = (0, Fw.useState)((() => Mw(Kw))),
-         [Qw, hw] = (0, Fw.useState)(null);
-       return (0, Fw.useEffect)((() => {
-         null === Kw && (0, Dw.reportAnalyticsClick)({
-           id: "lobby_manage.open",
-           value: "menu_tab"
-         })
-       }), []), (0, Fw.useEffect)((() => {
-         null !== Kw && (ew((ww => (null === ww || void 0 === ww ? void 0 : ww.seq) === Kw.seq ? ww : Mw(Kw))), void 0 !== Kw.focusName && "players" === Kw.page ? hw({
-           name: Kw.focusName,
- ... (11 more removed lines; see GitHub link above)
+       return null == OO ? jD : Array.isArray(OO) ? OO : [OO]
+     }
+     var yD = function(OO) {
+       return OO[OO.Word = 0] = "Word", OO[OO.Space = 1] = "Space", OO[OO.Other = 2] = "Other", OO
+     }(yD || (yD = {}));
+     const iD = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
+     let YD;
+     try {
+       YD = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
+     } catch (MM) {}
+ 
+     function WD(OO) {
+       return DO => {
+         if (!/\S/.test(DO)) return yD.Space;
+         if (function(OO) {
+             if (YD) return YD.test(OO);
+ ... (114 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L275` → after: `L1564-L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1564-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/368.js#L1564-L2145) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/368.js#L275)

```diff
-       })
+       }
+       static create() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+           DO = kD.resolve(OO.extensions || [], new Map),
+           MO = OO.doc instanceof PO ? OO.doc : PO.of((OO.doc || "").split(DO.staticFacet(fD.lineSeparator) || yO)),
+           TO = OO.selection ? OO.selection instanceof cO ? OO.selection : cO.single(OO.selection.anchor, OO.selection.head) : cO.single(0);
+         return JO(TO, MO.length), DO.staticFacet(gD) || (TO = TO.asSingle()), new fD(DO, MO, TO, DO.dynamicSlots.map((() => null)), ((OO, DO) => DO.create(OO)), null)
+       }
+       get tabSize() {
+         return this.facet(fD.tabSize)
+       }
+       get lineBreak() {
+         return this.facet(fD.lineSeparator) || "\n"
+       }
+       get readOnly() {
+         return this.facet(XD)
+ ... (566 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/369.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/369.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c)

#### 1. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/369.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/369.js#L4-L6)

```diff
-   55379: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       default: () => DF
+   55554: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => TO
```

#### 2. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L8-L1429` → after: `L8-L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L8-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/369.js#L8-L1403) · [Before (L8-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/369.js#L8-L1429)

```diff
-     var Fw = Uw(55383),
-       Dw = Uw(55427),
-       uw = Uw(55431),
-       jw = Uw(76),
-       pw = Uw(97),
-       ow = Uw(55453),
-       Lw = Uw(55461),
-       Kw = Uw(7743),
-       tw = Uw(55469),
-       ew = Uw(2581),
-       Qw = Uw(55477),
-       hw = Uw(55495),
-       Ew = Uw.n(hw),
-       Zw = Uw(55439),
-       gw = Uw(55444),
-       Ww = Uw(1951),
- ... (1406 more removed lines; see GitHub link above)
+     const TO = String.raw`interface Map<K, V> {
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
+ ... (1380 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L1431-L1640` → after: `L1405-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L1405-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/369.js#L1405-L1413) · [Before (L1431-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/369.js#L1431-L1640)

```diff
-     class xU {
-       constructor() {
-         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((ww => {
-           for (const Fw of ww) {
-             var Pw, Uw;
-             if (Fw.isIntersecting) null === (Pw = this.observer) || void 0 === Pw || Pw.unobserve(Fw.target), null === (Uw = this.callbacks.get(Fw.target)) || void 0 === Uw || Uw()
-           }
-         })), this.whenVisible = (ww, Pw) => {
-           this.observer ? (this.callbacks.set(ww, Pw), this.observer.observe(ww)) : Pw()
-         }
-       }
-       disconnect() {
-         var ww;
-         null === (ww = this.observer) || void 0 === ww || ww.disconnect()
-       }
-     }
- ... (194 more removed lines; see GitHub link above)
+ }
+ 
+ interface ReadonlyArray<T> {
+     /**
+      * Is an object whose properties have the value 'true'
+      * when they will be absent when used in a 'with' statement.
+      */
+     readonly [Symbol.unscopables]: {
+         [K in keyof readonly any[]]?: boolean;
```

#### 4. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L1642-L2089` → after: `L1415-L7448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L1415-L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/369.js#L1415-L7448) · [Before (L1642-L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/369.js#L1642-L2089)

```diff
-     const UF = uw.j.define(),
-       FF = {
-         lineNumbers: !0,
-         tabSize: 4
-       };
- 
-     function DF(ww) {
-       let {
-         isLobbyCode: Pw,
-         code: Uw,
-         onChange: pw,
-         canEditCode: ew,
-         setTemporaryMessage: hw,
-         onEscape: dw,
-         showTooltips: Jw,
-         lightMode: Vw,
- ... (432 more removed lines; see GitHub link above)
+ }
+ 
+ interface Map<K, V> {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface Set<T> {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface JSON {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface Function {
+     /**
+ ... (6018 more added lines; see GitHub link above)
```
