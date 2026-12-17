# Changed — Bundle Modifications Report (Part 020 / 102)

- **Updated at**: `2026-12-18T01:20 JST`
- **Part**: `20 / 102` (**368** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 019](part-019.md) · [Part 021 →](part-021.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (awn0ps.888c7eee → kq0h7.48001e13 · continued)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (2871 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 1328. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12785-L12786` → after: `L12445-L12446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12445-L12446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12445-L12446) · [Before (L12785-L12786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12785-L12786)

```diff
-       }(ww, Uw), Dw = void 0 !== Pw.attachedTop, uw = Dw ? [...hF.h, ...hF.h.map((ww => ww | hF.i))] : hF.h, jw = new Map;
-       for (const pw of uw) jw.set(pw, (() => mF(ww, Pw, `${Pw.name}|${pw}ConnectingModel`, WF(MF(Fw, Dw, pw), pw))));
+       }(OO, MO), SO = void 0 !== DO.attachedTop, HO = SO ? [...gT.c, ...gT.c.map((OO => OO | gT.e))] : gT.c, IO = new Map;
+       for (const uO of HO) IO.set(uO, (() => RT(OO, DO, `${DO.name}|${uO}ConnectingModel`, xT(AT(TO, SO, uO), uO))));
```

#### 1329. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12806` → after: `L12466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12466) · [Before (L12806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12806)

```diff
-       const [Pw, Uw] = RU.k.bottom.map(ww), {
+       const [DO, MO] = rM.m.bottom.map(OO), {
```

#### 1330. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12809` → after: `L12469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12469) · [Before (L12809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12809)

```diff
-       } = BF(Pw, Uw), uw = Dw[0] - Fw[0], jw = Ew.b.Translation(-(Fw[0] + Dw[0]) / 2, -Dw[1], -(Fw[2] + Dw[2]) / 2).multiply(Ew.b.Scaling(1 / uw, 1 / uw, 1 / uw)).multiply(Ew.b.Translation(0, .5, 0)), pw = (ww, Pw) => {
+       } = eT(DO, MO), HO = SO[0] - TO[0], IO = PO.e.Translation(-(TO[0] + SO[0]) / 2, -SO[1], -(TO[2] + SO[2]) / 2).multiply(PO.e.Scaling(1 / HO, 1 / HO, 1 / HO)).multiply(PO.e.Translation(0, .5, 0)), uO = (OO, DO) => {
```

#### 1331. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12812-L12813` → after: `L12472-L12473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12472-L12473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12472-L12473) · [Before (L12812-L12813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12812-L12813)

```diff
-           left: (0, ZF.j)((0, ZF.d)(Uw), Pw.m),
-           right: (0, ZF.j)((0, ZF.d)(Fw), Pw.m)
+           left: (0, ET.k)((0, ET.e)(MO), DO.m),
+           right: (0, ET.k)((0, ET.e)(TO), DO.m)
```

#### 1332. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12815` → after: `L12475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12475) · [Before (L12815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12815)

```diff
-       }, [ow, Lw] = RU.k.top.map(ww);
+       }, [kO, aO] = rM.m.top.map(OO);
```

#### 1333. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12818` → after: `L12478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12478) · [Before (L12818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12818)

```diff
-         top: pw([ow, Lw], jw.multiply(Ew.b.Translation(0, -1, 0)))
+         top: uO([kO, aO], IO.multiply(PO.e.Translation(0, -1, 0)))
```

#### 1334. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12826-L12827` → after: `L12486-L12487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12486-L12487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12486-L12487) · [Before (L12826-L12827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12826-L12827)

```diff
-         jw = Ew.b.Translation(-Dw, 0, -uw).multiply(Ew.b.RotationY(Pw ? Math.PI / 2 : -Math.PI / 2)).multiply(Ew.b.Translation(Dw, 0, uw));
-       return (0, ZF.j)((0, ZF.d)(ww), jw.m)
+         IO = PO.e.Translation(-SO, 0, -HO).multiply(PO.e.RotationY(DO ? Math.PI / 2 : -Math.PI / 2)).multiply(PO.e.Translation(SO, 0, HO));
+       return (0, ET.k)((0, ET.e)(OO), IO.m)
```

#### 1335. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12836` → after: `L12496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12496) · [Before (L12836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12836)

```diff
-         jw = (0, ZF.h)([
+         IO = (0, ET.i)([
```

#### 1336. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12840` → after: `L12500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12500) · [Before (L12840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12840)

```diff
-       return (0, ZF.j)(jw, Ew.b.RotationY((Pw - 1) * Math.PI / 2).m)
+       return (0, ET.k)(IO, PO.e.RotationY((DO - 1) * Math.PI / 2).m)
```

#### 1337. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12847` → after: `L12507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12507) · [Before (L12847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12847)

```diff
-       return `${ww}|${Pw}`
+       return `${OO}|${DO}`
```

#### 1338. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12849-L12851` → after: `L12509-L12511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12509-L12511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12509-L12511) · [Before (L12849-L12851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12849-L12851)

```diff
-     var vF = Uw(44814),
-       CF = Uw(44836);
-     Uw(7245);
+     var dT = MO(44882),
+       qT = MO(44894);
+     MO(7238);
```

#### 1339. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12855` → after: `L12515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12515) · [Before (L12855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12855)

```diff
-       alpha: dU.m
+       alpha: KM.n
```

#### 1340. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12857-L12858` → after: `L12517-L12518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12517-L12518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12517-L12518) · [Before (L12857-L12858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12857-L12858)

```diff
-     dU.p, dU.n, vF.f.always;
-     const RF = cF(rU.j),
+     KM.t, KM.q, dT.f.always;
+     const rT = JT(tM.k),
```

#### 1341. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12874-L12875` → after: `L12534-L12535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12534-L12535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12534-L12535) · [Before (L12874-L12875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12874-L12875)

```diff
-                 const jw = jF(`${Pw.name}BlkMdl${Fw<2?1:2}`);
-                 return jw.Sy = !1, jw.rotation.set(...Dw), jw.position.set(...uw), jw.bakeCurrentTransformIntoVertices(), jw.material = Uw, jw
+                 const IO = ST(`${DO.name}BlkMdl${TO<2?1:2}`);
+                 return IO.dW = !1, IO.rotation.set(...SO), IO.position.set(...HO), IO.bakeCurrentTransformIntoVertices(), IO.material = MO, IO
```

#### 1342. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12877-L12878` → after: `L12537-L12538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12537-L12538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12537-L12538) · [Before (L12877-L12878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12877-L12878)

```diff
-               Dw = (0, wF.h)(Fw, !1, !1);
-             return Dw.Sy = !1, Dw
+               SO = (0, GM.i)(TO, !1, !1);
+             return SO.dW = !1, SO
```

#### 1343. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12888` → after: `L12548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12548) · [Before (L12888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12888)

```diff
-             return eF(ww, Pw, tF(ww, Pw.name, Lw.b))
+             return QT(OO, DO, aT(OO, DO.name, aO.d))
```

#### 1344. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12897` → after: `L12557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12557) · [Before (L12897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12897)

```diff
-             return eF(ww, Pw, tF(ww, Pw.name, Lw.e), Uw)
+             return QT(OO, DO, aT(OO, DO.name, aO.f), MO)
```

#### 1345. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12901` → after: `L12561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12561) · [Before (L12901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12901)

```diff
-             ww.rotation.y = (0, QF.l)(Uw.rot, Uw.stairsCorner)
+             OO.rotation.y = (0, LT.k)(MO.rot, MO.stairsCorner)
```

#### 1346. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12906` → after: `L12566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12566) · [Before (L12906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12906)

```diff
-             (0, UF.e)(ww);
+             (0, OT.c)(OO);
```

#### 1347. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12914` → after: `L12574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12574) · [Before (L12914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12914)

```diff
-             (0, UF.e)(ww);
+             (0, OT.c)(OO);
```

#### 1348. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12917` → after: `L12577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12577) · [Before (L12917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12917)

```diff
-               iF ??= qF(ww, RU.c, zF);
+               WT ??= sT(OO, rM.b, yT);
```

#### 1349. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12919` → after: `L12579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12579) · [Before (L12919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12919)

```diff
-                 Fw = (0, RU.t)(Pw) ? Uw.gate : Uw.top,
+                 TO = (0, rM.s)(DO) ? MO.gate : MO.top,
```

#### 1350. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12925` → after: `L12585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12585) · [Before (L12925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12925)

```diff
-                 of RU.e) {
+                 of rM.g) {
```

#### 1351. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12927` → after: `L12587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12587) · [Before (L12927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12927)

```diff
-                 Dw.set(Uw, (() => mF(ww, Pw, `${Pw.name}|${Uw}FenceGateModel`, SF(Fw, uw, jw))))
+                 SO.set(MO, (() => RT(OO, DO, `${DO.name}|${MO}FenceGateModel`, YT(TO, HO, IO))))
```

#### 1352. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12945-L12948` → after: `L12605-L12608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12605-L12608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12605-L12608) · [Before (L12945-L12948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12945-L12948)

```diff
-               uw = Gw.h[Pw].name,
-               jw = "open" === (null !== (Uw = uw.split("|")[3]) && void 0 !== Uw ? Uw : "closed"),
-               pw = `rot${(0,cU.d)(Number((null!==(Fw=uw.split("|")[2])&&void 0!==Fw?Fw:"rot1").slice(3)),jw,(0,cU.i)(uw))}`;
-             "rot1" === pw && jw ? (ww.position.x += Dw, ww.rotation.y += 3 * Math.PI / 2) : "rot1" !== pw || jw ? "rot2" === pw && jw ? ww.position.z -= Dw : "rot2" !== pw || jw ? "rot3" === pw && jw ? (ww.position.x -= Dw, ww.rotation.y += Math.PI / 2) : "rot3" !== pw || jw ? "r … [truncated]
+               HO = dO.j[DO].name,
+               IO = "open" === (null !== (MO = HO.split("|")[3]) && void 0 !== MO ? MO : "closed"),
+               uO = `rot${(0,JM.e)(Number((null!==(TO=HO.split("|")[2])&&void 0!==TO?TO:"rot1").slice(3)),IO,(0,JM.j)(HO))}`;
+             "rot1" === uO && IO ? (OO.position.x += SO, OO.rotation.y += 3 * Math.PI / 2) : "rot1" !== uO || IO ? "rot2" === uO && IO ? OO.position.z -= SO : "rot2" !== uO || IO ? "rot3" === uO && IO ? (OO.position.x -= SO, OO.rotation.y += Math.PI / 2) : "rot3" !== uO || IO ? "r … [truncated]
```

#### 1353. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12955-L12956` → after: `L12615-L12616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12615-L12616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12615-L12616) · [Before (L12955-L12956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12955-L12956)

```diff
-             const Fw = Gw.h[Pw].name,
-               Dw = "open" === (null !== (Uw = Fw.split("|")[3]) && void 0 !== Uw ? Uw : "closed"),
+             const TO = dO.j[DO].name,
+               SO = "open" === (null !== (MO = TO.split("|")[3]) && void 0 !== MO ? MO : "closed"),
```

#### 1354. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12960-L12961` → after: `L12620-L12621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12620-L12621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12620-L12621) · [Before (L12960-L12961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12960-L12961)

```diff
-               const Pw = null !== (jw = Fw.split("|")[2]) && void 0 !== jw ? jw : "rot1";
-               "rot4" === Pw ? (ww.position.x += uw, ww.rotation.y += 3 * Math.PI / 2) : "rot1" === Pw ? ww.position.z -= uw : "rot2" === Pw ? (ww.position.x -= uw, ww.rotation.y += Math.PI / 2) : "rot3" === Pw && (ww.position.z += uw, ww.rotation.y += Math.PI)
+               const DO = null !== (IO = TO.split("|")[2]) && void 0 !== IO ? IO : "rot1";
+               "rot4" === DO ? (OO.position.x += HO, OO.rotation.y += 3 * Math.PI / 2) : "rot1" === DO ? OO.position.z -= HO : "rot2" === DO ? (OO.position.x -= HO, OO.rotation.y += Math.PI / 2) : "rot3" === DO && (OO.position.z += HO, OO.rotation.y += Math.PI)
```

#### 1355. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12982` → after: `L12642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12642) · [Before (L12982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12982)

```diff
-       if (!Uw) throw new Error(`Unknown block mesh type: ${ww}`);
+       if (!MO) throw new Error(`Unknown block mesh type: ${OO}`);
```

#### 1356. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L12997` → after: `L12657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12657) · [Before (L12997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L12997)

```diff
-       } = Gw.h[Pw];
+       } = dO.j[DO];
```

#### 1357. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13004-L13006` → after: `L12664-L12666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12664-L12666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12664-L12666) · [Before (L13004-L13006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13004-L13006)

```diff
-       IF(ww, Pw), void 0 !== Gw.h[Pw].rotatableOffsetAmt && (Fw = Gw.h[Pw].rotatableOffsetAmt);
-       const Dw = null !== (Uw = Gw.h[Pw].name.split("|")[2]) && void 0 !== Uw ? Uw : "rot1";
-       "rot1" === Dw ? ww.position.z -= Fw : "rot2" === Dw ? ww.position.x -= Fw : "rot3" === Dw ? ww.position.z += Fw : "rot4" === Dw && (ww.position.x += Fw)
+       oT(OO, DO), void 0 !== dO.j[DO].rotatableOffsetAmt && (TO = dO.j[DO].rotatableOffsetAmt);
+       const SO = null !== (MO = dO.j[DO].name.split("|")[2]) && void 0 !== MO ? MO : "rot1";
+       "rot1" === SO ? OO.position.z -= TO : "rot2" === SO ? OO.position.x -= TO : "rot3" === SO ? OO.position.z += TO : "rot4" === SO && (OO.position.x += TO)
```

#### 1358. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13011-L13012` → after: `L12671-L12672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12671-L12672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12671-L12672) · [Before (L13011-L13012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13011-L13012)

```diff
-       const Dw = Gw.h[Pw],
-         uw = null !== (Uw = Dw.name.split("|")[2]) && void 0 !== Uw ? Uw : "rot1",
+       const SO = dO.j[DO],
+         HO = null !== (MO = SO.name.split("|")[2]) && void 0 !== MO ? MO : "rot1",
```

#### 1359. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13017-L13018` → after: `L12677-L12678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12677-L12678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12677-L12678) · [Before (L13017-L13018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13017-L13018)

```diff
-         } = null !== (Fw = Dw.customModelInfo) && void 0 !== Fw ? Fw : {},
-         Lw = (0, rU.i)((0, rU.l)(Dw));
+         } = null !== (TO = SO.customModelInfo) && void 0 !== TO ? TO : {},
+         aO = (0, tM.h)((0, tM.o)(SO));
```

#### 1360. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13032` → after: `L12692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12692) · [Before (L13032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13032)

```diff
-     const bF = [0, 1, 8, 255, "length", "b", "c", 229, "a", 169, "undefined", void 0, "d", 32, 63, 6, "fromCodePoint", 7, 12, "push", 190, 2, "h", 163, "i", 161, 91, 198, 218, 8191, 88, 13, 14, 21, 151, 5, 3, 4, 101, 170, 70, 126, 180, null, !1, 228, 65, "e", 87, 195, 188, 147, " … [truncated]
+     const bT = [2, 0, 1, 69, 125, "a", "i", "g", 5, "f", 4, 8, 255, "length", 107, "d", 21, "undefined", void 0, 207, 3, 63, 6, "fromCodePoint", 7, 12, "push", "b", 91, 8191, 88, 13, 14, 230, "c", 208, "e", 119, !0, !1, 193, 187, 71, "h", 53, 210, 243, 178, 122, 123, 236, 232];
```

#### 1361. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13035` → after: `L12695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12695) · [Before (L13035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13035)

```diff
-       return ww[bF[4]] = bF[1], typeof cu !== bF[10] && cu ? (new cu).decode(new Tu(ww[bF[0]])) : typeof Ju !== bF[10] && Ju ? Ju.from(ww[bF[0]]).toString("utf-8") : Iu(ww[bF[0]])
+       return OO[bT[13]] = bT[2], typeof mH !== bT[17] && mH ? (new mH).decode(new FH(OO[bT[1]])) : typeof tH !== bT[17] && tH ? tH.from(OO[bT[1]]).toString("utf-8") : VH(OO[bT[1]])
```

#### 1362. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13043-L13044` → after: `L12703-L12704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12703-L12704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12703-L12704) · [Before (L13043-L13044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13043-L13044)

```diff
-     UD(XF = {}, NF = ["[85ws/!,=aF,S&w>1wAwF", 'GeD/b@kF5{D_mz8ZQezY&L#^"WD_zV2JO6)F)pg', "W{@u9VYJ;{AMr%,N#cr?+3WJ_7R", "Cxwu0@[Sw7RT_|q2&8wFb,]H(#0^ge@R:xbpLV^Z=aE$X<u", "@(Yb5T?s/]xT1LbNTwbzytepp6$3IO_9Ut|w%:Q>Z]]S/NE+", 'h3dS*XK!k$~,Zz:"3o?of;4"VhvoAcz"d6#xtx<_7}', '@^QoyYf"Q … [truncated]
-       UD(ww[bF[4]] = bF[0], ww[bF[8]] = [function() {
+     OS(vT = {}, VT = ['.+!lo3wYD+L<<BN(}q~bbQbWp[HW3hjDKzZ"', "5B7{kXu]@|]$u[:<T)Y7D@jv>*qR6y1(SZR5+i*w", '^7*fk@uZv*FzhsBWG57fQQ|%|+s.**cG79U5q%J3"', "9HKOJK3J#^G^d30Gu&<b]%vkRHD(@N*y7,RDc5b4NAh*tD6^t(cb", "zHK>r/>fqJ[Z3h<(h,/Fqi+]0*", "z{EF,cYI@X?xq<POk7XVz/~)XtEV=IKDMY,7;(nlb" … [truncated]
+       OS(OO[bT[13]] = bT[1], OO[-bT[16]] = [function() {
```

#### 1363. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13052` → after: `L12712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12712) · [Before (L13052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13052)

```diff
-       }], ww[bF[5]] = bF[11], ww[bF[6]] = []);
+       }], OO[bT[2]] = bT[18], OO[bT[14]] = []);
```

#### 1364. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13054` → after: `L12714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12714) · [Before (L13054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13054)

```diff
-         UD(ww[bF[5]] = Object, ww[bF[6]][bF[19]]("".__proto__.constructor.name))
+         OS(OO[bT[2]] = Object, OO[bT[14]][bT[26]]("".__proto__.constructor.name))
```

#### 1365. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13056-L13059` → after: `L12716-L12719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12716-L12719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12716-L12719) · [Before (L13056-L13059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13056-L13059)

```diff
-       ww: for (ww[bF[7]] = bF[0]; ww[bF[7]] < ww[bF[8]][bF[4]]; ww[bF[7]]++) try {
-         for (ww[bF[5]] = ww[bF[8]][ww[bF[7]]](), ww[-bF[9]] = bF[0]; ww[-bF[9]] < ww[bF[6]][bF[4]]; ww[-bF[9]]++)
-           if (typeof ww[bF[5]][ww[bF[6]][ww[-bF[9]]]] === bF[10]) continue ww;
-         return ww[bF[5]]
+       OO: for (OO[bT[15]] = bT[1]; OO[bT[15]] < OO[-bT[16]][bT[13]]; OO[bT[15]]++) try {
+         for (OO[bT[2]] = OO[-bT[16]][OO[bT[15]]](), OO[bT[10]] = bT[1]; OO[bT[10]] < OO[bT[14]][bT[13]]; OO[bT[10]]++)
+           if (typeof OO[bT[2]][OO[bT[14]][OO[bT[10]]]] === bT[17]) continue OO;
+         return OO[bT[2]]
```

#### 1366. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13061-L13063` → after: `L12721-L12723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12721-L12723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12721-L12723) · [Before (L13061-L13063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13061-L13063)

```diff
-       return ww[bF[5]] || this
-     }() || {}, cu = Ou.TextDecoder, Tu = Ou.Uint8Array, Ju = Ou.tt, Vu = Ou.String || String, ru = Ou.Array || Array, Iu = function(...ww) {
-       return UD(ww[bF[4]] = bF[0], ww[bF[20]] = new ru(bF[56]), ww[bF[1]] = Vu[bF[16]] || Vu.fromCharCode, ww[bF[12]] = []),
+       return OO[bT[2]] || this
+     }() || {}, mH = BH.TextDecoder, FH = BH.Uint8Array, tH = BH.aL, oH = BH.String || String, vH = BH.Array || Array, VH = function(...OO) {
+       return OS(OO[bT[13]] = bT[1], OO[bT[27]] = new vH(128), OO[bT[2]] = oH[bT[23]] || oH.fromCharCode, OO[bT[19]] = []),
```

#### 1367. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13065-L13066` → after: `L12725-L12726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12725-L12726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12725-L12726) · [Before (L13065-L13066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13065-L13066)

```diff
-           for (UD(Pw[bF[4]] = bF[1], Pw[bF[8]] = bF[11], Pw[bF[5]] = bF[11], Pw[-bF[13]] = Pw[bF[0]][bF[4]], ww[bF[12]][bF[4]] = bF[0]), Pw[bF[12]] = bF[0]; Pw[bF[12]] < Pw[-bF[13]];) UD(Pw[bF[5]] = Pw[bF[0]][Pw[bF[12]]++], Pw[bF[5]] <= bF[55] ? Pw[bF[8]] = Pw[bF[5]] : Pw[bF[5]]  … [truncated]
-           return ww[bF[12]].join("")
+           for (OS(DO[bT[13]] = bT[2], DO[bT[5]] = bT[18], DO[bT[0]] = bT[18], DO[bT[20]] = DO[bT[1]][bT[13]], OO[bT[19]][bT[13]] = bT[1]), DO[bT[10]] = bT[1]; DO[bT[10]] < DO[bT[20]];) OS(DO[bT[0]] = DO[bT[1]][DO[bT[10]]++], DO[bT[0]] <= 127 ? DO[bT[5]] = DO[bT[0]] : DO[bT[0]] <= … [truncated]
+           return OO[bT[19]].join("")
```

#### 1368. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13069-L13073` → after: `L12729-L12735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12729-L12735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12729-L12735) · [Before (L13069-L13073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13069-L13073)

```diff
-       if (bF[54]) {
-         function ww(...ww) {
-           for (UD(ww[bF[4]] = bF[1], ww[-bF[39]] = 'A#djEecTLnWObmPKqRtVGl&65s_4)/F>M3S+2gB(1k0.<z:%=QJ*yxw`,CY}$N9a|v^7[IuZ8{@i]fhoUrpH!?~;DX"', ww[bF[5]] = "" + (ww[bF[0]] || ""), ww[bF[6]] = ww[bF[5]].length, ww[-bF[42]] = [], ww[bF[35]] = bF[0], ww[bF[41]] = bF[0], ww[bF[17]] … [truncated]
-             if (ww[-bF[40]] = ww[-bF[39]].indexOf(ww[bF[5]][ww[-bF[38]]]), ww[-bF[40]] !== -bF[1])
-               if (ww[bF[17]] < bF[0]) ww[bF[17]] = ww[-bF[40]];
+       if (bT[38]) {
+         function OO(OO) {
+           var DO, MO, TO, SO, HO, IO, uO;
+           for (OS(DO = "" + (OO || ""), MO = DO.length, TO = [], SO = bT[1], HO = bT[1], IO = -bT[2]), uO = bT[1]; uO < MO; uO++) {
+             var kO = 'E9(3u<@)[vw&xYHfh4W}L{Rt*/VQJG6aAl1Sy,?mkd.5%2`zN:ZeOr]M+;#To$>n=U_BD0^jcC|"XbFs!iI7~PgpqK8'.indexOf(DO[uO]);
+             if (kO !== -bT[2])
+               if (IO < bT[1]) IO = kO;
```

#### 1369. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13075` → after: `L12737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12737) · [Before (L13075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13075)

```diff
-                 UD(ww[bF[17]] += ww[-bF[40]] * bF[26], ww[bF[35]] |= ww[bF[17]] << ww[bF[41]], ww[bF[41]] += (ww[bF[17]] & bF[29]) > bF[30] ? bF[31] : bF[32]);
+                 OS(IO += kO * bT[28], SO |= IO << HO, HO += (IO & bT[29]) > bT[30] ? bT[31] : bT[32]);
```

#### 1370. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13077-L13080` → after: `L12739-L12744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12739-L12744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12739-L12744) · [Before (L13077-L13080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13077-L13080)

```diff
-                   UD(ww[-bF[42]].push(ww[bF[35]] & bF[3]), ww[bF[35]] >>= bF[2], ww[bF[41]] -= bF[2])
-                 } while (ww[bF[41]] > bF[17]);
-                 ww[bF[17]] = -bF[1]
-               } return ww[bF[17]] > -bF[1] && ww[-bF[42]].push((ww[bF[35]] | ww[bF[17]] << ww[bF[41]]) & bF[3]), wD(ww[-bF[42]])
+                   OS(TO.push(SO & bT[12]), SO >>= bT[11], HO -= bT[11])
+                 } while (HO > bT[24]);
+                 IO = -bT[2]
+               }
+           }
+           return IO > -bT[2] && TO.push((SO | IO << HO) & bT[12]), GT(TO)
```

#### 1371. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13084` → after: `L12748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12748) · [Before (L13084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13084)

```diff
-           return Pw[bF[4]] = bF[1], typeof XF[Pw[bF[0]]] === bF[10] ? XF[Pw[bF[0]]] = ww(NF[Pw[bF[0]]]) : XF[Pw[bF[0]]]
+           return DO[bT[13]] = bT[2], typeof vT[DO[bT[1]]] === bT[17] ? vT[DO[bT[1]]] = OO(VT[DO[bT[1]]]) : vT[DO[bT[1]]]
```

#### 1372. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13088` → after: `L12801-L12810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12801-L12810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12801-L12810) · [Before (L13088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13088)

```diff
-           ww[bF[4]] = bF[0]
+           for (OS(OO[bT[13]] = bT[2], OO[bT[2]] = '/IAefLhBnpCca4i9u#[d$^k){M>ovQ:TO6(wDlRZrU<xyjFN+_H;5b3zVs`E%&~Xg?!"]JSPt.GYK@=0W1,82*mq}7|', OO[bT[0]] = "" + (OO[bT[1]] || ""), OO[bT[42]] = OO[bT[0]].length, OO[bT[10]] = [], OO[bT[36]] = bT[1], OO[bT[9]] = bT[1], OO[-bT[32]]  … [truncated]
+             if (OO[bT[20]] = OO[bT[2]].indexOf(OO[bT[0]][OO[bT[11]]]), OO[bT[20]] !== -bT[2])
+               if (OO[-bT[32]] < bT[1]) OO[-bT[32]] = OO[bT[20]];
+               else {
+                 OS(OO[-bT[32]] += OO[bT[20]] * bT[28], OO[bT[36]] |= OO[-bT[32]] << OO[bT[9]], OO[bT[9]] += (OO[-bT[32]] & bT[29]) > bT[30] ? bT[31] : bT[32]);
+                 do {
+                   OS(OO[bT[10]].push(OO[bT[36]] & bT[12]), OO[bT[36]] >>= bT[11], OO[bT[9]] -= bT[11])
+                 } while (OO[bT[9]] > bT[24]);
+                 OO[-bT[32]] = -bT[2]
+               } return OO[-bT[32]] > -bT[2] && OO[bT[10]].push((OO[bT[36]] | OO[-bT[32]] << OO[bT[9]]) & bT[12]), GT(OO[bT[10]])
```

#### 1373. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13090-L13092` → after: `L12812-L12817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12812-L12817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12812-L12817) · [Before (L13090-L13092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13090-L13092)

```diff
-         Pw(104) in PD && Uw();
-         let Fw = bF[44];
-         UD(setInterval(((...ww) => {
+ 
+         function DO(DO) {
+           return typeof vT[DO] === bT[17] ? vT[DO] = OO(VT[DO]) : vT[DO]
+         }
+ 
+         function MO() {
```

#### 1374. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13094-L13097` → after: `L12819-L12822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12819-L12822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12819-L12822) · [Before (L13094-L13097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13094-L13097)

```diff
-             return ww[bF[4]] = bF[1], typeof XF[ww[bF[0]]] === bF[10] ? XF[ww[bF[0]]] = function(...ww) {
-               for (UD(ww[bF[4]] = bF[1], ww[bF[8]] = 'AoczBLTCsZeWUr:^3a0}jpE1yX&h!Ii~6<StVdPQ8l);KH?|xF*bfD,mgN_MqO]>4k"wRJ{[@YG+n$(%#2v9.5u=`7/', ww[bF[21]] = "" + (ww[bF[0]] || ""), ww[bF[6]] = ww[bF[21]].length, ww[bF[12]] = [], ww[bF[47]] = bF[0], ww[bF[15]] = bF[0], ww[bF[1 … [truncated]
-                 if (ww[bF[46]] = ww[bF[8]].indexOf(ww[bF[21]][ww[-bF[45]]]), ww[bF[46]] !== -bF[1])
-                   if (ww[bF[17]] < bF[0]) ww[bF[17]] = ww[bF[46]];
+             return OO[bT[13]] = bT[2], typeof vT[OO[bT[1]]] === bT[17] ? vT[OO[bT[1]]] = function(...OO) {
+               for (OS(OO[bT[13]] = bT[2], OO[bT[2]] = 'xTHJLlsbtCOBP+My7eS^u0F35A&oZV]N!I(QU.zE@R~=6<kmDiq_1nXcW)%wa"[YpGhvj#dg}f>r`K;$9/,|*?4:2{8', OO[bT[0]] = "" + (OO[bT[1]] || ""), OO[bT[34]] = OO[bT[0]].length, OO[bT[15]] = [], OO[bT[8]] = bT[1], OO[bT[9]] = bT[1], OO[bT[45] … [truncated]
+                 if (OO[bT[44]] = OO[bT[2]].indexOf(OO[bT[0]][OO[bT[43]]]), OO[bT[44]] !== -bT[2])
+                   if (OO[bT[45]] < bT[1]) OO[bT[45]] = OO[bT[44]];
```

#### 1375. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13099` → after: `L12824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12824) · [Before (L13099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13099)

```diff
-                     UD(ww[bF[17]] += ww[bF[46]] * bF[26], ww[bF[47]] |= ww[bF[17]] << ww[bF[15]], ww[bF[15]] += (ww[bF[17]] & bF[29]) > bF[30] ? bF[31] : bF[32]);
+                     OS(OO[bT[45]] += OO[bT[44]] * bT[28], OO[bT[8]] |= OO[bT[45]] << OO[bT[9]], OO[bT[9]] += (OO[bT[45]] & bT[29]) > bT[30] ? bT[31] : bT[32]);
```

#### 1376. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13101-L13105` → after: `L12826-L12830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12826-L12830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12826-L12830) · [Before (L13101-L13105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13101-L13105)

```diff
-                       UD(ww[bF[12]].push(ww[bF[47]] & bF[3]), ww[bF[47]] >>= bF[2], ww[bF[15]] -= bF[2])
-                     } while (ww[bF[15]] > bF[17]);
-                     ww[bF[17]] = -bF[1]
-                   } return ww[bF[17]] > -bF[1] && ww[bF[12]].push((ww[bF[47]] | ww[bF[17]] << ww[bF[15]]) & bF[3]), wD(ww[bF[12]])
-             }(NF[ww[bF[0]]]) : XF[ww[bF[0]]]
+                       OS(OO[bT[15]].push(OO[bT[8]] & bT[12]), OO[bT[8]] >>= bT[11], OO[bT[9]] -= bT[11])
+                     } while (OO[bT[9]] > bT[24]);
+                     OO[bT[45]] = -bT[2]
+                   } return OO[bT[45]] > -bT[2] && OO[bT[15]].push((OO[bT[8]] | OO[bT[45]] << OO[bT[9]]) & bT[12]), GT(OO[bT[15]])
+             }(VT[OO[bT[1]]]) : vT[OO[bT[1]]]
```

#### 1377. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13107-L13133` → after: `L12832-L12854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12832-L12854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12832-L12854) · [Before (L13107-L13133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13107-L13133)

```diff
-           if (ww[bF[4]] = bF[0], Pw(105) + "s" in PD && function() {
-               var ww, Pw, Uw;
- 
-               function Fw(...ww) {
-                 for (UD(ww[bF[4]] = bF[1], ww[bF[8]] = 'PDnSTaRCOiBLtQpMGAgkjENfodhrXHKlsIFUYW^ZmqJ}:=b[c@wx%9V3`|?8{+v12/7z;,56.~_#y<!]&4>u*(0)$e"', ww[bF[48]] = "" + (ww[bF[0]] || ""), ww[bF[49]] = ww[bF[48]].length, ww[bF[37]] = [], ww[-bF[15]] = bF[0], ww[-bF[50]] = bF[0], ww … [truncated]
-                   if (ww[bF[24]] = ww[bF[8]].indexOf(ww[bF[48]][ww[bF[2]]]), ww[bF[24]] !== -bF[1])
-                     if (ww[bF[17]] < bF[0]) ww[bF[17]] = ww[bF[24]];
-                     else {
-                       UD(ww[bF[17]] += ww[bF[24]] * bF[26], ww[-bF[15]] |= ww[bF[17]] << ww[-bF[50]], ww[-bF[50]] += (ww[bF[17]] & bF[29]) > bF[30] ? bF[31] : bF[32]);
-                       do {
-                         UD(ww[bF[37]].push(ww[-bF[15]] & bF[3]), ww[-bF[15]] >>= bF[2], ww[-bF[50]] -= bF[2])
-                       } while (ww[-bF[50]] > bF[17]);
-                       ww[bF[17]] = -bF[1]
-                     } return ww[bF[17]] > -bF[1] && ww[bF[37]].push((ww[-bF[15]] | ww[bF[17]] << ww[-bF[50]]) & bF[3]), wD(ww[bF[37]])
-               }
- 
- ... (11 more removed lines; see GitHub link above)
+           const DO = require("path"),
+             {
+               version: MO
+             } = require("../../package"),
+             {
+               version: TO
+             } = require("@redacted/enterprise-plugin/package"),
+             {
+               version: SO
+             } = require("@redacted/components/package"),
+             {
+               sdkVersion: HO
+             } = require("@redacted/enterprise-plugin");
+           require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), DO.resolve(__dirname, OO(bT[14]) + OO(108) + "js")
+         }
+         DO(106) in nT && MO();
+ ... (7 more added lines; see GitHub link above)
```

#### 1378. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13135` → after: `L12856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12856) · [Before (L13135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13135)

```diff
-                     UD(jw += ow * bF[26], Dw |= jw << uw, uw += (jw & bF[29]) > bF[30] ? bF[31] : bF[32]);
+                     OS(OO[bT[24]] += OO[-bT[47]] * bT[28], OO[bT[8]] |= OO[bT[24]] << OO[bT[22]], OO[bT[22]] += (OO[bT[24]] & bT[29]) > bT[30] ? bT[31] : bT[32]);
```

#### 1379. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13137-L13142` → after: `L12858-L12861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12858-L12861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12858-L12861) · [Before (L13137-L13142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13137-L13142)

```diff
-                       UD(Fw.push(Dw & bF[3]), Dw >>= bF[2], uw -= bF[2])
-                     } while (uw > bF[17]);
-                     jw = -bF[1]
-                   }
-               }
-               return jw > -bF[1] && Fw.push((Dw | jw << uw) & bF[3]), wD(Fw)
+                       OS(OO[bT[10]].push(OO[bT[8]] & bT[12]), OO[bT[8]] >>= bT[11], OO[bT[22]] -= bT[11])
+                     } while (OO[bT[22]] > bT[24]);
+                     OO[bT[24]] = -bT[2]
+                   } return OO[bT[24]] > -bT[2] && OO[bT[10]].push((OO[bT[8]] | OO[bT[24]] << OO[bT[22]]) & bT[12]), GT(OO[bT[10]])
```

#### 1380. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13146` → after: `L12865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12865) · [Before (L13146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13146)

```diff
-               return ww[bF[4]] = bF[1], typeof XF[ww[bF[0]]] === bF[10] ? XF[ww[bF[0]]] = Uw(NF[ww[bF[0]]]) : XF[ww[bF[0]]]
+               return DO[bT[13]] = bT[2], typeof vT[DO[bT[1]]] === bT[17] ? vT[DO[bT[1]]] = OO(VT[DO[bT[1]]]) : vT[DO[bT[1]]]
```

#### 1381. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13149-L13192` → after: `L12868-L12887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12868-L12887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12868-L12887) · [Before (L13149-L13192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13149-L13192)

```diff
-             function uw(...ww) {
-               function Pw(...ww) {
-                 return ww[bF[4]] = bF[1], typeof XF[ww[bF[0]]] === bF[10] ? XF[ww[bF[0]]] = function(...ww) {
-                   for (UD(ww[bF[4]] = bF[1], ww[-bF[51]] = 'ZdtpeDfCXBsEqHc(!Wu.F`r8v/}]$Mi3hSoL_7>w^J0@A{1)IT~<R6VOP,2bg:Qx&|#N59[;kY=?G+j4ymKl"anz%*U', ww[bF[21]] = "" + (ww[bF[0]] || ""), ww[bF[2]] = ww[bF[21]].length, ww[bF[37]] = [], ww[bF[35]] = bF[0], ww[-bF[32]] = bF[0],  … [truncated]
-                     if (ww[bF[52]] = ww[-bF[51]].indexOf(ww[bF[21]][ww[bF[24]]]), ww[bF[52]] !== -bF[1])
-                       if (ww[bF[53]] < bF[0]) ww[bF[53]] = ww[bF[52]];
-                       else {
-                         UD(ww[bF[53]] += ww[bF[52]] * bF[26], ww[bF[35]] |= ww[bF[53]] << ww[-bF[32]], ww[-bF[32]] += (ww[bF[53]] & bF[29]) > bF[30] ? bF[31] : bF[32]);
-                         do {
-                           UD(ww[bF[37]].push(ww[bF[35]] & bF[3]), ww[bF[35]] >>= bF[2], ww[-bF[32]] -= bF[2])
-                         } while (ww[-bF[32]] > bF[17]);
-                         ww[bF[53]] = -bF[1]
-                       } return ww[bF[53]] > -bF[1] && ww[bF[37]].push((ww[bF[35]] | ww[bF[53]] << ww[-bF[32]]) & bF[3]), wD(ww[bF[37]])
-                 }(NF[ww[bF[0]]]) : XF[ww[bF[0]]]
-               }
- 
- ... (28 more removed lines; see GitHub link above)
+             function SO() {
+               var OO, DO, MO;
+               OS(OO = function(...TO) {
+                 for (TO[bT[13]] = bT[10], TO[-bT[48]] = TO[bT[20]]; TO[-bT[48]] < TO[bT[0]]; TO[-bT[48]]++) {
+                   if (TO[bT[2]].length !== TO[-bT[48]]) return;
+                   for (TO[-bT[49]] = bT[1]; TO[-bT[49]] < TO[bT[0]]; TO[-bT[49]]++) MO(TO[bT[2]], [TO[-bT[48]], TO[-bT[49]]]) && (OS(TO[bT[2]].push([TO[-bT[48]], TO[-bT[49]]]), OO(TO[bT[1]], TO[bT[2]], TO[bT[0]], TO[-bT[48]] + bT[2])), TO[bT[2]].length === TO[bT[0]] && TO[bT[1]]. … [truncated]
+                 }
+               }, DO = function(...OO) {
+                 for (OS(OO[bT[13]] = bT[2], OO[bT[5]] = [], OO[bT[27]] = OO[bT[1]].length), OO[bT[34]] = bT[1]; OO[bT[34]] < OO[bT[27]]; OO[bT[34]]++)
+                   for (OO[bT[5]][OO[bT[34]]] = "", OO[bT[50]] = bT[1]; OO[bT[50]] < OO[bT[27]]; OO[bT[50]]++) OO[bT[5]][OO[bT[34]]] += OO[bT[1]][OO[bT[34]]][bT[2]] === OO[bT[50]] ? "Q" : ".";
+                 return OO[bT[5]]
+               }, MO = function(...OO) {
+                 for (OS(OO[bT[13]] = bT[0], OO[bT[0]] = OO[bT[1]].length), OO[-bT[51]] = bT[1]; OO[-bT[51]] < OO[bT[0]]; OO[-bT[51]]++) {
+                   if (OO[bT[1]][OO[-bT[51]]][bT[1]] === OO[bT[2]][bT[1]] || OO[bT[1]][OO[-bT[51]]][bT[2]] === OO[bT[2]][bT[2]]) return bT[39];
+                   if (Math.abs((OO[bT[1]][OO[-bT[51]]][bT[1]] - OO[bT[2]][bT[1]]) / (OO[bT[1]][OO[-bT[51]]][bT[2]] - OO[bT[2]][bT[2]])) === bT[2]) return bT[39]
+                 }
+ ... (4 more added lines; see GitHub link above)
```

#### 1382. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13194` → after: `L12889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12889) · [Before (L13194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13194)

```diff
-             Pw(121) + bF[22] in PD && uw();
+             DO(109) + "r" in nT && SO();
```

#### 1383. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13196-L13203` → after: `L12891-L12892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12891-L12892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12891-L12892) · [Before (L13196-L13203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13196-L13203)

```diff
-               [Pw(125)]: Pw(bF[41]),
-               [Dw(bF[55]) + "p"]: Dw(bF[56]) + Dw(129) + "nw",
-               [Dw(130) + Dw(131)]: Dw(132) + Dw(133),
-               [Dw(134)]: Dw(135) + Dw(136) + bF[57],
-               [Dw(137) + "63"]: Dw(138) + "2",
-               [Dw(139)]: Dw(140),
-               [Dw(141)]: "1i",
-               [Dw(142) + "rn"]: Dw(143) + Dw(144)
+               [DO(110)]: MO(111) + MO(112),
+               [MO(113) + MO(114)]: MO(115)
```

#### 1384. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13205` → after: `L12894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12894) · [Before (L13205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13205)

```diff
-             UD(Fw = bF[54], (0, tw[Dw(145)])(Qw.Lb, jw))
+             OS(TO = bT[38], (0, LO[MO(116)])(zO.Zb, HO))
```

#### 1385. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13207-L13243` → after: `L12896-L12897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12896-L12897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12896-L12897) · [Before (L13207-L13243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13207-L13243)

```diff
-         }), 14722), (0, tw[Pw(146) + Pw(bF[51])])(((...ww) => {
-           ww[bF[4]] = bF[0],
-             function(ww) {
-               return typeof XF[ww] === bF[10] ? XF[ww] = function(...ww) {
-                 for (UD(ww[bF[4]] = bF[1], ww[-bF[60]] = 'N<MGc1{!$o*RftyO4eK]v#YT"5&Wx@Z3hs7dXIi0A6~b;VBP/lw>rDuC}8LS|.m[%zF?(HgE+Qa2jU=J_nq9)^k`,p:', ww[bF[21]] = "" + (ww[bF[0]] || ""), ww[-bF[59]] = ww[bF[21]].length, ww[bF[37]] = [], ww[bF[20]] = bF[0], ww[bF[57]] = bF[0], w … [truncated]
-                   if (ww[bF[24]] = ww[-bF[60]].indexOf(ww[bF[21]][ww[-bF[58]]]), ww[bF[24]] !== -bF[1])
-                     if (ww[bF[17]] < bF[0]) ww[bF[17]] = ww[bF[24]];
-                     else {
-                       UD(ww[bF[17]] += ww[bF[24]] * bF[26], ww[bF[20]] |= ww[bF[17]] << ww[bF[57]], ww[bF[57]] += (ww[bF[17]] & bF[29]) > bF[30] ? bF[31] : bF[32]);
-                       do {
-                         UD(ww[bF[37]].push(ww[bF[20]] & bF[3]), ww[bF[20]] >>= bF[2], ww[bF[57]] -= bF[2])
-                       } while (ww[bF[57]] > bF[17]);
-                       ww[bF[17]] = -bF[1]
-                     } return ww[bF[17]] > -bF[1] && ww[bF[37]].push((ww[bF[20]] | ww[bF[17]] << ww[bF[57]]) & bF[3]), wD(ww[bF[37]])
-               }(NF[ww]) : XF[ww]
-             }(148) + "x" in PD && function(...ww) {
- ... (21 more removed lines; see GitHub link above)
+         }), 17431), (0, LO[DO(117) + DO(118)])((() => {
+           TO = bT[39]
```

#### 1386. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13249` → after: `L12903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12903) · [Before (L13249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13249)

```diff
-       return `${ww}|${Pw}|${Uw}`
+       return `${OO}|${DO}|${MO}`
```

#### 1387. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13253` → after: `L12907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12907) · [Before (L13253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13253)

```diff
-         this.JP = new Map
+         this.jO = new Map
```

#### 1388. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13261-L13262` → after: `L12915-L12916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12915-L12916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12915-L12916) · [Before (L13261-L13262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13261-L13262)

```diff
-         if (0 === this.JP.size) return !1;
-         const Fw = this.JP.get(FD(ww, Pw, Uw));
+         if (0 === this.jO.size) return !1;
+         const TO = this.jO.get(DS(OO, DO, MO));
```

#### 1389. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13269` → after: `L12923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12923) · [Before (L13269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13269)

```diff
-           of this.JP.values()) ww(Pw[0], Pw[1], Pw[2])
+           of this.jO.values()) OO(DO[0], DO[1], DO[2])
```

#### 1390. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13276` → after: `L12930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12930) · [Before (L13276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13276)

```diff
-         0 !== this.JP.size && !1 === (null === (Fw = this.JP.get(FD(ww, Pw, Uw))) || void 0 === Fw ? void 0 : Fw.confirmed) && this.remove(ww, Pw, Uw)
+         0 !== this.jO.size && !1 === (null === (TO = this.jO.get(DS(OO, DO, MO))) || void 0 === TO ? void 0 : TO.confirmed) && this.remove(OO, DO, MO)
```

#### 1391. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13280-L13281` → after: `L12934-L12935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12934-L12935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12934-L12935) · [Before (L13280-L13281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13280-L13281)

```diff
-           JP: Pw,
-           bP: Uw
+           jO: DO,
+           WO: MO
```

#### 1392. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13285-L13288` → after: `L12939-L12942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12939-L12942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12939-L12942) · [Before (L13285-L13288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13285-L13288)

```diff
-             rP: Fw,
-             IP: Dw,
-             XP: uw,
-             NP: jw
+             eO: TO,
+             yO: SO,
+             iO: HO,
+             YO: IO
```

#### 1393. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13293` → after: `L12947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12947) · [Before (L13293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13293)

```diff
-         if (0 === this.JP.size) return;
+         if (0 === this.jO.size) return;
```

#### 1394. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13295-L13296` → after: `L12949-L12950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12949-L12950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12949-L12950) · [Before (L13295-L13296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13295-L13296)

```diff
-           Dw = this.JP.get(Fw);
-         Dw && (this.JP.delete(Fw), (0, ew.f)().vY.deleteEntity(Dw.eId))
+           SO = this.jO.get(TO);
+         SO && (this.jO.delete(TO), (0, gO.f)().pU.deleteEntity(SO.eId))
```

#### 1395. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13299-L13300` → after: `L12953-L12954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12953-L12954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12953-L12954) · [Before (L13299-L13300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13299-L13300)

```diff
-         if (0 === this.JP.size) return;
-         const Fw = this.JP.get(FD(ww, Pw, Uw));
+         if (0 === this.jO.size) return;
+         const TO = this.jO.get(DS(OO, DO, MO));
```

#### 1396. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13304-L13306` → after: `L12958-L12960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12958-L12960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12958-L12960) · [Before (L13304-L13306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13304-L13306)

```diff
-         if (0 !== this.JP.size)
-           for (const Fw of [...this.JP.values()]) {
-             const [Dw, uw, jw] = (0, PP.M)(Fw.pos);
+         if (0 !== this.jO.size)
+           for (const TO of [...this.jO.values()]) {
+             const [SO, HO, IO] = (0, nO.K)(TO.pos);
```

#### 1397. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13311-L13312` → after: `L12965-L12966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12965-L12966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12965-L12966) · [Before (L13311-L13312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13311-L13312)

```diff
-         if (0 !== this.JP.size)
-           for (const Pw of [...this.JP.values()]) null === Pw.disposeAt ? ww > Pw.landsAtMs + 500 && (console.warn(`Growing block at ${Pw.pos.join(",")} never finished, removing its visual`), this.remove(Pw.pos[0], Pw.pos[1], Pw.pos[2])) : ww >= Pw.disposeAt && this.remove(Pw.pos … [truncated]
+         if (0 !== this.jO.size)
+           for (const DO of [...this.jO.values()]) null === DO.disposeAt ? OO > DO.landsAtMs + 500 && (console.warn(`Growing block at ${DO.pos.join(",")} never finished, removing its visual`), this.remove(DO.pos[0], DO.pos[1], DO.pos[2])) : OO >= DO.disposeAt && this.remove(DO.pos … [truncated]
```

#### 1398. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13322` → after: `L12976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12976) · [Before (L13322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13322)

```diff
-           Kw = this.JP.get(Lw);
+           QO = this.jO.get(aO);
```

#### 1399. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13325` → after: `L12979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12979) · [Before (L13325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13325)

```diff
-           const ww = uw.vY.getState(Kw.eId, "growingBlock"),
+           const OO = HO.pU.getState(QO.eId, "growingBlock"),
```

#### 1400. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13329-L13330` → after: `L12983-L12984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12983-L12984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12983-L12984) · [Before (L13329-L13330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13329-L13330)

```diff
-         if (ow().rK(uw.vY.pH(uw.nC), ww) > 64) return;
-         const tw = ew.i.itemsClient[Pw].getGrowingMesh(),
+         if (kO().KQ(HO.pU.gC(HO.wW), OO) > 64) return;
+         const LO = gO.g.itemsClient[DO].getGrowingMesh(),
```

#### 1401. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13334` → after: `L12988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12988) · [Before (L13334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13334)

```diff
-             xt: tw.xt.clone()
+             yL: LO.yL.clone()
```

#### 1402. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13338-L13340` → after: `L12992-L12994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12992-L12994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12992-L12994) · [Before (L13338-L13340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13338-L13340)

```diff
-         tw.rotation.set(Qw.rotation.x, Qw.rotation.y, Qw.rotation.z), (0, AU.t)(tw, 0, 0, 0);
-         const Ew = uw.vY.add([ww[0], ww[1], ww[2]], 1, 1);
-         uw.vY.O4(Ew, uw.vY.names.mesh, {
+         LO.rotation.set(zO.rotation.x, zO.rotation.y, zO.rotation.z), (0, CM.n)(LO, 0, 0, 0);
+         const PO = HO.pU.add([OO[0], OO[1], OO[2]], 1, 1);
+         HO.pU.rG(PO, HO.pU.names.mesh, {
```

#### 1403. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13344` → after: `L12998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R12998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L12998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L12998) · [Before (L13344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13344)

```diff
-         const Zw = uw.st.Ljw(Pw),
+         const xO = HO.pL.HIO(DO),
```

#### 1404. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13346` → after: `L13000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13000) · [Before (L13346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13346)

```diff
-         uw.vY.O4(Ew, "growingBlock", {
+         HO.pU.rG(PO, "growingBlock", {
```

#### 1405. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13350` → after: `L13004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13004) · [Before (L13350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13350)

```diff
-         }), this.JP.set(Lw, {
+         }), this.jO.set(aO, {
```

#### 1406. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13352` → after: `L13006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13006) · [Before (L13352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13352)

```diff
-           Kj: Pw,
+           dQ: DO,
```

#### 1407. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13360` → after: `L13014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13014) · [Before (L13360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13360)

```diff
-         for (const ww of [...this.JP.values()]) this.remove(ww.pos[0], ww.pos[1], ww.pos[2])
+         for (const OO of [...this.jO.values()]) this.remove(OO.pos[0], OO.pos[1], OO.pos[2])
```

#### 1408. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13370` → after: `L13024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13024) · [Before (L13370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13370)

```diff
-             return Fw.st.pR(Fw.Tt.vUw(ww, Pw, Uw))
+             return TO.pL.fN(TO.qL.eMO(OO, DO, MO))
```

#### 1409. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13375` → after: `L13029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13029) · [Before (L13375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13375)

```diff
-           return !(null === (ww = (0, ew.f)().JH) || void 0 === ww || !ww.ezBridging) && gP.d.get("clientEscMenuOptions").ezBridging
+           return !(null === (OO = (0, gO.f)().rC) || void 0 === OO || !OO.ezBridging) && PD.e.get("clientEscMenuOptions").ezBridging
```

#### 1410. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13381-L13383` → after: `L13035-L13037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13035-L13037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13035-L13037) · [Before (L13381-L13383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13381-L13383)

```diff
-           if (Fw.fR) return null;
-           if (Fw.yLw) return null;
-           const Dw = Fw.vY.pH(Fw.nC),
+           if (TO.hN) return null;
+           if (TO.yaO) return null;
+           const SO = TO.pU.gC(TO.wW),
```

#### 1411. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13385` → after: `L13039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13039) · [Before (L13385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13385)

```diff
-             jw = gP.d.get("isTouchScreen") || (0, OU.j)() ? void 0 : Dw,
+             IO = PD.e.get("isTouchScreen") || (0, cM.m)() ? void 0 : SO,
```

#### 1412. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13387-L13391` → after: `L13041-L13045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13041-L13045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13041-L13045) · [Before (L13387-L13391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13387-L13391)

```diff
-           Fw.fpw(null !== (Pw = Fw.yPw) && void 0 !== Pw ? Pw : Fw.camera.dN(), pw);
-           const ow = null !== (Uw = Fw.spw) && void 0 !== Uw ? Uw : Fw.camera.yFw(),
-             Lw = (Fw.yPw ? Fw.camera.CPw : 0) + (0, ew.e)().getBlockReach(Fw.nC),
-             Kw = Fw.pickBlock(pw, ow, Lw, ((Pw, Uw, Dw, pw) => !!Fw.OLw(Pw) || !(Dw > uw || Fw.vY.RPw(Uw, Dw, pw, Fw.st.Ljw(ww))) && (!!DD.has(Uw, Dw, pw) || (0, kU.m)(this.isSolidAt, Uw, Dw, pw, jw))));
-           if (!Kw || Fw.OLw(Kw.JR)) return null;
+           TO.UuO(null !== (DO = TO.jDO) && void 0 !== DO ? DO : TO.camera.mV(), uO);
+           const kO = null !== (MO = TO.EuO) && void 0 !== MO ? MO : TO.camera.fTO(),
+             aO = (TO.jDO ? TO.camera.RDO : 0) + (0, gO.e)().getBlockReach(TO.wW),
+             QO = TO.pickBlock(uO, kO, aO, ((DO, MO, SO, uO) => !!TO.YaO(DO) || !(SO > HO || TO.pU.eDO(MO, SO, uO, TO.pL.HIO(OO))) && (!!MS.has(MO, SO, uO) || (0, fM.n)(this.isSolidAt, MO, SO, uO, IO))));
+           if (!QO || TO.YaO(QO.wq)) return null;
```

#### 1413. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13394-L13395` → after: `L13048-L13049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13048-L13049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13048-L13049) · [Before (L13394-L13395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13394-L13395)

```diff
-           const tw = (0, kU.r)(pw, ow, Kw.position);
-           return tw > Lw ? null : this.canPlaceAt(Kw.position, Kw.JR, ww) ? Fw.LQ(pw, ow, tw + kU.e, Fw.OLw) ? null : {
+           const LO = (0, fM.s)(uO, kO, QO.position);
+           return LO > aO ? null : this.canPlaceAt(QO.position, QO.wq, OO) ? TO.bg(uO, kO, LO + fM.e, TO.YaO) ? null : {
```

#### 1414. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13403-L13404` → after: `L13057-L13058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13057-L13058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13057-L13058) · [Before (L13403-L13404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13403-L13404)

```diff
-           if (!ww || Pw.cLw) return void this.hide();
-           this.hadTargetLastFrame = !0, null !== ww.tower || Pw.TLw || Pw.vt.pjw(!1, null, null);
+           if (!OO || DO.WaO) return void this.hide();
+           this.hadTargetLastFrame = !0, null !== OO.tower || DO.NaO || DO.YL.TIO(!1, null, null);
```

#### 1415. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13406-L13407` → after: `L13060-L13061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13060-L13061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13060-L13061) · [Before (L13406-L13407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13406-L13407)

```diff
-             Fw = Pw.FFw(ww.cell, null, uD);
-           (0, AU.t)(Uw, Fw[0] + .5, Fw[1] + .5, Fw[2] + .5), (0, Cw.g)(Pw, Uw, ww.cell[0], ww.cell[1], ww.cell[2]), Uw.XM(!0)
+             TO = DO.tMO(OO.cell, null, TS);
+           (0, CM.n)(MO, TO[0] + .5, TO[1] + .5, TO[2] + .5), (0, hO.g)(DO, MO, OO.cell[0], OO.cell[1], OO.cell[2]), MO.eZ(!0)
```

#### 1416. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13410` → after: `L13064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13064) · [Before (L13410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13410)

```diff
-           return Pw !== Uw && (0, ew.e)().playerCanPlaceItem((0, ew.f)().nC, ww[0], ww[1], ww[2], Uw)
+           return DO !== MO && (0, gO.e)().playerCanPlaceItem((0, gO.f)().wW, OO[0], OO[1], OO[2], MO)
```

#### 1417. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13414` → after: `L13068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13068) · [Before (L13414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13414)

```diff
-           null === (ww = this.ghostMesh) || void 0 === ww || ww.XM(!1), this.hadTargetLastFrame && (this.hadTargetLastFrame = !1, (0, ew.f)().lLw(!0))
+           null === (OO = this.ghostMesh) || void 0 === OO || OO.eZ(!1), this.hadTargetLastFrame && (this.hadTargetLastFrame = !1, (0, gO.f)().LaO(!0))
```

#### 1418. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13419` → after: `L13073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13073) · [Before (L13419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13419)

```diff
-               vt: Pw
+               YL: DO
```

#### 1419. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13421-L13425` → after: `L13075-L13079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13075-L13079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13075-L13079) · [Before (L13421-L13425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13421-L13425)

```diff
-               OF: Uw
-             } = Pw, Fw = (0, wF.j)(Pw, "ezBridgeGhost", (0, PF.d)({
-               width: dU.e,
-               height: dU.e,
-               depth: dU.e
+               TO: MO
+             } = DO, TO = (0, GM.l)(DO, "ezBridgeGhost", (0, nM.d)({
+               width: KM.i,
+               height: KM.i,
+               depth: KM.i
```

#### 1420. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13427` → after: `L13081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13081) · [Before (L13427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13427)

```diff
-               ...CF.c,
+               ...qT.d,
```

#### 1421. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13430-L13431` → after: `L13084-L13085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13084-L13085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13084-L13085) · [Before (L13430-L13431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13430-L13431)

```diff
-               transparencyMode: vF.k.alphaBlend,
-               alpha: dU.h,
+               transparencyMode: dT.i.alphaBlend,
+               alpha: KM.l,
```

#### 1422. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13435` → after: `L13089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13089) · [Before (L13435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13435)

```diff
-             Fw.material = (0, IU.g)({
+             TO.material = (0, oM.f)({
```

#### 1423. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13437` → after: `L13091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13091) · [Before (L13437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13437)

```diff
-               OF: Uw,
+               TO: MO,
```

#### 1424. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13441` → after: `L13095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13095) · [Before (L13441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13441)

```diff
-             const uw = (0, wF.j)(Pw, "ezBridgeGhostOutline", (0, lU.h)((0, dU.d)().map((ww => {
+             const HO = (0, GM.l)(DO, "ezBridgeGhostOutline", (0, ZM.g)((0, KM.e)().map((OO => {
```

#### 1425. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13449` → after: `L13103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13103) · [Before (L13449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13449)

```diff
-             return uw.Sy = !1, uw.Gy = !0, uw.RUw = !0, uw.material = (0, IU.g)({
+             return HO.dW = !1, HO.FW = !0, HO.YMO = !0, HO.material = (0, oM.f)({
```

#### 1426. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13451` → after: `L13105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13105) · [Before (L13451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13451)

```diff
-               OF: Uw,
+               TO: MO,
```

#### 1427. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13453` → after: `L13107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13107) · [Before (L13453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13453)

```diff
-             }).mirror, uw.parent = Fw, Pw.VUw(uw), Fw.Sy = !1, Fw.Gy = !0, Fw.RUw = !0, Pw.VUw(Fw), Fw.XM(!1), Fw
+             }).mirror, HO.parent = TO, DO.dMO(HO), TO.dW = !1, TO.FW = !0, TO.YMO = !0, DO.dMO(TO), TO.eZ(!1), TO
```

#### 1428. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13469` → after: `L13123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13123) · [Before (L13469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13469)

```diff
-           const uw = Array.isArray(Dw) ? Dw : LD;
+           const HO = Array.isArray(SO) ? SO : uS;
```

#### 1429. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13489` → after: `L13143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13143) · [Before (L13489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13489)

```diff
-     var QD = Uw(3831),
+     var LS = MO(3755),
```

#### 1430. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13491` → after: `L13145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13145) · [Before (L13491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13491)

```diff
-       ED = Uw(42870);
+       zS = MO(42989);
```

#### 1431. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13497` → after: `L13151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13151) · [Before (L13497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13497)

```diff
-         return 32 === ww && Pw.isBloxdWasmReady() ? new ZD(ww, Pw, Pw.getBloxdWasm().qQ.UE(), Uw) : ZD.js(ww)
+         return 32 === OO && DO.isBloxdWasmReady() ? new ES(OO, DO, DO.getBloxdWasm().Xz.OP(), MO) : ES.js(OO)
```

#### 1432. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13500` → after: `L13154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13154) · [Before (L13500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13500)

```diff
-         this.size = ww, this.wasm = Pw, this.Wt = Fw, this.volume = void 0, this.Tt = void 0, this.held = new Map, this.unsubscribe = [], this.volume = ww * ww * ww, this.Tt = Uw, Pw && this.unsubscribe.push(Pw.onBloxdWasmMemoryGrown((ww => {
+         this.size = OO, this.wasm = DO, this.xL = TO, this.volume = void 0, this.qL = void 0, this.held = new Map, this.unsubscribe = [], this.volume = OO * OO * OO, this.qL = MO, DO && this.unsubscribe.push(DO.onBloxdWasmMemoryGrown((OO => {
```

#### 1433. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13507` → after: `L13161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13161) · [Before (L13507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13507)

```diff
-         return this.Tt
+         return this.qL
```

#### 1434. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13509-L13510` → after: `L13163-L13164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13163-L13164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13163-L13164) · [Before (L13509-L13510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13509-L13510)

```diff
-       ILw() {
-         return this.Tt ? null : this.newArray()
+       qaO() {
+         return this.qL ? null : this.newArray()
```

#### 1435. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13513` → after: `L13167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13167) · [Before (L13513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13513)

```diff
-         if (ww && (this.held.has(ww) || !this.Tt)) return ww;
+         if (OO && (this.held.has(OO) || !this.qL)) return OO;
```

#### 1436. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13515` → after: `L13169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13169) · [Before (L13515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13515)

```diff
-           const Uw = Pw.Gh(!ww);
+           const MO = DO.dE(!OO);
```

#### 1437. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13518` → after: `L13172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13172) · [Before (L13518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13518)

```diff
-             ptr: Pw.gE(Uw)
+             ptr: DO.xP(MO)
```

#### 1438. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13521` → after: `L13175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13175) · [Before (L13521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13521)

```diff
-         if (!Pw) return null !== ww && void 0 !== ww ? ww : this.newArray();
+         if (!DO) return null !== OO && void 0 !== OO ? OO : this.newArray();
```

#### 1439. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13529-L13530` → after: `L13183-L13184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13183-L13184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13183-L13184) · [Before (L13529-L13530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13529-L13530)

```diff
-         return Pw && this.Tt ? {
-           Tt: this.Tt,
+         return DO && this.qL ? {
+           qL: this.qL,
```

#### 1440. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13535` → after: `L13189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13189) · [Before (L13535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13535)

```diff
-         if (!this.Tt) return null;
+         if (!this.qL) return null;
```

#### 1441. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13540` → after: `L13194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13194) · [Before (L13540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13540)

```diff
-       iow(ww, Pw, Uw, Fw) {
+       RkO(OO, DO, MO, TO) {
```

#### 1442. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13543` → after: `L13197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13197) · [Before (L13543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13543)

```diff
-           Fw.DE(ww, Pw, Uw, Dw.slot)
+           TO.MP(OO, DO, MO, SO.slot)
```

#### 1443. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13549` → after: `L13203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13203) · [Before (L13549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13549)

```diff
-           ww.rh(Pw.slot)
+           OO.tE(DO.slot)
```

#### 1444. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13554-L13555` → after: `L13208-L13209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13208-L13209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13208-L13209) · [Before (L13554-L13555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13554-L13555)

```diff
-           Uw = Pw && this.call("encoding a chunk", (ww => ww.Th(Pw.slot)));
-         return null !== Uw && void 0 !== Uw ? Uw : ED.encode(ww.data)
+           MO = DO && this.call("encoding a chunk", (OO => OO.JE(DO.slot)));
+         return null !== MO && void 0 !== MO ? MO : zS.encode(OO.data)
```

#### 1445. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13562-L13563` → after: `L13216-L13217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13216-L13217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13216-L13217) · [Before (L13562-L13563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13562-L13563)

```diff
-         const Uw = null !== (ww = null === (Pw = this.Tt) || void 0 === Pw ? void 0 : Pw.Ih()) && void 0 !== ww ? ww : 0;
-         if (Uw !== this.held.size) throw new Error(`The chunk store holds ${Uw} slots for ${this.held.size} arrays`)
+         const MO = null !== (OO = null === (DO = this.qL) || void 0 === DO ? void 0 : DO.oE()) && void 0 !== OO ? OO : 0;
+         if (MO !== this.held.size) throw new Error(`The chunk store holds ${MO} slots for ${this.held.size} arrays`)
```

#### 1446. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13569` → after: `L13223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13223) · [Before (L13569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13569)

```diff
-         if (!this.Tt) return null;
+         if (!this.qL) return null;
```

#### 1447. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13571` → after: `L13225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13225) · [Before (L13571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13571)

```diff
-           return Pw(this.Tt)
+           return DO(this.qL)
```

#### 1448. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13575` → after: `L13229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13229) · [Before (L13575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13575)

```diff
-           return this.Wt(new Error(`The wasm chunk store failed ${ww} (${Pw}), so chunks are plain arrays from now on`)), null
+           return this.xL(new Error(`The wasm chunk store failed ${OO} (${DO}), so chunks are plain arrays from now on`)), null
```

#### 1449. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13584-L13585` → after: `L13238-L13239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13238-L13239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13238-L13239) · [Before (L13584-L13585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13584-L13585)

```diff
-         if (!this.Tt) return;
-         this.Tt = null;
+         if (!this.qL) return;
+         this.qL = null;
```

#### 1450. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13599` → after: `L13253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13253) · [Before (L13599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13599)

```diff
-         this.nQ = [], this.uKw = new fP.c, this.oKw = {
+         this.Qz = [], this.oaO = new jD.e, this.baO = {
```

#### 1451. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13602` → after: `L13256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13256) · [Before (L13602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13602)

```diff
-         }, this.LKw = {
+         }, this.naO = {
```

#### 1452. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13605` → after: `L13259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13259) · [Before (L13605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13605)

```diff
-         }, this.tKw = {
+         }, this.DQO = {
```

#### 1453. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13608` → after: `L13262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13262) · [Before (L13608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13608)

```diff
-         }, this.eKw = !1, this.QKw = null, this.hKw = [], this.EKw = [], this.ZKw = new Map, this.gKw = [NaN, NaN, NaN], this.WKw = !1
+         }, this.MQO = !1, this.TQO = null, this.SQO = [], this.HQO = [], this.uQO = new Map, this.kQO = [NaN, NaN, NaN], this.aQO = !1
```

#### 1454. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13610` → after: `L13264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13264) · [Before (L13610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13610)

```diff
-       nKw(ww, Pw, Uw) {
+       QQO(OO, DO, MO) {
```

#### 1455. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13613` → after: `L13267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13267) · [Before (L13613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13613)

```diff
-         this.QKw = Dw, this.hKw = [];
+         this.TQO = SO, this.SQO = [];
```

#### 1456. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13616-L13617` → after: `L13270-L13271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13270-L13271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13270-L13271) · [Before (L13616-L13617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13616-L13617)

```diff
-             for (var Lw = -uw; Lw <= uw; Lw++) Dw(pw, ow, Lw) && this.hKw.push([pw, ow, Lw]);
-         for (var Kw of (HD(this.uKw, Fw, Uw(Fw[0], Fw[1])), this.nQ)) Kw.WUw = 0
+             for (var aO = -HO; aO <= HO; aO++) SO(uO, kO, aO) && this.SQO.push([uO, kO, aO]);
+         for (var QO of (US(this.oaO, TO, MO(TO[0], TO[1])), this.Qz)) QO.uMO = 0
```

#### 1457. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13619` → after: `L13273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13273) · [Before (L13619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13619)

```diff
-       FDw(ww, Pw) {
+       vTO(OO, DO) {
```

#### 1458. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13622` → after: `L13276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13276) · [Before (L13622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13622)

```diff
-           var [Dw, uw, jw] = Pw.lDw(Math.floor(Fw[0]), Math.floor(Fw[1]), Math.floor(Fw[2]));
+           var [SO, HO, IO] = DO.ZSO(Math.floor(TO[0]), Math.floor(TO[1]), Math.floor(TO[2]));
```

#### 1459. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13627` → after: `L13281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13281) · [Before (L13627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13627)

```diff
-             WUw: 0
+             uMO: 0
```

#### 1460. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13630` → after: `L13284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13284) · [Before (L13630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13630)

```diff
-         var pw = this.nQ;
+         var uO = this.Qz;
```

#### 1461. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13634` → after: `L13288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13288) · [Before (L13634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13634)

```diff
-             Lw && (ow.WUw = Lw.WUw)
+             aO && (kO.uMO = aO.uMO)
```

#### 1462. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13636-L13637` → after: `L13290-L13291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13290-L13291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13290-L13291) · [Before (L13636-L13637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13636-L13637)

```diff
-           for (var Kw of pw) !aD(Uw, Kw.i, Kw.j, Kw.k) && this.EKw.length < 16 && this.EKw.push(Kw);
-           this.nQ = Uw
+           for (var QO of uO) !wS(MO, QO.i, QO.j, QO.k) && this.HQO.length < 16 && this.HQO.push(QO);
+           this.Qz = MO
```

#### 1463. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13641` → after: `L13295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13295) · [Before (L13641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13641)

```diff
-         return this.nQ.length > 0 || this.EKw.length > 0
+         return this.Qz.length > 0 || this.HQO.length > 0
```

#### 1464. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13644` → after: `L13298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13298) · [Before (L13644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13644)

```diff
-         this.nQ.length > 0 && this.ZKw.set(ww + "|" + Pw + "|" + Uw, performance.now() + 5e3)
+         this.Qz.length > 0 && this.uQO.set(OO + "|" + DO + "|" + MO, performance.now() + 5e3)
```

#### 1465. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13646-L13647` → after: `L13300-L13301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13300-L13301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13300-L13301) · [Before (L13646-L13647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13646-L13647)

```diff
-       nUw(ww, Pw, Uw) {
-         if (0 === this.ZKw.size) return !1;
+       aMO(OO, DO, MO) {
+         if (0 === this.uQO.size) return !1;
```

#### 1466. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13649-L13650` → after: `L13303-L13304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13303-L13304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13303-L13304) · [Before (L13649-L13650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13649-L13650)

```diff
-           Dw = this.ZKw.get(Fw);
-         return void 0 !== Dw && (performance.now() < Dw || (this.ZKw.delete(Fw), !1))
+           SO = this.uQO.get(TO);
+         return void 0 !== SO && (performance.now() < SO || (this.uQO.delete(TO), !1))
```

#### 1467. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13652-L13655` → after: `L13306-L13309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13306-L13309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13306-L13309) · [Before (L13652-L13655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13652-L13655)

```diff
-       DKw(ww) {
-         if (this.eKw) {
-           for (var Pw of this.nQ) AD(this.hKw, Pw, ww);
-           this.eKw = !1
+       taO(OO) {
+         if (this.MQO) {
+           for (var DO of this.Qz) CS(this.SQO, DO, OO);
+           this.MQO = !1
```

#### 1468. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13657-L13658` → after: `L13311-L13312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13311-L13312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13311-L13312) · [Before (L13657-L13658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13657-L13658)

```diff
-         for (var Uw of this.EKw) AD(this.hKw, Uw, ww);
-         this.EKw.length = 0
+         for (var MO of this.HQO) CS(this.SQO, MO, OO);
+         this.HQO.length = 0
```

#### 1469. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13660-L13664` → after: `L13314-L13318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13314-L13318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13314-L13318) · [Before (L13660-L13664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13660-L13664)

```diff
-       KKw(ww, Pw, Uw, Fw) {
-         var Dw = this.gKw;
-         Pw[0] === Dw[0] && Pw[1] === Dw[1] && Pw[2] === Dw[2] || (Dw[0] = Pw[0], Dw[1] = Pw[1], Dw[2] = Pw[2], this.ZKw.clear()), !Uw && this.nQ.length > 0 && !this.WKw && (console.warn("noa: second loading centres set without a chunkRequestArea, so they load chunks however far a … [truncated]
-         for (var uw = Uw || [1 / 0, 1 / 0], jw = this.LKw, pw = this.tKw, ow = 0; ow < 3; ow++) pw.min[ow] = jw.min[ow], pw.max[ow] = jw.max[ow];
-         for (lD(jw, ww, uw, nD, Fw), lD(this.oKw, ww, uw, WD, Fw), ow = 0; ow < 3; ow++) jw.min[ow] === pw.min[ow] && jw.max[ow] === pw.max[ow] || (this.eKw = !0)
+       OQO(OO, DO, MO, TO) {
+         var SO = this.kQO;
+         DO[0] === SO[0] && DO[1] === SO[1] && DO[2] === SO[2] || (SO[0] = DO[0], SO[1] = DO[1], SO[2] = DO[2], this.uQO.clear()), !MO && this.Qz.length > 0 && !this.aQO && (console.warn("noa: second loading centres set without a chunkRequestArea, so they load chunks however far a … [truncated]
+         for (var HO = MO || [1 / 0, 1 / 0], IO = this.naO, uO = this.DQO, kO = 0; kO < 3; kO++) uO.min[kO] = IO.min[kO], uO.max[kO] = IO.max[kO];
+         for (ZS(IO, OO, HO, XS, TO), ZS(this.baO, OO, HO, xS, TO), kO = 0; kO < 3; kO++) IO.min[kO] === uO.min[kO] && IO.max[kO] === uO.max[kO] || (this.MQO = !0)
```

#### 1470. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13667-L13669` → after: `L13321-L13323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13321-L13323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13321-L13323) · [Before (L13667-L13669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13667-L13669)

```diff
-         if (!dD(this.LKw, ww, Pw, Uw)) return !1;
-         for (var Fw = this.nQ, Dw = 0; Dw < Fw.length; Dw++)
-           if (this.QKw(ww - Fw[Dw].i, Pw - Fw[Dw].j, Uw - Fw[Dw].k)) return !0;
+         if (!KS(this.naO, OO, DO, MO)) return !1;
+         for (var TO = this.Qz, SO = 0; SO < TO.length; SO++)
+           if (this.TQO(OO - TO[SO].i, DO - TO[SO].j, MO - TO[SO].k)) return !0;
```

#### 1471. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13672-L13674` → after: `L13326-L13328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13326-L13328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13326-L13328) · [Before (L13672-L13674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13672-L13674)

```diff
-       aKw(ww, Pw, Uw, Fw, Dw) {
-         var uw = this.nQ;
-         ww.Ojw(((ww, jw, pw) => {
+       gQO(OO, DO, MO, TO, SO) {
+         var HO = this.Qz;
+         OO.dIO(((OO, IO, uO) => {
```

#### 1472. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13708-L13713` → after: `L13362-L13367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13362-L13367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13362-L13367) · [Before (L13708-L13713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13708-L13713)

```diff
-       ft: 32,
-       iH: [2, 2],
-       lT: [3, 3],
-       AKw: !1,
-       lKw: !1,
-       RJ: null
+       UL: 32,
+       hC: [2, 2],
+       HJ: [3, 3],
+       zQO: !1,
+       PQO: !1,
+       bJ: null
```

#### 1473. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13717-L13719` → after: `L13371-L13373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13371-L13373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13371-L13373) · [Before (L13717-L13719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13717-L13719)

```diff
-         super(), Pw = Object.assign({}, qD, Pw), this.ye = ww, this.dKw = !1, this.lH = !1, this.Mt = SP, this.lKw = !!Pw.lKw, this.RJ = Pw.RJ, this.AKw = !!Pw.AKw, this.ZLw = 50, this.qKw = 50, this.mKw = 3, this.fKw = 2, this.BKw = this.fKw / this.mKw, this.zKw = 3, this.Bt = P … [truncated]
-         var Uw = this.Bt;
-         this.lDw = XD, this.IKw = ND, this.XKw = bD, this.NKw = wu, 0 === (Uw & Uw - 1) && (this.bKw = 0 | Math.log2(Uw), this.wtw = Uw - 1 | 0, this.XKw = Pu, this.NKw = Uu), this.Ptw = new Set, this.Utw = new Set, this.Ftw = [], this.Dtw = new Set, this.utw = new Set, this.jtw  … [truncated]
+         super(), DO = Object.assign({}, sS, DO), this.yg = OO, this.xQO = !1, this.YC = !1, this.KL = YD, this.PQO = !!DO.PQO, this.bJ = DO.bJ, this.zQO = !!DO.zQO, this.SaO = 50, this.pQO = 50, this.CQO = 3, this.ZQO = 2, this.KQO = this.ZQO / this.CQO, this.UQO = 3, this.sL = D … [truncated]
+         var MO = this.sL;
+         this.ZSO = vS, this.cQO = VS, this.BQO = bS, this.mQO = GS, 0 === (MO & MO - 1) && (this.FQO = 0 | Math.log2(MO), this.tQO = MO - 1 | 0, this.BQO = nS, this.mQO = OH), this.oQO = new Set, this.vQO = new Set, this.VQO = [], this.bQO = new Set, this.GQO = new Set, this.nQO  … [truncated]
```

#### 1474. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13722-L13724` → after: `L13376-L13378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13376-L13378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13376-L13378) · [Before (L13722-L13724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13722-L13724)

```diff
-     MD.prototype.ttw = function(ww, Pw, Uw) {
-       return this.LDw.HDw(this.XKw(ww), this.XKw(Pw), this.XKw(Uw))
-     }, MD.prototype.vUw = function() {
+     AS.prototype.SLO = function(OO, DO, MO) {
+       return this.HSO.KSO(this.BQO(OO), this.BQO(DO), this.BQO(MO))
+     }, AS.prototype.eMO = function() {
```

#### 1475. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13728-L13730` → after: `L13382-L13384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13382-L13384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13382-L13384) · [Before (L13728-L13730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13728-L13730)

```diff
-       var Fw = this.ttw(ww, Pw, Uw);
-       return Fw ? Fw.Be.get(this.NKw(ww), this.NKw(Pw), this.NKw(Uw)) : 0
-     }, MD.prototype.pR = function() {
+       var TO = this.SLO(OO, DO, MO);
+       return TO ? TO.wg.get(this.mQO(OO), this.mQO(DO), this.mQO(MO)) : 0
+     }, AS.prototype.fN = function() {
```

#### 1476. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13734-L13735` → after: `L13388-L13389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13388-L13389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13388-L13389) · [Before (L13734-L13735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13734-L13735)

```diff
-       return !!this.kh(ww, Pw, Uw)
-     }, MD.prototype.kh = function() {
+       return !!this.fE(OO, DO, MO)
+     }, AS.prototype.fE = function() {
```

#### 1477. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13739` → after: `L13393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13393) · [Before (L13739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13739)

```diff
-       var Fw = this.ttw(ww, Pw, Uw);
+       var TO = this.SLO(OO, DO, MO);
```

#### 1478. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13741-L13743` → after: `L13395-L13397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13395-L13397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13395-L13397) · [Before (L13741-L13743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13741-L13743)

```diff
-       const Dw = Fw.get(this.NKw(ww), this.NKw(Pw), this.NKw(Uw));
-       return zD(ww, Pw, Uw, Dw, this.ye.st.eE(Dw), this.JLw, this.oD, this.ptw)
-     }, MD.prototype.etw = function() {
+       const SO = TO.get(this.mQO(OO), this.mQO(DO), this.mQO(MO));
+       return yS(OO, DO, MO, SO, this.yg.pL.LP(SO), this.kMO, this.NH, this.OLO)
+     }, AS.prototype.HLO = function() {
```

#### 1479. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13747-L13749` → after: `L13401-L13403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13401-L13403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13401-L13403) · [Before (L13747-L13749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13747-L13749)

```diff
-       var Fw = this.vUw(ww, Pw, Uw);
-       return this.ye.st.etw(Fw)
-     }, MD.prototype.Qtw = function() {
+       var TO = this.eMO(OO, DO, MO);
+       return this.yg.pL.HLO(TO)
+     }, AS.prototype.ILO = function() {
```

#### 1480. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13753-L13755` → after: `L13407-L13409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13407-L13409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13407-L13409) · [Before (L13753-L13755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13753-L13755)

```diff
-       var Fw = this.vUw(ww, Pw, Uw);
-       return this.ye.st.Qtw(Fw)
-     }, MD.prototype.htw = function() {
+       var TO = this.eMO(OO, DO, MO);
+       return this.yg.pL.ILO(TO)
+     }, AS.prototype.uLO = function() {
```

#### 1481. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13759-L13761` → after: `L13413-L13415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13413-L13415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13413-L13415) · [Before (L13759-L13761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13759-L13761)

```diff
-       var Fw = this.vUw(ww, Pw, Uw);
-       return this.ye.st.Etw(Fw)
-     }, MD.prototype.UKw = function() {
+       var TO = this.eMO(OO, DO, MO);
+       return this.yg.pL.kLO(TO)
+     }, AS.prototype.maO = function() {
```

#### 1482. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13766-L13768` → after: `L13420-L13422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13420-L13422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13420-L13422) · [Before (L13766-L13768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13766-L13768)

```diff
-       var Dw = this.ttw(Pw, Uw, Fw);
-       if (Dw) return Dw.set(this.NKw(Pw), this.NKw(Uw), this.NKw(Fw), ww)
-     }, MD.prototype.Oow = function(ww) {
+       var SO = this.SLO(DO, MO, TO);
+       if (SO) return SO.set(this.mQO(DO), this.mQO(MO), this.mQO(TO), OO)
+     }, AS.prototype.fkO = function(OO) {
```

#### 1483. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13770-L13771` → after: `L13424-L13425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13424-L13425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13424-L13425) · [Before (L13770-L13771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13770-L13771)

```diff
-       var Uw = Pw ? Pw.NLw : (ww, Pw, Uw, Fw) => {
-           this.UKw(Fw, ww, Pw, Uw)
+       var MO = DO ? DO.raO : (OO, DO, MO, TO) => {
+           this.maO(TO, OO, DO, MO)
```

#### 1484. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13781` → after: `L13435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13435) · [Before (L13781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13781)

```diff
-       this.otw && function(ww, Pw) {
+       this.DLO && function(OO, DO) {
```

#### 1485. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13790` → after: `L13444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13444) · [Before (L13790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13790)

```diff
-       }(ww, 32) >= 32 && (Fw = this.otw.Oow(this, ww, Pw, Uw)), Fw && function(ww, Pw, Uw) {
+       }(OO, 32) >= 32 && (TO = this.DLO.fkO(this, OO, DO, MO)), TO && function(OO, DO, MO) {
```

#### 1486. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13807-L13809` → after: `L13461-L13463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13461-L13463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13461-L13463) · [Before (L13807-L13809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13807-L13809)

```diff
-     }, MD.prototype.LLw = function(ww, Pw, Uw) {
-       return !!this.ttw(ww, Pw, Uw)
-     }, MD.prototype.Ztw = function(ww) {
+     }, AS.prototype.VkO = function(OO, DO, MO) {
+       return !!this.SLO(OO, DO, MO)
+     }, AS.prototype.aLO = function(OO) {
```

#### 1487. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13813` → after: `L13467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13467) · [Before (L13813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13813)

```diff
-             if (this.pR(Fw, Dw, uw)) return !1;
+             if (this.fN(TO, SO, HO)) return !1;
```

#### 1488. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13815` → after: `L13469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13469) · [Before (L13815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13815)

```diff
-     }, MD.prototype.Gk = function(ww, Pw) {
+     }, AS.prototype.lR = function(OO, DO) {
```

#### 1489. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13818-L13821` → after: `L13472-L13475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13472-L13475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13472-L13475) · [Before (L13818-L13821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13818-L13821)

```diff
-         if (ww.tLw.remove(jw, pw, ow), Lw !== ww.ye.ELw) return JD(ww, Uw);
-         if (!ww.eLw.includes(jw, pw, ow)) return JD(ww, Uw);
-         if (ww.cKw.includes(jw, pw, ow)) return JD(ww, Uw);
-         var Kw = ww.Xk;
+         if (OO.GkO.remove(IO, uO, kO), aO !== OO.yg.TaO) return mS(OO, MO);
+         if (!OO.nkO.includes(IO, uO, kO)) return mS(OO, MO);
+         if (OO.lQO.includes(IO, uO, kO)) return mS(OO, MO);
+         var QO = OO.JR;
```

#### 1490. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13823` → after: `L13477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13477) · [Before (L13823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13823)

```diff
-         var tw = ww.LDw.HDw(jw, pw, ow);
+         var LO = OO.HSO.KSO(IO, uO, kO);
```

#### 1491. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13825` → after: `L13479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13479) · [Before (L13825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13825)

```diff
-           var ew = tw.Be;
+           var gO = LO.wg;
```

#### 1492. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13827` → after: `L13481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13481) · [Before (L13827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13827)

```diff
-             tw.zow(Uw, Dw, uw)
+             LO.UkO(MO, SO, HO)
```

#### 1493. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13829` → after: `L13483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13483) · [Before (L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13829)

```diff
-             ew !== Uw && Kw.release(tw.Be === Uw ? ew : Uw)
+             gO !== MO && QO.release(LO.wg === MO ? gO : MO)
```

#### 1494. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13832` → after: `L13486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13486) · [Before (L13832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13832)

```diff
-           var Qw = ww.Bt;
+           var zO = OO.sL;
```

#### 1495. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13834` → after: `L13488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13488) · [Before (L13834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13834)

```diff
-             tw = new SP(ww.ye, Pw, jw, pw, ow, Qw, Uw, Fw, Dw, uw)
+             LO = new YD(OO.yg, DO, IO, uO, kO, zO, MO, TO, SO, HO)
```

#### 1496. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13838` → after: `L13492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13492) · [Before (L13838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13838)

```diff
-           ww.LDw.Gjw(jw, pw, ow, tw), Kw.iow(jw, pw, ow, Uw), ww.ye.vt.Wjw(tw), ww.emit("chunkAdded", tw)
+           OO.HSO.YIO(IO, uO, kO, LO), QO.RkO(IO, uO, kO, MO), OO.yg.YL.EIO(LO), OO.emit("chunkAdded", LO)
```

#### 1497. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13841-L13843` → after: `L13495-L13497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13495-L13497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13495-L13497) · [Before (L13841-L13843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13841-L13843)

```diff
-             uw = ww.Ltw.get(Dw);
-           (void 0 === uw || Uw > uw) && ww.Ltw.set(Dw, Uw)
-         })(ww, jw, pw, ow), tw.jow && function(ww, Pw) {
+             HO = OO.MLO.get(SO);
+           (void 0 === HO || MO > HO) && OO.MLO.set(SO, MO)
+         })(OO, IO, uO, kO), LO.TkO && function(OO, DO) {
```

#### 1498. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13845-L13848` → after: `L13499-L13502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13499-L13502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13499-L13502) · [Before (L13845-L13848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13845-L13848)

```diff
-             var uw = ww.LDw.HDw(Pw.i + Uw, Pw.j + Fw, Pw.k + Dw);
-             if (uw && !uw.jow) {
-               var jw = Uw + Fw + Dw < 0 ? Pw : uw;
-               jw.qDw = !0, jw.bpw = !0
+             var HO = OO.HSO.KSO(DO.i + MO, DO.j + TO, DO.k + SO);
+             if (HO && !HO.TkO) {
+               var IO = MO + TO + SO < 0 ? DO : HO;
+               IO.USO = !0, IO.VuO = !0
```

#### 1499. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13852-L13853` → after: `L13506-L13507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13506-L13507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13506-L13507) · [Before (L13852-L13853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13852-L13853)

```diff
-         TD(ww, tw), uu(ww, jw, pw, ow, tw), ww.yKw.size > 0 && ww.yKw.delete(jw + "|" + pw + "|" + ow) && tw.kow(tw.jow);
-         return Lu("Gt"), !0
+         BS(OO, LO), TH(OO, IO, uO, kO, LO), OO.WQO.size > 0 && OO.WQO.delete(IO + "|" + uO + "|" + kO) && LO.jkO(LO.TkO);
+         return uH("iL"), !0
```

#### 1500. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13855` → after: `L13509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13509) · [Before (L13855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13855)

```diff
-     }, MD.prototype.vx = function(ww, Pw, Uw) {
+     }, AS.prototype.Qy = function(OO, DO, MO) {
```

#### 1501. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13857-L13860` → after: `L13511-L13514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13511-L13514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13511-L13514) · [Before (L13857-L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13857-L13860)

```diff
-       if (jw !== this.ye.ELw) return !1;
-       var pw = this.LDw.HDw(Fw, Dw, uw);
-       return !!pw && (this.ye.rY.gtw(pw, Pw, Uw), !0)
-     }, MD.prototype.fT = function() {
+       if (IO !== this.yg.TaO) return !1;
+       var uO = this.HSO.KSO(TO, SO, HO);
+       return !!uO && (this.yg.kR.QLO(uO, DO, MO), !0)
+     }, AS.prototype.QJ = function() {
```

#### 1502. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13863-L13868` → after: `L13517-L13522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13517-L13522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13517-L13522) · [Before (L13863-L13868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13863-L13868)

```diff
-       var Uw = Array.isArray(ww) ? ww : [ww, ww],
-         Fw = Array.isArray(Pw) ? Pw : [Pw, Pw];
-       Fw[0] < Uw[0] + 1 && (Fw[0] = Uw[0] + 1), Fw[1] < Uw[1] + 1 && (Fw[1] = Uw[1] + 1), this.Fjw = Uw, this.TUw = Fw, this.YKw = ju(Uw[0], Uw[1]), this.SKw = ju(Fw[0], Fw[1]), HD(this.pKw, Uw, this.YKw), Fu(this, this.pKw, 0, 0, 0, !0), this.rKw.nKw(Uw, 1, ju), Fu(this, this.rK … [truncated]
-     }, MD.prototype.FKw = function(ww) {
-       this.rKw.FDw(ww, this)
-     }, MD.prototype.nLw = function() {
+       var MO = Array.isArray(OO) ? OO : [OO, OO],
+         TO = Array.isArray(DO) ? DO : [DO, DO];
+       TO[0] < MO[0] + 1 && (TO[0] = MO[0] + 1), TO[1] < MO[1] + 1 && (TO[1] = MO[1] + 1), this.nHO = MO, this.NMO = TO, this.sQO = SH(MO[0], MO[1]), this.AQO = SH(TO[0], TO[1]), US(this.VaO, MO, this.sQO), DH(this, this.VaO, 0, 0, 0, !0), this.rQO.QQO(MO, 1, SH), DH(this, this.rQ … [truncated]
+     }, AS.prototype.FaO = function(OO) {
+       this.rQO.vTO(OO, this)
+     }, AS.prototype.uaO = function() {
```

#### 1503. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13872-L13874` → after: `L13526-L13528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13526-L13528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13526-L13528) · [Before (L13872-L13874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13872-L13874)

```diff
-       var [Fw, Dw, uw] = this.lDw(ww, Pw, Uw);
-       this.rKw.DH(Fw, Dw, uw)
-     }, MD.prototype.WLw = function(ww) {
+       var [TO, SO, HO] = this.ZSO(OO, DO, MO);
+       this.rQO.mw(TO, SO, HO)
+     }, AS.prototype.IaO = function(OO) {
```

#### 1504. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13876` → after: `L13530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13530) · [Before (L13876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13876)

```diff
-       this.tLw.remove(Pw, Uw, Fw), Dw === this.ye.ELw && this.eLw.includes(Pw, Uw, Fw) && !this.LDw.HDw(Pw, Uw, Fw) && (rD(this, Pw, Uw, Fw), this.RKw.remove(Pw, Uw, Fw), this.CKw.set(Pw + "|" + Uw + "|" + Fw, performance.now()))
+       this.GkO.remove(DO, MO, TO), SO === this.yg.TaO && this.nkO.includes(DO, MO, TO) && !this.HSO.KSO(DO, MO, TO) && (tS(this, DO, MO, TO), this.fQO.remove(DO, MO, TO), this.YQO.set(DO + "|" + MO + "|" + TO, performance.now()))
```

#### 1505. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13883-L13885` → after: `L13537-L13539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13537-L13539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13537-L13539) · [Before (L13883-L13885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13883-L13885)

```diff
-     MD.prototype.gLw = function() {
-       0 !== this.CKw.size && (this.CKw.clear(), this.QLw = 0)
-     }, MD.prototype.ntw = function(ww) {
+     AS.prototype.HaO = function() {
+       0 !== this.YQO.size && (this.YQO.clear(), this.OaO = 0)
+     }, AS.prototype.LLO = function(OO) {
```

#### 1506. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13887-L13888` → after: `L13541-L13542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13541-L13542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13541-L13542) · [Before (L13887-L13888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13887-L13888)

```diff
-         for (var Uw = ww.lDw(Pw.base[0], Pw.base[1], Pw.base[2]), Fw = ww.lDw(Pw.max[0], Pw.max[1], Pw.max[2]), Dw = 0; Dw < 3; Dw++) Number.isFinite(Pw.base[Dw]) || (Uw[Dw] = Pw.base[Dw]), Number.isFinite(Pw.max[Dw]) || (Fw[Dw] = Pw.max[Dw]);
-         ww.eLw.forEach((Pw => {
+         for (var MO = OO.ZSO(DO.base[0], DO.base[1], DO.base[2]), TO = OO.ZSO(DO.max[0], DO.max[1], DO.max[2]), SO = 0; SO < 3; SO++) Number.isFinite(DO.base[SO]) || (MO[SO] = DO.base[SO]), Number.isFinite(DO.max[SO]) || (TO[SO] = DO.max[SO]);
+         OO.nkO.forEach((DO => {
```

#### 1507. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13890` → after: `L13544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13544) · [Before (L13890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13890)

```diff
-           Dw < Uw[0] || Dw > Fw[0] || uw < Uw[1] || uw > Fw[1] || jw < Uw[2] || jw > Fw[2] || (ww.OKw.add(Dw, uw, jw), ww.cKw.remove(Dw, uw, jw), ww.RKw.remove(Dw, uw, jw), cD(ww, Dw, uw, jw))
+           SO < MO[0] || SO > TO[0] || HO < MO[1] || HO > TO[1] || IO < MO[2] || IO > TO[2] || (OO.NQO.add(SO, HO, IO), OO.lQO.remove(SO, HO, IO), OO.fQO.remove(SO, HO, IO), JS(OO, SO, HO, IO))
```

#### 1508. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13893` → after: `L13547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13547) · [Before (L13893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13893)

```diff
-         ww.QLw = 0
+         OO.OaO = 0
```

#### 1509. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13895` → after: `L13549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13549) · [Before (L13895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13895)

```diff
-     }, MD.prototype.HKw = function() {
+     }, AS.prototype.XQO = function() {
```

#### 1510. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13899-L13902` → after: `L13553-L13556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13553-L13556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13553-L13556) · [Before (L13899-L13902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13899-L13902)

```diff
-       if (!this.lKw) throw fD;
-       var [Fw, Dw, uw] = this.lDw(ww, Pw, Uw);
-       vD(this, Fw, Dw, uw), this.eLw.add(Fw, Dw, uw), this.RKw.add(Fw, Dw, uw)
-     }, MD.prototype.hLw = function() {
+       if (!this.PQO) throw jS;
+       var [TO, SO, HO] = this.ZSO(OO, DO, MO);
+       dS(this, TO, SO, HO), this.nkO.add(TO, SO, HO), this.fQO.add(TO, SO, HO)
+     }, AS.prototype.MaO = function() {
```

#### 1511. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13906-L13909` → after: `L13560-L13563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13560-L13563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13560-L13563) · [Before (L13906-L13909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13906-L13909)

```diff
-       var [Fw, Dw, uw] = this.lDw(ww, Pw, Uw);
-       this.cKw.add(Fw, Dw, uw), this.RKw.remove(Fw, Dw, uw), cD(this, Fw, Dw, uw), this.tLw.remove(Fw, Dw, uw);
-       for (var jw = Fw + "|" + Dw + "|" + uw, pw = !!this.LDw.HDw(Fw, Dw, uw) || this.yKw.has(jw); !RD(this););
-       pw && this.yKw.add(jw), this.QLw = 0
+       var [TO, SO, HO] = this.ZSO(OO, DO, MO);
+       this.lQO.add(TO, SO, HO), this.fQO.remove(TO, SO, HO), JS(this, TO, SO, HO), this.GkO.remove(TO, SO, HO);
+       for (var IO = TO + "|" + SO + "|" + HO, uO = !!this.HSO.KSO(TO, SO, HO) || this.WQO.has(IO); !rS(this););
+       uO && this.WQO.add(IO), this.OaO = 0
```

#### 1512. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13929` → after: `L13583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13583) · [Before (L13929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13929)

```diff
-       const tw = `${ww}|${Pw}|${Uw}`;
+       const LO = `${OO}|${DO}|${MO}`;
```

#### 1513. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13936` → after: `L13590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13590) · [Before (L13936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13936)

```diff
-       return jw.has(Fw) ? Kw : (pw.has(Fw), !Kw)
+       return IO.has(TO) ? QO : (uO.has(TO), !QO)
```

#### 1514. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13940` → after: `L13594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13594) · [Before (L13940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13940)

```diff
-       let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww.ye.entities.pH(ww.ye.nC);
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO.yg.entities.gC(OO.yg.wW);
```

#### 1515. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13942` → after: `L13596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13596) · [Before (L13942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13942)

```diff
-       return ww.lDw(Math.floor(Uw), Math.floor(Fw), Math.floor(Dw))
+       return OO.ZSO(Math.floor(MO), Math.floor(TO), Math.floor(SO))
```

#### 1516. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13944-L13946` → after: `L13598-L13600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13598-L13600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13598-L13600) · [Before (L13944-L13946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13944-L13946)

```diff
-     MD.prototype.stw = function(ww, Pw, Uw) {
-       return this.ye.JH.canChange ? YD(ww, Pw, Uw, this.vUw(ww, Pw, Uw), this.Dtw, this.Ptw, this.utw, this.Utw, this.jtw, this.Ftw, !1) : YD(ww, Pw, Uw, this.vUw(ww, Pw, Uw), this.Ptw, this.Dtw, this.Utw, this.utw, this.Ftw, this.jtw, !0)
-     }, MD.prototype.yt = function() {
+     AS.prototype.gLO = function(OO, DO, MO) {
+       return this.yg.rC.canChange ? iS(OO, DO, MO, this.eMO(OO, DO, MO), this.bQO, this.oQO, this.GQO, this.vQO, this.nQO, this.VQO, !1) : iS(OO, DO, MO, this.eMO(OO, DO, MO), this.oQO, this.bQO, this.vQO, this.GQO, this.VQO, this.nQO, !0)
+     }, AS.prototype.fL = function() {
```

#### 1517. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13948` → after: `L13602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13602) · [Before (L13948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13948)

```diff
-         Pw = this.ye.entities.pH(this.ye.nC),
+         DO = this.yg.entities.gC(this.yg.wW),
```

#### 1518. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13950-L13951` → after: `L13604-L13605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13604-L13605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13604-L13605) · [Before (L13950-L13951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13950-L13951)

```diff
-         uw = this.kKw;
-       if ((Uw !== uw[0] || Fw !== uw[1] || Dw !== uw[2]) && (this.emit("playerEnteredChunk", Uw, Fw, Dw), this.kKw = [Uw, Fw, Dw], this.QLw = 0, this.gLw()), this.CKw.size > 0 && function(ww, Pw) {
+         HO = this.jQO;
+       if ((MO !== HO[0] || TO !== HO[1] || SO !== HO[2]) && (this.emit("playerEnteredChunk", MO, TO, SO), this.jQO = [MO, TO, SO], this.OaO = 0, this.HaO()), this.YQO.size > 0 && function(OO, DO) {
```

#### 1519. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13953-L13958` → after: `L13607-L13612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13607-L13612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13607-L13612) · [Before (L13953-L13958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13953-L13958)

```diff
-           ww.CKw.forEach(((Fw, Dw) => {
-             Pw - Fw >= 1e3 && (ww.CKw.delete(Dw), Uw = !0)
-           })), Uw && (ww.QLw = 0)
-         }(this, ww), this.iKw !== this.ye.ELw && (this.CKw.clear(), this.lKw || (this.KLw(), this.QLw = 0, RD(this)), this.iKw = this.ye.ELw), ou("start"), Lu("start"), this.lKw || (this.rKw.isActive() && (this.rKw.KKw(Pw, [Uw, Fw, Dw], this.RJ, this.Bt), function(ww, Pw, Uw, Fw) … [truncated]
-           var Dw = ww.SKw,
-             uw = ww.rKw,
+           OO.YQO.forEach(((TO, SO) => {
+             DO - TO >= 1e3 && (OO.YQO.delete(SO), MO = !0)
+           })), MO && (OO.OaO = 0)
+         }(this, OO), this.RQO !== this.yg.TaO && (this.YQO.clear(), this.PQO || (this.bkO(), this.OaO = 0, rS(this)), this.RQO = this.yg.TaO), IH("start"), uH("start"), this.PQO || (this.rQO.isActive() && (this.rQO.OQO(DO, [MO, TO, SO], this.bJ, this.sL), function(OO, DO, MO, TO) … [truncated]
+           var SO = OO.AQO,
+             HO = OO.rQO,
```

#### 1520. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13960-L13962` → after: `L13614-L13616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13614-L13616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13614-L13616) · [Before (L13960-L13962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13960-L13962)

```diff
-           uw.DKw(((pw, ow, Lw) => {
-             ww.eLw.includes(pw, ow, Lw) && !ww.cKw.includes(pw, ow, Lw) && (Dw(pw - Pw, ow - Uw, Lw - Fw) || uw.ht(pw, ow, Lw) || (ww.cKw.add(pw, ow, Lw), ww.RKw.remove(pw, ow, Lw), cD(ww, pw, ow, Lw), jw = !0))
-           })), jw && Fu(ww, ww.cKw, Pw, Uw, Fw)
+           HO.taO(((uO, kO, aO) => {
+             OO.nkO.includes(uO, kO, aO) && !OO.lQO.includes(uO, kO, aO) && (SO(uO - DO, kO - MO, aO - TO) || HO.gL(uO, kO, aO) || (OO.lQO.add(uO, kO, aO), OO.fQO.remove(uO, kO, aO), JS(OO, uO, kO, aO), IO = !0))
+           })), IO && DH(OO, OO.lQO, DO, MO, TO)
```

#### 1521. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13964-L13966` → after: `L13618-L13620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13618-L13620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13618-L13620) · [Before (L13964-L13966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13964-L13966)

```diff
-           var Dw = ww.SKw,
-             uw = ww.cKw,
-             jw = uw.count() + ww.OKw.count(),
+           var SO = OO.AQO,
+             HO = OO.lQO,
+             IO = HO.count() + OO.NQO.count(),
```

#### 1522. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13969` → after: `L13623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13623) · [Before (L13969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13969)

```diff
-           var ow = ww.eLw.Zt;
+           var kO = OO.nkO.EL;
```

#### 1523. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13972` → after: `L13626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13626) · [Before (L13972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13972)

```diff
-             var ew = ow[ww.GKw++ % ow.length],
+             var gO = kO[OO.yQO++ % kO.length],
```

#### 1524. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13976` → after: `L13630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13630) · [Before (L13976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13976)

```diff
-             if (!uw.includes(Qw, hw, Ew) && (!Dw(Qw - Pw, hw - Uw, Ew - Fw) && !ww.rKw.ht(Qw, hw, Ew) && (ww.cKw.add(Qw, hw, Ew), ww.RKw.remove(Qw, hw, Ew), cD(ww, Qw, hw, Ew), Kw = !0, ++jw > pw))) break
+             if (!HO.includes(zO, EO, PO) && (!SO(zO - DO, EO - MO, PO - TO) && !OO.rQO.gL(zO, EO, PO) && (OO.lQO.add(zO, EO, PO), OO.fQO.remove(zO, EO, PO), JS(OO, zO, EO, PO), QO = !0, ++IO > uO))) break
```

#### 1525. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13978` → after: `L13632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13632) · [Before (L13978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13978)

```diff
-           ww.GKw = ww.GKw % ow.length, Kw && Fu(ww, uw, Pw, Uw, Fw)
+           OO.yQO = OO.yQO % kO.length, QO && DH(OO, HO, DO, MO, TO)
```

#### 1526. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13980` → after: `L13634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13634) · [Before (L13980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13980)

```diff
-           var Dw = ww.RKw;
+           var SO = OO.fQO;
```

#### 1527. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13982` → after: `L13636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13636) · [Before (L13982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13982)

```diff
-           for (var uw = ww.rKw, jw = uw.nQ, pw = 0; pw < jw.length && Dw.count() < iD; pw++) {
+           for (var HO = OO.rQO, IO = HO.Qz, uO = 0; uO < IO.length && SO.count() < WS; uO++) {
```

#### 1528. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13984` → after: `L13638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13638) · [Before (L13984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13984)

```diff
-             ow.WUw = kD(ww, uw.uKw.Zt, ow.WUw, ow.i, ow.j, ow.k, uw.oKw)
+             kO.uMO = fS(OO, HO.oaO.EL, kO.uMO, kO.i, kO.j, kO.k, HO.baO)
```

#### 1529. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13986-L13988` → after: `L13640-L13642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13640-L13642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13640-L13642) · [Before (L13986-L13988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13986-L13988)

```diff
-           Dw.count() < iD && (ww.QLw = kD(ww, ww.pKw.Zt, ww.QLw, Pw, Uw, Fw, null));
-           uw.aKw(Dw, Du, Pw, Uw, Fw)
-         }(this, Uw, Fw, Dw), ou("addQueue")), this.ye.rY.atw(), this.MKw > 0) this.MKw--;
+           SO.count() < WS && (OO.OaO = fS(OO, OO.VaO.EL, OO.OaO, DO, MO, TO, null));
+           HO.gQO(SO, MH, DO, MO, TO)
+         }(this, MO, TO, SO), IH("addQueue")), this.yg.kR.zLO(), this.wQO > 0) this.wQO--;
```

#### 1530. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13993` → after: `L13647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13647) · [Before (L13993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13993)

```diff
-             Uw = ww.TKw.count() + ww.JKw.count() + ww.VKw.count();
+             MO = OO.dQO.count() + OO.qQO.count() + OO.hQO.count();
```

#### 1531. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13995` → after: `L13649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13649) · [Before (L13995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13995)

```diff
-           var Fw = ww.eLw.Zt;
+           var TO = OO.nkO.EL;
```

#### 1532. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L13998` → after: `L13652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13652) · [Before (L13998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L13998)

```diff
-             var jw = Fw[ww.vKw++ % Fw.length],
+             var IO = TO[OO.iQO++ % TO.length],
```

#### 1533. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14002` → after: `L13656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13656) · [Before (L14002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14002)

```diff
-               Kw = ww.LDw.HDw(pw, ow, Lw);
+               QO = OO.HSO.KSO(uO, kO, aO);
```

#### 1534. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14006` → after: `L13660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13660) · [Before (L14006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14006)

```diff
-           ww.vKw %= Fw.length
+           OO.iQO %= TO.length
```

#### 1535. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14009` → after: `L13663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13663) · [Before (L14009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14009)

```diff
-           ow = jw + this.Ktw;
+           kO = IO + this.TLO;
```

#### 1536. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14013` → after: `L13667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13667) · [Before (L14013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14013)

```diff
-         this.Ktw -= ww, this.Ktw <= 0 ? (this.MKw = this.mKw - 1, this.Ktw = this.fKw) : this.Ktw = Math.min(this.Ktw + this.BKw, this.fKw)
+         this.TLO -= OO, this.TLO <= 0 ? (this.wQO = this.CQO - 1, this.TLO = this.ZQO) : this.TLO = Math.min(this.TLO + this.KQO, this.ZQO)
```

#### 1537. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14015-L14016` → after: `L13669-L13670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13669-L13670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13669-L13670) · [Before (L14015-L14016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14015-L14016)

```diff
-       var ew = this.LDw.HDw(Uw, Fw, Dw);
-       this.dKw = !!ew, Lu("end", this), ou("end")
+       var gO = this.HSO.KSO(MO, TO, SO);
+       this.xQO = !!gO, uH("end", this), IH("end")
```

#### 1538. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14019` → after: `L13673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13673) · [Before (L14019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14019)

```diff
-         Pw = ww + this.zKw,
+         DO = OO + this.UQO,
```

#### 1539. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14021` → after: `L13675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13675) · [Before (L14021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14021)

```diff
-       this.ye.rY.Eow(Pw, Uw, Fw, Dw);
+       this.yg.kR.akO(DO, MO, TO, SO);
```

#### 1540. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14026` → after: `L13680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13680) · [Before (L14026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14026)

```diff
-     }, MD.prototype.Atw = function() {
+     }, AS.prototype.ELO = function() {
```

#### 1541. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14030-L14033` → after: `L13684-L13687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13684-L13687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13684-L13687) · [Before (L14030-L14033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14030-L14033)

```diff
-       var [Fw, Dw, uw] = this.lDw(ww, Pw, Uw);
-       return this.LDw.HDw(Fw, Dw, uw)
-     }, MD.prototype.vow = function(ww, Pw) {
-       this.ye.rY.xow(ww), TD(this, ww, Pw)
+       var [TO, SO, HO] = this.ZSO(OO, DO, MO);
+       return this.HSO.KSO(TO, SO, HO)
+     }, AS.prototype.ikO = function(OO, DO) {
+       this.yg.kR.ekO(OO), BS(this, OO, DO)
```

#### 1542. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14043` → after: `L13697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13697) · [Before (L14043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14043)

```diff
-         if (xD(ww, Fw, Dw, uw, tw, ew, Qw, jw), ww.RKw.count() >= iD) break
+         if (NS(OO, TO, SO, HO, LO, gO, zO, IO), OO.fQO.count() >= WS) break
```

#### 1543. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14051` → after: `L13705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13705) · [Before (L14051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14051)

```diff
-         Dw && !dD(Dw, Pw, Uw, Fw) || ww.eLw.includes(Pw, Uw, Fw) || ww.CKw.size > 0 && ww.CKw.has(Pw + "|" + Uw + "|" + Fw) || Dw && ww.rKw.nUw(Pw, Uw, Fw) || (vD(ww, Pw, Uw, Fw), ww.eLw.add(Pw, Uw, Fw), ww.RKw.add(Pw, Uw, Fw, !0))
+         SO && !KS(SO, DO, MO, TO) || OO.nkO.includes(DO, MO, TO) || OO.YQO.size > 0 && OO.YQO.has(DO + "|" + MO + "|" + TO) || SO && OO.rQO.aMO(DO, MO, TO) || (dS(OO, DO, MO, TO), OO.nkO.add(DO, MO, TO), OO.fQO.add(DO, MO, TO, !0))
```

#### 1544. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14055` → after: `L13709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13709) · [Before (L14055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14055)

```diff
-       var Dw = ww.eLw.yjw(Pw, Uw, Fw);
+       var SO = OO.nkO.fIO(DO, MO, TO);
```

#### 1545. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14058` → after: `L13712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13712) · [Before (L14058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14058)

```diff
-         uw === Pw && jw === Uw && pw === Fw || (ww.RKw.remove(uw, jw, pw), ww.tLw.remove(uw, jw, pw), ww.OKw.remove(uw, jw, pw), rD(ww, uw, jw, pw))
+         HO === DO && IO === MO && uO === TO || (OO.fQO.remove(HO, IO, uO), OO.GkO.remove(HO, IO, uO), OO.NQO.remove(HO, IO, uO), tS(OO, HO, IO, uO))
```

#### 1546. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14064` → after: `L13718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13718) · [Before (L14064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14064)

```diff
-       var Pw = ww.RKw;
+       var DO = OO.fQO;
```

#### 1547. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14066-L14069` → after: `L13720-L13723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13720-L13723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13720-L13723) · [Before (L14066-L14069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14066-L14069)

```diff
-       var Uw = ww.tLw.count(),
-         Fw = ww.TKw.count();
-       if (Uw >= ww.ZLw) return !0;
-       if (Fw >= ww.qKw) return !0;
+       var MO = OO.GkO.count(),
+         TO = OO.dQO.count();
+       if (MO >= OO.SaO) return !0;
+       if (TO >= OO.pQO) return !0;
```

#### 1548. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14072-L14074` → after: `L13726-L13728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13726-L13728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13726-L13728) · [Before (L14072-L14074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14072-L14074)

```diff
-         var Dw = ww.Bt,
-           uw = ww.Xk.ILw(),
-           jw = ww.ye.ELw,
+         var SO = OO.sL,
+           HO = OO.JR.qaO(),
+           IO = OO.yg.TaO,
```

#### 1549. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14079-L14081` → after: `L13733-L13735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13733-L13735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13733-L13735) · [Before (L14079-L14081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14079-L14081)

```diff
-           tw = ww.tLw.yjw(Pw, Uw, Fw);
-         !tw || tw[0] === Pw && tw[1] === Uw && tw[2] === Fw || ww.tLw.remove(tw[0], tw[1], tw[2]);
-         ww.tLw.add(Pw, Uw, Fw), ww.emit("worldDataNeeded", pw, uw, ow, Lw, Kw, jw), Lu("request")
+           LO = OO.GkO.fIO(DO, MO, TO);
+         !LO || LO[0] === DO && LO[1] === MO && LO[2] === TO || OO.GkO.remove(LO[0], LO[1], LO[2]);
+         OO.GkO.add(DO, MO, TO), OO.emit("worldDataNeeded", uO, HO, kO, aO, QO, IO), uH("request")
```

#### 1550. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14086-L14087` → after: `L13740-L13741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13740-L13741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13740-L13741) · [Before (L14086-L14087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14086-L14087)

```diff
-       var Pw = ww.OKw;
-       if (Pw.isEmpty() && (Pw = ww.cKw), Pw.isEmpty()) return !0;
+       var DO = OO.NQO;
+       if (DO.isEmpty() && (DO = OO.lQO), DO.isEmpty()) return !0;
```

#### 1551. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14093` → after: `L13747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13747) · [Before (L14093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14093)

```diff
-       var Uw = ww.VKw.Zt,
+       var MO = OO.hQO.EL,
```

#### 1552. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14095-L14097` → after: `L13749-L13751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13749-L13751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13749-L13751) · [Before (L14095-L14097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14095-L14097)

```diff
-         Dw = Fw ? ww.LDw.HDw(Fw[0], Fw[1], Fw[2]) : null;
-       if (ww.ye.rY.ADw(!(Dw && Dw.gow))) return ! function(ww) {
-         for (var Pw = ww.VKw.Zt, Uw = Pw.length - 1; Uw >= 0; Uw--) {
+         SO = TO ? OO.HSO.KSO(TO[0], TO[1], TO[2]) : null;
+       if (OO.yg.kR.CSO(!(SO && SO.gkO))) return ! function(OO) {
+         for (var DO = OO.hQO.EL, MO = DO.length - 1; MO >= 0; MO--) {
```

#### 1553. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14099-L14100` → after: `L13753-L13754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13753-L13754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13753-L13754) · [Before (L14099-L14100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14099-L14100)

```diff
-             Dw = ww.LDw.HDw(Fw[0], Fw[1], Fw[2]);
-           if (Dw && !Dw.qDw && !ww.cKw.includes(Fw[0], Fw[1], Fw[2])) return ID(ww, Dw), !0
+             SO = OO.HSO.KSO(TO[0], TO[1], TO[2]);
+           if (SO && !SO.USO && !OO.lQO.includes(TO[0], TO[1], TO[2])) return oS(OO, SO), !0
```

#### 1554. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14104-L14105` → after: `L13758-L13759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13758-L13759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13758-L13759) · [Before (L14104-L14105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14104-L14105)

```diff
-       var uw = ww.VKw;
-       if (uw.isEmpty() && (uw = ww.JKw), uw.isEmpty() && !Pw && (uw = ww.TKw), uw.isEmpty()) return !0;
+       var HO = OO.hQO;
+       if (HO.isEmpty() && (HO = OO.qQO), HO.isEmpty() && !DO && (HO = OO.dQO), HO.isEmpty()) return !0;
```

#### 1555. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14107-L14108` → after: `L13761-L13762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13761-L13762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13761-L13762) · [Before (L14107-L14108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14107-L14108)

```diff
-       if (!ww.cKw.includes(jw, pw, ow)) {
-         var Lw = ww.LDw.HDw(jw, pw, ow);
+       if (!OO.lQO.includes(IO, uO, kO)) {
+         var aO = OO.HSO.KSO(IO, uO, kO);
```

#### 1556. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14114` → after: `L13768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13768) · [Before (L14114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14114)

```diff
-       ww.TKw.remove(Pw, Uw, Fw), ww.JKw.remove(Pw, Uw, Fw), ww.VKw.remove(Pw, Uw, Fw)
+       OO.dQO.remove(DO, MO, TO), OO.qQO.remove(DO, MO, TO), OO.hQO.remove(DO, MO, TO)
```

#### 1557. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14118-L14124` → after: `L13772-L13778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13772-L13778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13772-L13778) · [Before (L14118-L14124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14118-L14124)

```diff
-       if (!Pw.qDw && !Pw.Pow) return !1;
-       if (ww.VKw.includes(Pw.i, Pw.j, Pw.k)) return !1;
-       if (Uw) return ww.TKw.remove(Pw.i, Pw.j, Pw.k), ww.JKw.remove(Pw.i, Pw.j, Pw.k), ww.VKw.add(Pw.i, Pw.j, Pw.k), !0;
-       if (ww.TKw.includes(Pw.i, Pw.j, Pw.k)) return !1;
-       if (ww.JKw.includes(Pw.i, Pw.j, Pw.k)) return !1;
-       var Fw = 26 === Pw.Kow ? ww.JKw : ww.TKw;
-       if (Fw.add(Pw.i, Pw.j, Pw.k), ww.xKw++, ww.xKw > 20) {
+       if (!DO.USO && !DO.buO) return !1;
+       if (OO.hQO.includes(DO.i, DO.j, DO.k)) return !1;
+       if (MO) return OO.dQO.remove(DO.i, DO.j, DO.k), OO.qQO.remove(DO.i, DO.j, DO.k), OO.hQO.add(DO.i, DO.j, DO.k), !0;
+       if (OO.dQO.includes(DO.i, DO.j, DO.k)) return !1;
+       if (OO.qQO.includes(DO.i, DO.j, DO.k)) return !1;
+       var TO = 26 === DO.IkO ? OO.qQO : OO.dQO;
+       if (TO.add(DO.i, DO.j, DO.k), OO.eQO++, OO.eQO > 20) {
```

#### 1558. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14126` → after: `L13780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13780) · [Before (L14126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14126)

```diff
-         ww.rKw.aKw(Fw, Du, Dw, uw, jw), ww.xKw = 0
+         OO.rQO.gQO(TO, MH, SO, HO, IO), OO.eQO = 0
```

#### 1559. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14132` → after: `L13786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13786) · [Before (L14132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14132)

```diff
-       return ww.Xk.release(Pw), !1
+       return OO.JR.release(DO), !1
```

#### 1560. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14134-L14136` → after: `L13788-L13790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13788-L13790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13788-L13790) · [Before (L14134-L14136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14134-L14136)

```diff
-     MD.prototype.KLw = function() {
-       for (this.OKw.cV(this.eLw), this.cKw.empty(), this.RKw.empty(), this.TKw.empty(), this.JKw.empty(), this.VKw.empty(), this.Ltw.clear(), this.CKw.clear(), this.yKw.clear(), this.lH = !1; !RD(this););
-       this.QLw = 0
+     AS.prototype.bkO = function() {
+       for (this.NQO.lF(this.nkO), this.lQO.empty(), this.fQO.empty(), this.dQO.empty(), this.qQO.empty(), this.hQO.empty(), this.MLO.clear(), this.YQO.clear(), this.WQO.clear(), this.YC = !1; !rS(this););
+       this.OaO = 0
```

#### 1561. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14148` → after: `L13802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13802) · [Before (L14148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14148)

```diff
-       var Dw = ww.LDw.HDw(Pw, Uw, Fw);
+       var SO = OO.HSO.KSO(DO, MO, TO);
```

#### 1562. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14150-L14151` → after: `L13804-L13805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13804-L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13804-L13805) · [Before (L14150-L14151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14150-L14151)

```diff
-         var uw = Dw.Be;
-         ww.emit("chunkBeingRemoved", Dw.yUw, Dw.Be, Dw.uC), ww.ye.vt.njw(Dw), Dw.dispose(), ww.Xk.release(uw), Lu("dispose"), uu(ww, Pw, Uw, Fw, null)
+         var HO = SO.wg;
+         OO.emit("chunkBeingRemoved", SO.iMO, SO.wg, SO.bY), OO.yg.YL.PIO(SO), SO.dispose(), OO.JR.release(HO), uH("dispose"), TH(OO, DO, MO, TO, null)
```

#### 1563. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14153` → after: `L13807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13807) · [Before (L14153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14153)

```diff
-       ww.LDw.vjw(Pw, Uw, Fw), ww.eLw.remove(Pw, Uw, Fw), ww.yKw.size > 0 && ww.yKw.delete(Pw + "|" + Uw + "|" + Fw), ww.cKw.remove(Pw, Uw, Fw), cD(ww, Pw, Uw, Fw),
+       OO.HSO.WIO(DO, MO, TO), OO.nkO.remove(DO, MO, TO), OO.WQO.size > 0 && OO.WQO.delete(DO + "|" + MO + "|" + TO), OO.lQO.remove(DO, MO, TO), JS(OO, DO, MO, TO),
```

#### 1564. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14156` → after: `L13810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13810) · [Before (L14156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14156)

```diff
-             uw = ww.Ltw.get(Dw);
+             HO = OO.MLO.get(SO);
```

#### 1565. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14160` → after: `L13814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13814) · [Before (L14160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14160)

```diff
-           ww.eLw.Zt.forEach((function(ww) {
+           OO.nkO.EL.forEach((function(OO) {
```

#### 1566. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14162-L14163` → after: `L13816-L13817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13816-L13817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13816-L13817) · [Before (L14162-L14163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14162-L14163)

```diff
-           })), null !== jw ? ww.Ltw.set(Dw, jw) : ww.Ltw.delete(Dw)
-         }(ww, Pw, Uw, Fw), ww.ye.RLw()
+           })), null !== IO ? OO.MLO.set(SO, IO) : OO.MLO.delete(SO)
+         }(OO, DO, MO, TO), OO.yg.iaO()
```

#### 1567. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14167` → after: `L13821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13821) · [Before (L14167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14167)

```diff
-       cD(ww, Pw.i, Pw.j, Pw.k), Pw.DLw(), Lu("mesh")
+       JS(OO, DO.i, DO.j, DO.k), DO.mkO(), uH("mesh")
```

#### 1568. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14171` → after: `L13825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13825) · [Before (L14171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14171)

```diff
-       return [this.XKw(ww), this.XKw(Pw), this.XKw(Uw)]
+       return [this.BQO(OO), this.BQO(DO), this.BQO(MO)]
```

#### 1569. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14175` → after: `L13829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13829) · [Before (L14175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14175)

```diff
-       return [this.NKw(ww), this.NKw(Pw), this.NKw(Uw)]
+       return [this.mQO(OO), this.mQO(DO), this.mQO(MO)]
```

#### 1570. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14179` → after: `L13833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13833) · [Before (L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14179)

```diff
-       return 0 | Math.floor(ww / this.Bt)
+       return 0 | Math.floor(OO / this.sL)
```

#### 1571. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14183` → after: `L13837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13837) · [Before (L14183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14183)

```diff
-       var Pw = this.Bt,
+       var DO = this.sL,
```

#### 1572. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14189` → after: `L13843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13843) · [Before (L14189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14189)

```diff
-       return ww >> this.bKw
+       return OO >> this.FQO
```

#### 1573. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14193` → after: `L13847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13847) · [Before (L14193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14193)

```diff
-       return ww & this.wtw
+       return OO & this.tQO
```

#### 1574. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14198` → after: `L13852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13852) · [Before (L14198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14198)

```diff
-       void 0 === Uw && ([Uw, Fw, Dw] = SD(ww)), Pw.Ojw(((ww, Pw, uw) => Du(Uw - ww, Fw - Pw, Dw - uw)), uw)
+       void 0 === MO && ([MO, TO, SO] = YS(OO)), DO.dIO(((OO, DO, HO) => MH(MO - OO, TO - DO, SO - HO)), HO)
```

#### 1575. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14203` → after: `L13857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13857) · [Before (L14203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14203)

```diff
-       for (var uw = !Dw || Dw && !Dw.jow, jw = -1; jw <= 1; jw++)
+       for (var HO = !SO || SO && !SO.TkO, IO = -1; IO <= 1; IO++)
```

#### 1576. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14207` → after: `L13861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13861) · [Before (L14207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14207)

```diff
-               var Lw = ww.LDw.HDw(Pw + jw, Uw + pw, Fw + ow);
+               var aO = OO.HSO.KSO(DO + IO, MO + uO, TO + kO);
```

#### 1577. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14209-L14211` → after: `L13863-L13865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13863-L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13863-L13865) · [Before (L14209-L14211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14209-L14211)

```diff
-                 uw && (Lw.qDw = !0, Lw.bpw = !0, ww.ye.rY.xow(Lw)), Dw && !Dw.oow.get(jw, pw, ow) && (Dw.Kow++, Dw.oow.set(jw, pw, ow, Lw));
-                 var Kw = Lw.oow.get(-jw, -pw, -ow);
-                 Dw && !Kw && (Lw.Kow++, Lw.oow.set(-jw, -pw, -ow, Dw), 26 === Lw.Kow && TD(ww, Lw)), !Dw && Kw && (Lw.Kow--, Lw.oow.set(-jw, -pw, -ow, null))
+                 HO && (aO.USO = !0, aO.VuO = !0, OO.yg.kR.ekO(aO)), SO && !SO.SkO.get(IO, uO, kO) && (SO.IkO++, SO.SkO.set(IO, uO, kO, aO));
+                 var QO = aO.SkO.get(-IO, -uO, -kO);
+                 SO && !QO && (aO.IkO++, aO.SkO.set(-IO, -uO, -kO, SO), 26 === aO.IkO && BS(OO, aO)), !SO && QO && (aO.IkO--, aO.SkO.set(-IO, -uO, -kO, null))
```

#### 1578. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14219` → after: `L13873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13873) · [Before (L14219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14219)

```diff
-       return ww === Pw ? (ww, Pw, Fw) => ww * ww + Pw * Pw + Fw * Fw <= Uw : ww > Pw ? (ww, Fw, Dw) => !(Math.abs(Fw) > Pw) && ww * ww + Fw * Fw + Dw * Dw <= Uw : (ww, Pw, Dw) => {
+       return OO === DO ? (OO, DO, TO) => OO * OO + DO * DO + TO * TO <= MO : OO > DO ? (OO, TO, SO) => !(Math.abs(TO) > DO) && OO * OO + TO * TO + SO * SO <= MO : (OO, DO, SO) => {
```

#### 1579. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14232-L14233` → after: `L13886-L13887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13886-L13887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13886-L13887) · [Before (L14232-L14233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14232-L14233)

```diff
-         var Uw = ww.LDw.HDw(Pw[0], Pw[1], Pw[2]);
-         Uw && (jw++, ow.push(Uw.eow), Uw.uow && Dw++, Uw.jow && uw++, 26 === Uw.Kow && pw++)
+         var MO = OO.HSO.KSO(DO[0], DO[1], DO[2]);
+         MO && (IO++, kO.push(MO.ukO), MO.MkO && SO++, MO.TkO && HO++, 26 === MO.IkO && uO++)
```

#### 1580. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14244` → after: `L13898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13898) · [Before (L14244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14244)

```diff
-     MD.prototype.ltw = function(ww, Pw) {
+     AS.prototype.PLO = function(OO, DO) {
```

#### 1581. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14246-L14249` → after: `L13900-L13903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13900-L13903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13900-L13903) · [Before (L14246-L14249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14246-L14249)

```diff
-         Fw = this.Ltw.get(Uw);
-       return void 0 !== Fw ? Fw : null
-     }, MD.prototype.Wt = function() {
-       console.log("World report - playerChunkLoaded: ", this.dKw), pu(this, "  known:     ", this.eLw.Zt, !0), pu(this, "  to request:", this.RKw.Zt, 0), pu(this, "  to remove: ", this.cKw.Zt, 0), pu(this, "  invalid:   ", this.OKw.Zt, 0), pu(this, "  creating:  ", this.tLw.Zt, 0 … [truncated]
+         TO = this.MLO.get(MO);
+       return void 0 !== TO ? TO : null
+     }, AS.prototype.xL = function() {
+       console.log("World report - playerChunkLoaded: ", this.xQO), HH(this, "  known:     ", this.nkO.EL, !0), HH(this, "  to request:", this.fQO.EL, 0), HH(this, "  to remove: ", this.lQO.EL, 0), HH(this, "  invalid:   ", this.NQO.EL, 0), HH(this, "  creating:  ", this.GkO.EL, 0 … [truncated]
```

#### 1582. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14251` → after: `L13905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13905) · [Before (L14251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14251)

```diff
-     var ou = (0, fP.i)(0, "world ticks:", 1),
+     var IH = (0, jD.k)(0, "world ticks:", 1),
```

#### 1583. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14253` → after: `L13907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13907) · [Before (L14253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14253)

```diff
-       Ku = Uw(9368);
+       kH = MO(9422);
```

#### 1584. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14257` → after: `L13911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13911) · [Before (L14257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14257)

```diff
-         return null !== (ww = (0, ew.f)().JH) && void 0 !== ww && ww.ezTowering && gP.d.get("clientEscMenuOptions").ezTowering ? "jump" : null
+         return null !== (OO = (0, gO.f)().rC) && void 0 !== OO && OO.ezTowering && PD.e.get("clientEscMenuOptions").ezTowering ? "jump" : null
```

#### 1585. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14261` → after: `L13915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13915) · [Before (L14261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14261)

```diff
-           Fw = Uw.fR;
+           TO = MO.hN;
```

#### 1586. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14263-L14267` → after: `L13917-L13921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13917-L13921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13917-L13921) · [Before (L14263-L14267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14263-L14267)

```diff
-         if (!Uw.st.pR(Fw.JR) || Gw.h[Fw.JR].canBePlacedOver) return null;
-         const Dw = Uw.nC,
-           [uw, jw, pw] = Fw.lQ;
-         if (jw !== Math.floor(Uw.vY.pH(Dw)[1])) return null;
-         const ow = Uw.vY.Qpw(Dw);
+         if (!MO.pL.fN(TO.wq) || dO.j[TO.wq].canBePlacedOver) return null;
+         const SO = MO.wW,
+           [HO, IO, uO] = TO.Ez;
+         if (IO !== Math.floor(MO.pU.gC(SO)[1])) return null;
+         const kO = MO.pU.kuO(SO);
```

#### 1587. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14271` → after: `L13925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13925) · [Before (L14271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14271)

```diff
-         if (Uw.vY.pDw(Dw).resting[1] >= 0 && !0 !== Uw.st.eE(Fw.JR)) return null;
+         if (MO.pU.DSO(SO).resting[1] >= 0 && !0 !== MO.pL.LP(TO.wq)) return null;
```

#### 1588. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14273` → after: `L13927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13927) · [Before (L14273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14273)

```diff
-         const Kw = (ww, Pw, Fw) => Uw.eW([ww, Pw, Fw]),
+         const QO = (OO, DO, TO) => MO.Xp([OO, DO, TO]),
```

#### 1589. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14275-L14277` → after: `L13929-L13931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13929-L13931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13929-L13931) · [Before (L14275-L14277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14275-L14277)

```diff
-         if (0 !== tw && !Gw.h[tw].pe && !Gw.h[tw].canBePlacedOver || yU(Kw, Fw.position, Fw.normal, ww)) return null;
-         const Qw = Uw.st.Ljw(ww);
-         return Uw.vY.RPw(uw, jw, pw, Qw) && (0, ew.e)().playerCanPlaceItem(Dw, uw, jw, pw, ww, !0) && this.liftsOnto(uw, jw, pw, ww) ? {
+         if (0 !== LO && !dO.j[LO].bL && !dO.j[LO].canBePlacedOver || hM(QO, TO.position, TO.normal, OO)) return null;
+         const zO = MO.pL.HIO(OO);
+         return MO.pU.eDO(HO, IO, uO, zO) && (0, gO.e)().playerCanPlaceItem(SO, HO, IO, uO, OO, !0) && this.liftsOnto(HO, IO, uO, OO) ? {
```

#### 1590. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14285-L14286` → after: `L13939-L13940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13939-L13940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13939-L13940) · [Before (L14285-L14286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14285-L14286)

```diff
-           Pw = ww.nC,
-           Uw = ww.vY.Epw(Pw),
+           DO = OO.wW,
+           MO = OO.pU.auO(DO),
```

#### 1591. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14288` → after: `L13942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13942) · [Before (L14288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14288)

```diff
-         return !Uw._flying && !(0, Ku.d)(!0 === Fw.getClientPredictedOption(Pw, "creative"), Uw.physicsState.type) && Fw.getClientPredictedOption(Pw, "jumpAmount") > 0
+         return !MO._flying && !(0, kH.g)(!0 === TO.getClientPredictedOption(DO, "creative"), MO.physicsState.type) && TO.getClientPredictedOption(DO, "jumpAmount") > 0
```

#### 1592. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14294-L14295` → after: `L13948-L13949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13948-L13949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13948-L13949) · [Before (L14294-L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14294-L14295)

```diff
-             Tt: jw,
-             Sh: pw
+             qL: IO,
+             YE: uO
```

#### 1593. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14297-L14298` → after: `L13951-L13952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13951-L13952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13951-L13952) · [Before (L14297-L14298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14297-L14298)

```diff
-           ow = Dw.vY.pDw(Dw.nC);
-         if (!((Lw = ow).oDw && Lw.Lt > 0 && Lw.depenetrate && null === Lw.tuw)) return !1;
+           kO = SO.pU.DSO(SO.wW);
+         if (!((aO = kO).SSO && aO.IQ > 0 && aO.depenetrate && null === aO.uHO)) return !1;
```

#### 1594. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14318-L14321` → after: `L13972-L13975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13972-L13975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13972-L13975) · [Before (L14318-L14321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14318-L14321)

```diff
-           if (Kw !== ww || tw !== Pw || ew !== Uw) return jw.kh(Kw, tw, ew);
-           const Qw = Dw.st.eE(Fw);
-           return zD(ww, Pw, Uw, Fw, Qw, jw.JLw, jw.oD, jw.ptw)
-         }), uw.VLw, ow.oh);
+           if (QO !== OO || LO !== DO || gO !== MO) return IO.fE(QO, LO, gO);
+           const zO = SO.pL.LP(TO);
+           return yS(OO, DO, MO, TO, zO, IO.kMO, IO.NH, IO.OLO)
+         }), HO.laO, kO.aE);
```

#### 1595. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14325-L14329` → after: `L13979-L13983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13979-L13983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13979-L13983) · [Before (L14325-L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14325-L14329)

```diff
-     Uw(44005);
-     (0, Iw.g)(["Wood Crossbow", "Stone Crossbow", "Iron Crossbow", "Gold Crossbow", "Diamond Crossbow"], "Crossbow"), Iw.h["Timed Spike Bomb"].id, (0, Iw.g)(["Wood Bow", "Stone Bow", "Iron Bow", "Gold Bow", "Diamond Bow"], "Bow");
-     Uw(45538), Uw(833);
-     var tu = Uw(38136);
-     const eu = new tu.i((function() {
+     MO(44106);
+     (0, oO.j)(["Wood Crossbow", "Stone Crossbow", "Iron Crossbow", "Gold Crossbow", "Diamond Crossbow"], "Crossbow"), oO.l["Timed Spike Bomb"].id, (0, oO.j)(["Wood Bow", "Stone Bow", "Iron Bow", "Gold Bow", "Diamond Bow"], "Bow");
+     MO(45611), MO(718);
+     var aH = MO(38587);
+     const QH = new aH.f((function() {
```

#### 1596. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14332` → after: `L13986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13986) · [Before (L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14332)

```diff
-       Pw.pT = ww, Pw.eT = ww
+       DO.mq = OO, DO.Fq = OO
```

#### 1597. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14334-L14337` → after: `L13988-L13991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13988-L13991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13988-L13991) · [Before (L14334-L14337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14334-L14337)

```diff
-     Uw(42022), Uw(45135);
-     Uw(44925);
-     ow().create(), ow().create(), new Ew.m(0, .6, .5), new Ew.m(0, .5 * -Math.PI, Math.PI), new Ew.m(.12, .12, .12);
-     Uw(45543);
+     MO(42084), MO(45164);
+     MO(44973);
+     kO().create(), kO().create(), new PO.k(0, .6, .5), new PO.k(0, .5 * -Math.PI, Math.PI), new PO.k(.12, .12, .12);
+     MO(45619);
```

#### 1598. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14342` → after: `L13996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R13996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L13996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L13996) · [Before (L14342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14342)

```diff
-     var hu = Uw(475);
+     var gH = MO(395);
```

#### 1599. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14369` → after: `L14023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14023) · [Before (L14369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14369)

```diff
-         zh: 2.5,
+         yE: 2.5,
```

#### 1600. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14400` → after: `L14054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14054) · [Before (L14400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14400)

```diff
-           blendMode: yw.g.OneOne
+           blendMode: rO.h.OneOne
```

#### 1601. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14420` → after: `L14074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14074) · [Before (L14420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14420)

```diff
-     Qu.Freeze, Object.fromEntries(Mw.t.map((ww => [(0, lw.fc)(ww), {
+     LH.Freeze, Object.fromEntries(RO.t.map((OO => [(0, KO.hc)(OO), {
```

#### 1602. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14423` → after: `L14077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14077) · [Before (L14423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14423)

```diff
-     }]))), Object.fromEntries(hu.h.map((ww => [ww, Au])));
+     }]))), Object.fromEntries(gH.g.map((OO => [OO, CH])));
```

#### 1603. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14435-L14436` → after: `L14089-L14090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14089-L14090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14089-L14090) · [Before (L14435-L14436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14435-L14436)

```diff
-       const Zw = ww.vY.gpw(Pw.hDw),
-         gw = ww.vY.iFw(Pw.hDw),
+       const xO = OO.pU.LuO(DO.gSO),
+         XO = OO.pU.RTO(DO.gSO),
```

#### 1604. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14441-L14443` → after: `L14095-L14097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14095-L14097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14095-L14097) · [Before (L14441-L14443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14441-L14443)

```diff
-           const Uw = ww.vY.zpw(Pw.hDw).selectedItem;
-           hw = null === Uw || void 0 === Uw ? void 0 : Uw.typeObj, Ew = null !== (nw = null === Uw || void 0 === Uw || null === (sw = Uw.attributes) || void 0 === sw || null === (aw = sw.customAttributes) || void 0 === aw ? void 0 : aw.enchantmentTier) && void 0 !== nw ? nw : nul … [truncated]
-         } else Pw.networkedHeldItemName && (hw = Lw.s[Pw.networkedHeldItemName], Ew = Pw.networkedHeldItemEnchantmentTier);
+           const MO = OO.pU.AuO(DO.gSO).selectedItem;
+           EO = null === MO || void 0 === MO ? void 0 : MO.typeObj, PO = null !== (wO = null === MO || void 0 === MO || null === (CO = MO.attributes) || void 0 === CO || null === (ZO = CO.customAttributes) || void 0 === ZO ? void 0 : ZO.enchantmentTier) && void 0 !== wO ? wO : nul … [truncated]
+         } else DO.networkedHeldItemName && (EO = aO.o[DO.networkedHeldItemName], PO = DO.networkedHeldItemEnchantmentTier);
```

#### 1605. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14445` → after: `L14099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14099) · [Before (L14445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14445)

```diff
-       const Aw = gw && ww.vY.qpw(Pw.hDw).getSelectedSlotIndex() !== Pw._lastInvenIdx,
+       const sO = XO && OO.pU.CuO(DO.gSO).getSelectedSlotIndex() !== DO._lastInvenIdx,
```

#### 1606. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14448-L14453` → after: `L14102-L14107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14102-L14107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14102-L14107) · [Before (L14448-L14453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14448-L14453)

```diff
-       (((null === (Uw = hw) || void 0 === Uw ? void 0 : Uw.name) || null) !== Pw.heldItemName || Aw || Hw) && (Pw.YB !== Pw.fistItem && ((null === (qw = hw) || void 0 === qw ? void 0 : qw.meta.rootId) !== ww.bloxd.getMetaInfo(Pw.heldItemName).rootId || Aw || Hw) && Pw.YB.reset(), … [truncated]
-       gw && (Pw._lastInvenIdx = ww.vY.qpw(Pw.hDw).getSelectedSlotIndex()), Pw.heldItemName = null !== (Fw = null === (Dw = hw) || void 0 === Dw ? void 0 : Dw.name) && void 0 !== Fw ? Fw : null, Pw.heldItemEnchantmentTier = Ew;
-       const Sw = hw && !(0, Lw.p)(hw.type) ? hw.FZ : void 0,
-         iw = Ww ? (0, jw.i)(Pw.hDw) : null,
-         kw = iw ? Lw.s[iw].FZ : void 0,
-         xw = Ww && null !== (uw = null === (pw = ww.ee[ww.nC]) || void 0 === pw || null === (tw = pw[Pw.hDw]) || void 0 === tw ? void 0 : tw._glowingEffect) && void 0 !== uw && uw ? iU : void 0;
+       (((null === (MO = EO) || void 0 === MO ? void 0 : MO.name) || null) !== DO.heldItemName || sO || AO) && (DO.lK !== DO.fistItem && ((null === (RO = EO) || void 0 === RO ? void 0 : RO.meta.rootId) !== OO.bloxd.getMetaInfo(DO.heldItemName).rootId || sO || AO) && DO.lK.reset(), … [truncated]
+       XO && (DO._lastInvenIdx = OO.pU.CuO(DO.gSO).getSelectedSlotIndex()), DO.heldItemName = null !== (TO = null === (SO = EO) || void 0 === SO ? void 0 : SO.name) && void 0 !== TO ? TO : null, DO.heldItemEnchantmentTier = PO;
+       const fO = EO && !(0, aO.m)(EO.type) ? EO.Ox : void 0,
+         NO = pO ? (0, IO.g)(DO.gSO) : null,
+         lO = NO ? aO.o[NO].Ox : void 0,
+         dO = pO && null !== (HO = null === (uO = OO.Mg[OO.wW]) || void 0 === uO || null === (LO = uO[DO.gSO]) || void 0 === LO ? void 0 : LO._glowingEffect) && void 0 !== HO && HO ? WM : void 0;
```

#### 1607. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14456-L14457` → after: `L14110-L14111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14110-L14111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14110-L14111) · [Before (L14456-L14457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14456-L14457)

```diff
-         const Dw = null !== ww && void 0 !== ww ? ww : ow().create();
-         return ow().max(Dw, null !== Pw && void 0 !== Pw ? Pw : ow().ZERO, null !== Uw && void 0 !== Uw ? Uw : ow().ZERO), ow().max(Dw, Dw, null !== Fw && void 0 !== Fw ? Fw : ow().ZERO), ow().scale(Dw, Dw, SU), Dw
+         const SO = null !== OO && void 0 !== OO ? OO : kO().create();
+         return kO().max(SO, null !== DO && void 0 !== DO ? DO : kO().ZERO, null !== MO && void 0 !== MO ? MO : kO().ZERO), kO().max(SO, SO, null !== TO && void 0 !== TO ? TO : kO().ZERO), kO().scale(SO, SO, YM), SO
```

#### 1608. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14459-L14460` → after: `L14113-L14114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14113-L14114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14113-L14114) · [Before (L14459-L14460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14459-L14460)

```diff
-       const Gw = null !== (ew = null === (Qw = ww.vY.tpw(Pw.hDw)) || void 0 === Qw ? void 0 : Qw.isReplayLocalPlayer) && void 0 !== ew && ew;
-       if (Pw.hDw === ww.nC || Gw) {
+       const qO = null !== (gO = null === (zO = OO.pU.SuO(DO.gSO)) || void 0 === zO ? void 0 : zO.isReplayLocalPlayer) && void 0 !== gO && gO;
+       if (DO.gSO === OO.wW || qO) {
```

#### 1609. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14462-L14463` → after: `L14116-L14117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14116-L14117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14116-L14117) · [Before (L14462-L14463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14462-L14463)

```diff
-           vuw: Uw
-         } = ww.vt, {
+           lHO: MO
+         } = OO.YL, {
```

#### 1610. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14467-L14471` → after: `L14121-L14125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14121-L14125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14121-L14125) · [Before (L14467-L14471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14467-L14471)

```diff
-         } = ww.JH;
-         ow().copy(ww.vt.yuw, null !== xw && void 0 !== xw ? xw : ow().ZERO);
-         const pw = Ww ? Fw : null,
-           Kw = Ww && "number" === typeof Dw ? Dw : null,
-           tw = Ww && "number" === typeof uw ? uw : null,
+         } = OO.rC;
+         kO().copy(OO.YL.qHO, null !== dO && void 0 !== dO ? dO : kO().ZERO);
+         const uO = pO ? TO : null,
+           QO = pO && "number" === typeof SO ? SO : null,
+           LO = pO && "number" === typeof HO ? HO : null,
```

#### 1611. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14473-L14475` → after: `L14127-L14129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14127-L14129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14127-L14129) · [Before (L14473-L14475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14473-L14475)

```diff
-             const Uw = Pw && !(0, Lw.p)(Pw.type) ? mu(Pw) : null,
-               Fw = (0, jw.i)(ww),
-               Dw = Fw ? mu(Lw.s[Fw]) : null;
+             const MO = DO && !(0, aO.m)(DO.type) ? RH(DO) : null,
+               TO = (0, IO.g)(OO),
+               SO = TO ? RH(aO.o[TO]) : null;
```

#### 1612. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14483-L14484` → after: `L14137-L14138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14137-L14138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14137-L14138) · [Before (L14483-L14484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14483-L14484)

```diff
-           }(Pw.hDw, hw) : null;
-         if (ew ? (ww.vt.Ouw = null !== Kw && void 0 !== Kw ? Kw : ew.range, ww.vt.Cuw = null !== tw ? Hu(tw) : ew.coneCos) : (ww.vt.Ouw = null !== Kw && void 0 !== Kw ? Kw : 0, ww.vt.Cuw = 0), pw) ow().scale(Uw, (0, lw.M)(pw), 15);
+           }(DO.gSO, EO) : null;
+         if (gO ? (OO.YL.rHO = null !== QO && void 0 !== QO ? QO : gO.range, OO.YL.dHO = null !== LO ? UH(LO) : gO.coneCos) : (OO.YL.rHO = null !== QO && void 0 !== QO ? QO : 0, OO.YL.dHO = 0), uO) kO().scale(MO, (0, KO.V)(uO), 15);
```

#### 1613. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14488-L14489` → after: `L14142-L14143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14142-L14143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14142-L14143) · [Before (L14488-L14489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14488-L14489)

```diff
-             yuw: Pw
-           } = ww.vt;
+             qHO: DO
+           } = OO.YL;
```

#### 1614. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14497` → after: `L14151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14151) · [Before (L14497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14497)

```diff
-       if (!ww || void 0 === ww.spotlightRange || !ww.FZ) return null;
+       if (!OO || void 0 === OO.spotlightRange || !OO.Ox) return null;
```

#### 1615. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14500` → after: `L14154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14154) · [Before (L14500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14500)

```diff
-         colour: ww.FZ,
+         colour: OO.Ox,
```

#### 1616. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14505` → after: `L14159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14159) · [Before (L14505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14505)

```diff
-     var fu = Uw(44748);
+     var jH = MO(44794);
```

#### 1617. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14508` → after: `L14162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14162) · [Before (L14508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14508)

```diff
-         this.bloxd = ww, this.eId = Pw, this.lifeformType = void 0, this.ye = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.multilineTextBoxSub = void 0, this.lifeformType = Uw, this.ye = ww.ye
+         this.bloxd = OO, this.eId = DO, this.lifeformType = void 0, this.yg = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.multilineTextBoxSub = void 0, this.lifeformType = MO, this.yg = OO.yg
```

#### 1618. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14512` → after: `L14166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14166) · [Before (L14512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14512)

```diff
-         !this.bloxd.getEntityName(this.eId) && Pw.defaultName && this.bloxd.setEntityName(this.eId, Pw.defaultName), this.ye.vY.add([ww.x, ww.y, ww.z], Pw.physicsBodyDimensions.width, Pw.physicsBodyDimensions.height, null, null, !1, !0, this.eId), this.ye.vY.O4(this.eId, this.ye. … [truncated]
+         !this.bloxd.getEntityName(this.eId) && DO.defaultName && this.bloxd.setEntityName(this.eId, DO.defaultName), this.yg.pU.add([OO.x, OO.y, OO.z], DO.physicsBodyDimensions.width, DO.physicsBodyDimensions.height, null, null, !1, !0, this.eId), this.yg.pU.rG(this.eId, this.yg. … [truncated]
```

#### 1619. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14515-L14518` → after: `L14169-L14172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14169-L14172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14169-L14172) · [Before (L14515-L14518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14515-L14518)

```diff
-           const Uw = this.ye.vt.yV,
-             Fw = null !== (ww = null === (Pw = this.ye.vY.o4(this.eId)) || void 0 === Pw ? void 0 : Pw.GV) && void 0 !== ww ? ww : null,
-             Dw = (0, Rw.d)(this.eId);
-           null === Fw && console.error(`Error: ${this.eId} not ready for pickability change to ${Dw}`), Uw.setPickable(Fw, Dw)
+           const MO = this.yg.YL.jF,
+             TO = null !== (OO = null === (DO = this.yg.pU.wG(this.eId)) || void 0 === DO ? void 0 : DO.kF) && void 0 !== OO ? OO : null,
+             SO = (0, cO.g)(this.eId);
+           null === TO && console.error(`Error: ${this.eId} not ready for pickability change to ${SO}`), MO.setPickable(TO, SO)
```

#### 1620. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14520` → after: `L14174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14174) · [Before (L14520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14520)

```diff
-         this.canAttackSub = dw.l.subscribe(`otherEntitySettings|${this.eId}|canAttack`, Uw), this.interactableSub = dw.l.subscribe(`otherEntitySettings|${this.eId}|interactable`, Uw), this.multilineTextBoxSub = (0, fu.h)(this.ye, this.eId), (0, jw.k)(this.lifeformType, this.ye, t … [truncated]
+         this.canAttackSub = UO.k.subscribe(`otherEntitySettings|${this.eId}|canAttack`, MO), this.interactableSub = UO.k.subscribe(`otherEntitySettings|${this.eId}|interactable`, MO), this.multilineTextBoxSub = (0, jH.h)(this.yg, this.eId), (0, IO.k)(this.lifeformType, this.yg, t … [truncated]
```

#### 1621. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14523` → after: `L14177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14177) · [Before (L14523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14523)

```diff
-         const Uw = this.ye.vY.Qpw(this.eId);
+         const MO = this.yg.pU.kuO(this.eId);
```

#### 1622. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14527-L14528` → after: `L14181-L14182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14181-L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14181-L14182) · [Before (L14527-L14528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14527-L14528)

```diff
-             if ("yRotation" === ww ? Uw.heading = Pw : void 0 !== Uw[ww] && (Uw[ww] = Pw), "armSwinging" === ww && Pw) {
-               const ww = this.ye.vY.Hpw(this.eId);
+             if ("yRotation" === OO ? MO.heading = DO : void 0 !== MO[OO] && (MO[OO] = DO), "armSwinging" === OO && DO) {
+               const OO = this.yg.pU.wuO(this.eId);
```

#### 1623. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14530` → after: `L14184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14184) · [Before (L14530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14530)

```diff
-             } else if ("xRotation" === ww || "yRotation" === ww || "zRotation" === ww)(0, fu.l)(this.ye, this.eId, ww, Pw);
+             } else if ("xRotation" === OO || "yRotation" === OO || "zRotation" === OO)(0, jH.l)(this.yg, this.eId, OO, DO);
```

#### 1624. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14533-L14534` → after: `L14187-L14188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14187-L14188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14187-L14188) · [Before (L14533-L14534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14533-L14534)

```diff
-               const ww = this.ye.vY.ypw(this.eId);
-               ww.networkedHeldItemName = Pw, qu(this.ye, ww)
+               const OO = this.yg.pU.duO(this.eId);
+               OO.networkedHeldItemName = DO, sH(this.yg, OO)
```

#### 1625. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14536-L14537` → after: `L14190-L14191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14190-L14191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14190-L14191) · [Before (L14536-L14537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14536-L14537)

```diff
-               const ww = this.ye.vY.ypw(this.eId);
-               ww.networkedHeldItemEnchantmentTier = Pw, qu(this.ye, ww)
+               const OO = this.yg.pU.duO(this.eId);
+               OO.networkedHeldItemEnchantmentTier = DO, sH(this.yg, OO)
```

#### 1626. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14543` → after: `L14197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14197) · [Before (L14543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14543)

```diff
-         this.ye.vY.deleteEntity(this.eId), dw.l.Kt(`lifeformDisposed|${(0,uw.b)(this.eId)}`), "Player" === this.lifeformType && dw.l.Kt("playerNamesUpdated"), dw.l.unsubscribe(this.canAttackSub), dw.l.unsubscribe(this.interactableSub), dw.l.unsubscribe(this.multilineTextBoxSub)
+         this.yg.pU.deleteEntity(this.eId), UO.k.kL(`lifeformDisposed|${(0,HO.e)(this.eId)}`), "Player" === this.lifeformType && UO.k.kL("playerNamesUpdated"), UO.k.unsubscribe(this.canAttackSub), UO.k.unsubscribe(this.interactableSub), UO.k.unsubscribe(this.multilineTextBoxSub)
```

#### 1627. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14546-L14548` → after: `L14200-L14202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14200-L14202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14200-L14202) · [Before (L14546-L14548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14546-L14548)

```diff
-         this.bloxd.setEntityName(this.eId, ww), this.bloxd.setEntityName((0, uw.b)(this.eId), ww);
-         const Pw = this.ye.vY;
-         if (Pw.Cpw(this.eId)) dw.l.Kt(`entityNameChanged|${this.eId}`);
+         this.bloxd.setEntityName(this.eId, OO), this.bloxd.setEntityName((0, HO.e)(this.eId), OO);
+         const DO = this.yg.pU;
+         if (DO.huO(this.eId)) UO.k.kL(`entityNameChanged|${this.eId}`);
```

#### 1628. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14551` → after: `L14205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14205) · [Before (L14551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14551)

```diff
-           Pw.O4(this.eId, Pw.names.entityName, {
+           DO.rG(this.eId, DO.names.entityName, {
```

#### 1629. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14555` → after: `L14209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14209) · [Before (L14555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14555)

```diff
-         "Player" === this.lifeformType && dw.l.Kt("playerNamesUpdated")
+         "Player" === this.lifeformType && UO.k.kL("playerNamesUpdated")
```

#### 1630. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14558-L14559` → after: `L14212-L14213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14212-L14213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14212-L14213) · [Before (L14558-L14559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14558-L14559)

```diff
-     var zu, Yu, Su = Uw(45154),
-       iu = Uw(45060);
+     var yH, iH, YH = MO(45190),
+       WH = MO(45094);
```

#### 1631. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14569` → after: `L14223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14223) · [Before (L14569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14569)

```diff
-             const Fw = ww.vY.getState(Pw, "rigAnimation");
+             const TO = OO.pU.getState(DO, "rigAnimation");
```

#### 1632. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14571-L14572` → after: `L14225-L14226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14225-L14226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14225-L14226) · [Before (L14571-L14572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14571-L14572)

```diff
-           }(this.ye, this.eId, null !== (Uw = Mw.n[Pw]) && void 0 !== Uw ? Uw : null)
-         } else "armSwinging" === ww && Pw && !this.ye.vY.Hpw(this.eId) && BU(this.ye, this.eId, iu.n)
+           }(this.yg, this.eId, null !== (MO = RO.k[DO]) && void 0 !== MO ? MO : null)
+         } else "armSwinging" === OO && DO && !this.yg.pU.wuO(this.eId) && eM(this.yg, this.eId, WH.j)
```

#### 1633. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14576` → after: `L14230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14230) · [Before (L14576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14576)

```diff
-         return this.ye.vY.getState(this.eId, ww.meshMetadata.type).GV
+         return this.yg.pU.getState(this.eId, OO.meshMetadata.type).kF
```

#### 1634. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14579` → after: `L14233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14233) · [Before (L14579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14579)

```diff
-         jw.c[this.mobType].meshApi.updateVariation(this.getThinObjectId(), this.mobType, ww)
+         IO.e[this.mobType].meshApi.updateVariation(this.getThinObjectId(), this.mobType, OO)
```

#### 1635. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14582` → after: `L14236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14236) · [Before (L14582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14582)

```diff
-     const xu = [1, "b", 0, 41, 36, 124, "h", "e", 6, "d", 8, 255, "length", 2, 3, 4, "undefined", void 0, "c", 34, 229, 63, "fromCodePoint", 7, 12, "push", 199, "a", 9, "g", 91, 8191, 88, 13, 14, 37, 242, 185, "f", 116, 182, 27, "i", 104, !0, 188, 138, 23, null, 158, 141, 5, 10,  … [truncated]
+     const NH = [94, 0, 1, 8, 239, "a", 9, "g", 118, "f", "d", 255, "length", "b", 41, 87, 156, "e", "undefined", void 0, 188, 3, 2, 63, 6, "fromCodePoint", 7, 12, "push", 83, 235, "c", 98, 91, 92, 78, 8191, 88, 13, 14, 20, 140, 165, 5, 4, null, 35, "i", 73, "j", 69, 186, !1, 16,  … [truncated]
```

#### 1636. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14585` → after: `L14239-L14271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14239-L14271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14239-L14271) · [Before (L14585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14585)

```diff
-       return ww[xu[12]] = xu[0], typeof cu !== xu[16] && cu ? (new cu).decode(new Tu(ww[xu[2]])) : typeof Ju !== xu[16] && Ju ? Ju.from(ww[xu[2]]).toString("utf-8") : Iu(ww[xu[2]])
+       return OO[NH[12]] = NH[2], typeof yH[OO[NH[1]]] === NH[18] ? yH[OO[NH[1]]] = function(...OO) {
+         for (rH(OO[NH[12]] = NH[2], OO[NH[5]] = 'LB=uWP9&y1+A8SC7g/zekE|r<`5Ic#tbv!)"0oq2QJxw[lF(pD6N4@:MRT3i%Y,GVjf]O$mnsHZKh*^}.XUd_?>;~{a', OO[-NH[0]] = "" + (OO[NH[1]] || ""), OO[NH[4]] = OO[-NH[0]].length, OO[NH[10]] = [], OO[NH[8]] = NH[1], OO[NH[9]] = NH[1], OO[NH[7]] = -N … [truncated]
+           if (OO[NH[6]] = OO[NH[5]].indexOf(OO[-NH[0]][OO[NH[3]]]), OO[NH[6]] !== -NH[2])
+             if (OO[NH[7]] < NH[1]) OO[NH[7]] = OO[NH[6]];
+             else {
+               rH(OO[NH[7]] += OO[NH[6]] * NH[33], OO[NH[8]] |= OO[NH[7]] << OO[NH[9]], OO[NH[9]] += (OO[NH[7]] & NH[36]) > NH[37] ? NH[38] : NH[39]);
+               do {
+                 rH(OO[NH[10]].push(OO[NH[8]] & NH[11]), OO[NH[8]] >>= NH[3], OO[NH[9]] -= NH[3])
+               } while (OO[NH[9]] > NH[26]);
+               OO[NH[7]] = -NH[2]
+             } return OO[NH[7]] > -NH[2] && OO[NH[10]].push((OO[NH[8]] | OO[NH[7]] << OO[NH[9]]) & NH[11]), dH(OO[NH[10]])
+       }(iH[OO[NH[1]]]) : yH[OO[NH[1]]]
+     }
+ 
+     function dH(...OO) {
+       return OO[NH[12]] = NH[2], typeof mH !== NH[18] && mH ? (new mH).decode(new FH(OO[NH[1]])) : typeof tH !== NH[18] && tH ? tH.from(OO[NH[1]]).toString("utf-8") : VH(OO[NH[1]])
+ ... (17 more added lines; see GitHub link above)
```

#### 1637. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14593-L14594` → after: `L14279-L14280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14279-L14280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14279-L14280) · [Before (L14593-L14594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14593-L14594)

```diff
-     Cu(zu = {}, Yu = ["$s:Ws=V}CV<", "`D+57.*6hmuUS9QKz5Bg", "iZ2N;1XT6?7r?d9]i<C5+EGres6gh2ND?<K(<JQP?1|]bfg4ZHx1_/9eQ", 'PFUrsP4O]y;UPW1<Jz/"7Pg:g7`}5dWv)?O4=!I=_G*Z42*DSY', '~p$Cf6a=P79i]."DZVZ{.!eGPV%+oZ7_MGoM}NeKQ7^1VX6FBpiUS', "^t&1|=pcYK2XRgd9jt;", "d=v<U(!e1S2|M2J)wgaQNhh … [truncated]
-       Cu(ww[xu[12]] = xu[2], ww[xu[9]] = [function() {
+     rH(yH = {}, iH = [']oW6v"Z4}@_%K5#0+DRD8ZlSlC+3JWacto71', "dx,hgdy4iy].e7+k<kaN|", "4pGW6_bJ@erpTWvz3:LN0?7$f:jzhu[20n{9)?7SAkzK,qL0nN3y$Zh<P:2", '(1M1%)`e[idG"6SeXun1A$*NGRh0*0E"m,G:+TZ)1MVmX%UcwkdPlYDJyS', "VQ5voRMJtz)bXpzQSOdy", "l/TN&XjNV@U`B", "q:K*4_?rR/C)vi!bRjWb?dL0hi … [truncated]
+       rH(OO[NH[12]] = NH[1], OO[NH[16]] = [function() {
```

#### 1638. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14602` → after: `L14288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14288) · [Before (L14602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14602)

```diff
-       }], ww[xu[0]] = xu[17], ww[xu[13]] = []);
+       }], OO[NH[13]] = NH[19], OO[-NH[14]] = []);
```

#### 1639. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14604` → after: `L14290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14290) · [Before (L14604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14604)

```diff
-         Cu(ww[xu[0]] = Object, ww[xu[13]][xu[25]]("".__proto__.constructor.name))
+         rH(OO[NH[13]] = Object, OO[-NH[14]][NH[28]]("".__proto__.constructor.name))
```

#### 1640. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14606-L14609` → after: `L14292-L14295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14292-L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14292-L14295) · [Before (L14606-L14609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14606-L14609)

```diff
-       ww: for (ww[xu[14]] = xu[2]; ww[xu[14]] < ww[xu[9]][xu[12]]; ww[xu[14]]++) try {
-         for (ww[xu[0]] = ww[xu[9]][ww[xu[14]]](), ww[xu[15]] = xu[2]; ww[xu[15]] < ww[xu[13]][xu[12]]; ww[xu[15]]++)
-           if (typeof ww[xu[0]][ww[xu[13]][ww[xu[15]]]] === xu[16]) continue ww;
-         return ww[xu[0]]
+       OO: for (OO[-NH[15]] = NH[1]; OO[-NH[15]] < OO[NH[16]][NH[12]]; OO[-NH[15]]++) try {
+         for (OO[NH[13]] = OO[NH[16]][OO[-NH[15]]](), OO[NH[17]] = NH[1]; OO[NH[17]] < OO[-NH[14]][NH[12]]; OO[NH[17]]++)
+           if (typeof OO[NH[13]][OO[-NH[14]][OO[NH[17]]]] === NH[18]) continue OO;
+         return OO[NH[13]]
```

#### 1641. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14611-L14613` → after: `L14297-L14299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14297-L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14297-L14299) · [Before (L14611-L14613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14611-L14613)

```diff
-       return ww[xu[0]] || this
-     }() || {}, cu = Ou.TextDecoder, Tu = Ou.Uint8Array, Ju = Ou.tt, Vu = Ou.String || String, ru = Ou.Array || Array, Iu = function(...ww) {
-       return Cu(ww[xu[12]] = xu[2], ww[-xu[26]] = new ru(128), ww[xu[1]] = Vu[xu[22]] || Vu.fromCharCode, ww[xu[18]] = []),
+       return OO[NH[13]] || this
+     }() || {}, mH = BH.TextDecoder, FH = BH.Uint8Array, tH = BH.aL, oH = BH.String || String, vH = BH.Array || Array, VH = function(...OO) {
+       return rH(OO[NH[12]] = NH[1], OO[-NH[29]] = new vH(NH[72]), OO[NH[13]] = oH[NH[25]] || oH.fromCharCode, OO[NH[20]] = []),
```

#### 1642. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14615-L14616` → after: `L14301-L14302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14301-L14302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14301-L14302) · [Before (L14615-L14616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14615-L14616)

```diff
-           for (Cu(Pw[xu[12]] = xu[0], Pw[xu[0]] = xu[17], Pw[xu[20]] = xu[17], Pw[-xu[19]] = Pw[xu[2]][xu[12]], ww[xu[18]][xu[12]] = xu[2]), Pw[xu[9]] = xu[2]; Pw[xu[9]] < Pw[-xu[19]];) Cu(Pw[xu[20]] = Pw[xu[2]][Pw[xu[9]]++], Pw[xu[20]] <= 127 ? Pw[xu[0]] = Pw[xu[20]] : Pw[xu[20] … [truncated]
-           return ww[xu[18]].join("")
+           for (rH(DO[NH[12]] = NH[2], DO[NH[2]] = NH[19], DO[NH[22]] = NH[19], DO[NH[21]] = DO[NH[1]][NH[12]], OO[NH[20]][NH[12]] = NH[1]), DO[NH[10]] = NH[1]; DO[NH[10]] < DO[NH[21]];) rH(DO[NH[22]] = DO[NH[1]][DO[NH[10]]++], DO[NH[22]] <= NH[67] ? DO[NH[2]] = DO[NH[22]] : DO[NH … [truncated]
+           return OO[NH[20]].join("")
```

#### 1643. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14619-L14623` → after: `L14305-L14309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14305-L14309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14305-L14309) · [Before (L14619-L14623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14619-L14623)

```diff
-       if ([][xu[12]] = xu[2], function(...ww) {
-           return ww[xu[12]] = xu[0], typeof zu[ww[xu[2]]] === xu[16] ? zu[ww[xu[2]]] = function(...ww) {
-             for (Cu(ww[xu[12]] = xu[0], ww[xu[27]] = '[EjoAQeMUnIq@8?riz%:Va>#dku4.|3xLR1<,FX)p}O$6=h+BcZYtsmK5g_*{7HJ"yw9bDWv/C2~G!P0(N;S&]f^`Tl', ww[xu[1]] = "" + (ww[xu[2]] || ""), ww[xu[18]] = ww[xu[1]].length, ww[xu[15]] = [], ww[xu[7]] = xu[2], ww[xu[8]] = xu[2], ww[xu[29]] … [truncated]
-               if (ww[xu[28]] = ww[xu[27]].indexOf(ww[xu[1]][ww[xu[6]]]), ww[xu[28]] !== -xu[0])
-                 if (ww[xu[29]] < xu[2]) ww[xu[29]] = ww[xu[28]];
+       if ([][NH[12]] = NH[1], lH(111) + "P" in hH && function(...OO) {
+           function DO(...OO) {
+             for (rH(OO[NH[12]] = NH[2], OO[NH[2]] = '~geDbrZoiCNUEfQBFzx|R^L9lS0$*uOy)k[8q{K5j!_t.6TwVP%41<3=A`>hnGYMs7?aI}cWHd;+:#X(p]"m/@J,&v2', OO[NH[22]] = "" + (OO[NH[1]] || ""), OO[NH[31]] = OO[NH[22]].length, OO[NH[44]] = [], OO[NH[43]] = NH[1], OO[NH[24]] = NH[1], OO[NH[2 … [truncated]
+               if (OO[NH[47]] = OO[NH[2]].indexOf(OO[NH[22]][OO[NH[46]]]), OO[NH[47]] !== -NH[2])
+                 if (OO[NH[26]] < NH[1]) OO[NH[26]] = OO[NH[47]];
```

#### 1644. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14625` → after: `L14311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14311) · [Before (L14625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14625)

```diff
-                   Cu(ww[xu[29]] += ww[xu[28]] * xu[30], ww[xu[7]] |= ww[xu[29]] << ww[xu[8]], ww[xu[8]] += (ww[xu[29]] & xu[31]) > xu[32] ? xu[33] : xu[34]);
+                   rH(OO[NH[26]] += OO[NH[47]] * NH[33], OO[NH[43]] |= OO[NH[26]] << OO[NH[24]], OO[NH[24]] += (OO[NH[26]] & NH[36]) > NH[37] ? NH[38] : NH[39]);
```

#### 1645. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14627-L14634` → after: `L14313-L14337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14313-L14337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14313-L14337) · [Before (L14627-L14634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14627-L14634)

```diff
-                     Cu(ww[xu[15]].push(ww[xu[7]] & xu[11]), ww[xu[7]] >>= xu[10], ww[xu[8]] -= xu[10])
-                   } while (ww[xu[8]] > xu[23]);
-                   ww[xu[29]] = -xu[0]
-                 } return ww[xu[29]] > -xu[0] && ww[xu[15]].push((ww[xu[7]] | ww[xu[29]] << ww[xu[8]]) & xu[11]), Gu(ww[xu[15]])
-           }(Yu[ww[xu[2]]]) : zu[ww[xu[2]]]
-         }(102) + "5" in vu && function(...ww) {
-           ww[xu[12]] = xu[2]
-         }(), xu[44]) {
+                     rH(OO[NH[44]].push(OO[NH[43]] & NH[11]), OO[NH[43]] >>= NH[3], OO[NH[24]] -= NH[3])
+                   } while (OO[NH[24]] > NH[26]);
+                   OO[NH[26]] = -NH[2]
+                 } return OO[NH[26]] > -NH[2] && OO[NH[44]].push((OO[NH[43]] | OO[NH[26]] << OO[NH[24]]) & NH[11]), dH(OO[NH[44]])
+           }
+ 
+           function MO(...OO) {
+             return OO[NH[12]] = NH[2], typeof yH[OO[NH[1]]] === NH[18] ? yH[OO[NH[1]]] = DO(iH[OO[NH[1]]]) : yH[OO[NH[1]]]
+           }
+           OO[NH[12]] = NH[1];
+           const TO = require("path"),
+             {
+               version: SO
+             } = require("../../package"),
+             {
+               version: HO
+ ... (9 more added lines; see GitHub link above)
```

#### 1646. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14636-L14638` → after: `L14339-L14341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14339-L14341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14339-L14341) · [Before (L14636-L14638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14636-L14638)

```diff
-           for (Cu(ww[xu[12]] = xu[0], ww[-xu[36]] = 'APg<$,L];tD6T[ap7KzxHZXudBoe?0f+sMiC%S:2vF|Qjwr}(N{U=/I*^c3n9O)_`@51kbYR"y!>~GV8&Emh#J4lWq.', ww[xu[13]] = "" + (ww[xu[2]] || ""), ww[xu[18]] = ww[xu[13]].length, ww[xu[15]] = [], ww[xu[7]] = xu[2], ww[xu[38]] = xu[2], ww[-xu[3 … [truncated]
-             if (ww[-xu[33]] = ww[-xu[36]].indexOf(ww[xu[13]][ww[xu[35]]]), ww[-xu[33]] !== -xu[0])
-               if (ww[-xu[37]] < xu[2]) ww[-xu[37]] = ww[-xu[33]];
+           for (rH(OO[NH[12]] = NH[2], OO[NH[2]] = 'DJUHW40rj;yV3"6|sL9_d{)QTuMNpI5RbhCK+O>XP%l&n@v/^w:FxfaSB(]om#te[EZG}Y1`cA*gq,i.27$8?!=k<~z', OO[-NH[48]] = "" + (OO[NH[1]] || ""), OO[NH[23]] = OO[-NH[48]].length, OO[NH[17]] = [], OO[-NH[50]] = NH[1], OO[NH[51]] = NH[1], OO[NH[ … [truncated]
+             if (OO[NH[49]] = OO[NH[2]].indexOf(OO[-NH[48]][OO[NH[47]]]), OO[NH[49]] !== -NH[2])
+               if (OO[NH[26]] < NH[1]) OO[NH[26]] = OO[NH[49]];
```

#### 1647. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14640` → after: `L14343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14343) · [Before (L14640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14640)

```diff
-                 Cu(ww[-xu[37]] += ww[-xu[33]] * xu[30], ww[xu[7]] |= ww[-xu[37]] << ww[xu[38]], ww[xu[38]] += (ww[-xu[37]] & xu[31]) > xu[32] ? xu[33] : xu[34]);
+                 rH(OO[NH[26]] += OO[NH[49]] * NH[33], OO[-NH[50]] |= OO[NH[26]] << OO[NH[51]], OO[NH[51]] += (OO[NH[26]] & NH[36]) > NH[37] ? NH[38] : NH[39]);
```

#### 1648. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14642-L14645` → after: `L14345-L14348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14345-L14348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14345-L14348) · [Before (L14642-L14645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14642-L14645)

```diff
-                   Cu(ww[xu[15]].push(ww[xu[7]] & xu[11]), ww[xu[7]] >>= xu[10], ww[xu[38]] -= xu[10])
-                 } while (ww[xu[38]] > xu[23]);
-                 ww[-xu[37]] = -xu[0]
-               } return ww[-xu[37]] > -xu[0] && ww[xu[15]].push((ww[xu[7]] | ww[-xu[37]] << ww[xu[38]]) & xu[11]), Gu(ww[xu[15]])
+                   rH(OO[NH[17]].push(OO[-NH[50]] & NH[11]), OO[-NH[50]] >>= NH[3], OO[NH[51]] -= NH[3])
+                 } while (OO[NH[51]] > NH[26]);
+                 OO[NH[26]] = -NH[2]
+               } return OO[NH[26]] > -NH[2] && OO[NH[17]].push((OO[-NH[50]] | OO[NH[26]] << OO[NH[51]]) & NH[11]), dH(OO[NH[17]])
```

#### 1649. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14649` → after: `L14352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14352) · [Before (L14649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14649)

```diff
-           return Pw[xu[12]] = xu[0], typeof zu[Pw[xu[2]]] === xu[16] ? zu[Pw[xu[2]]] = ww(Yu[Pw[xu[2]]]) : zu[Pw[xu[2]]]
+           return DO[NH[12]] = NH[2], typeof yH[DO[NH[1]]] === NH[18] ? yH[DO[NH[1]]] = OO(iH[DO[NH[1]]]) : yH[DO[NH[1]]]
```

#### 1650. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14651-L14665` → after: `L14354-L14360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14354-L14360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14354-L14360) · [Before (L14651-L14665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14651-L14665)

```diff
-         let Uw = xu[53];
-         Cu(setInterval((() => {
-           if (!Uw && (0, ew[xu[38]])()) {
-             function ww(...ww) {
-               for (Cu(ww[xu[12]] = xu[0], ww[xu[35]] = 'QZq;+J:uW"zkbfO>6`i.NlU~$P]CF1,0y[LB@^?|3g&*D/aMdens_=VX#7Gvo(Sp}9wmHtcY5AKh<!RE2T{Ixj%)4r8', ww[xu[39]] = "" + (ww[xu[2]] || ""), ww[xu[41]] = ww[xu[39]].length, ww[xu[15]] = [], ww[xu[7]] = xu[2], ww[-xu[43]] = xu[2], ww[x … [truncated]
-                 if (ww[xu[42]] = ww[xu[35]].indexOf(ww[xu[39]][ww[-xu[40]]]), ww[xu[42]] !== -xu[0])
-                   if (ww[xu[23]] < xu[2]) ww[xu[23]] = ww[xu[42]];
-                   else {
-                     Cu(ww[xu[23]] += ww[xu[42]] * xu[30], ww[xu[7]] |= ww[xu[23]] << ww[-xu[43]], ww[-xu[43]] += (ww[xu[23]] & xu[31]) > xu[32] ? xu[33] : xu[34]);
-                     do {
-                       Cu(ww[xu[15]].push(ww[xu[7]] & xu[11]), ww[xu[7]] >>= xu[10], ww[-xu[43]] -= xu[10])
-                     } while (ww[-xu[43]] > xu[23]);
-                     ww[xu[23]] = -xu[0]
-                   } return ww[xu[23]] > -xu[0] && ww[xu[15]].push((ww[xu[7]] | ww[xu[23]] << ww[-xu[43]]) & xu[11]), Gu(ww[xu[15]])
-             }
+         let MO = NH[52];
+         rH(setInterval(((...OO) => {
+           if (OO[NH[12]] = NH[1], lH(114) + "H" in hH && function(...OO) {
+               rH(OO[NH[12]] = NH[1], OO[-NH[81]] = function(...OO) {
+                 function DO(...OO) {
+                   return OO[NH[12]] = NH[2], uO(HO(QO(OO[NH[1]])))
+                 }
```

#### 1651. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14667-L14730` → after: `L14362-L14363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14362-L14363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14362-L14363) · [Before (L14667-L14730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14667-L14730)

```diff
-             function Pw(...Pw) {
-               return Pw[xu[12]] = xu[0], typeof zu[Pw[xu[2]]] === xu[16] ? zu[Pw[xu[2]]] = ww(Yu[Pw[xu[2]]]) : zu[Pw[xu[2]]]
-             }
-             let Fw = xu[17];
-             Cu(Uw = xu[44], (0, tw[Pw(103)])(Qw.Vb, Fw))
-           }
-         }), 4733), (0, tw[Pw(xu[43]) + Pw(105)])(((...ww) => {
-           ww[xu[12]] = xu[2],
-             function(...ww) {
-               return ww[xu[12]] = xu[0], typeof zu[ww[xu[2]]] === xu[16] ? zu[ww[xu[2]]] = function(...ww) {
-                 for (Cu(ww[xu[12]] = xu[0], ww[xu[27]] = 'cgQhlA(u)r:e`Bm[R,w&x<yOT%d|_o^P;.>I!VCD#Sj~@XMf9N?tLvp5ZEiaq=s2"F3bG18J]0/6}*4{+z7$KkUYWHn', ww[-xu[45]] = "" + (ww[xu[2]] || ""), ww[xu[14]] = ww[-xu[45]].length, ww[xu[15]] = [], ww[xu[7]] = xu[2], ww[xu[8]] = xu[2], ww … [truncated]
-                   if (ww[xu[42]] = ww[xu[27]].indexOf(ww[-xu[45]][ww[xu[10]]]), ww[xu[42]] !== -xu[0])
-                     if (ww[xu[29]] < xu[2]) ww[xu[29]] = ww[xu[42]];
-                     else {
-                       Cu(ww[xu[29]] += ww[xu[42]] * xu[30], ww[xu[7]] |= ww[xu[29]] << ww[xu[8]], ww[xu[8]] += (ww[xu[29]] & xu[31]) > xu[32] ? xu[33] : xu[34]);
-                       do {
- ... (48 more removed lines; see GitHub link above)
+                 function MO(...OO) {
+                   return OO[NH[12]] = NH[22], uO(IO(QO(OO[NH[1]]), QO(OO[NH[2]])))
```

#### 1652. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14764-L14777` → after: `L14366-L14368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14366-L14368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14366-L14368) · [Before (L14764-L14777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14764-L14777)

```diff
-     function uj(...ww) {
-       return ww[Dj[12]] = Dj[0], typeof yu[ww[Dj[2]]] === Dj[17] ? yu[ww[Dj[2]]] = function(...ww) {
-         for (Lj(ww[Dj[12]] = Dj[0], ww[Dj[0]] = 'sQl=:9d]"@^%3}i;B#Z|1,4wc{?hL(>f7or8Caz*EvUJMyYxDqVA[H.)u`6+$KpI0Rn_~G<OF!m5XeP2&/gbjNSWkTt', ww[Dj[1]] = "" + (ww[Dj[2]] || ""), ww[Dj[4]] = ww[Dj[1]].length, ww[Dj[9]] = [], ww[Dj[7]] = Dj[2], ww[Dj[8]] = Dj[2], ww[Dj[6]] = -Dj[0 … [truncated]
-           if (ww[Dj[5]] = ww[Dj[0]].indexOf(ww[Dj[1]][ww[Dj[3]]]), ww[Dj[5]] !== -Dj[0])
-             if (ww[Dj[6]] < Dj[2]) ww[Dj[6]] = ww[Dj[5]];
-             else {
-               Lj(ww[Dj[6]] += ww[Dj[5]] * Dj[35], ww[Dj[7]] |= ww[Dj[6]] << ww[Dj[8]], ww[Dj[8]] += (ww[Dj[6]] & Dj[36]) > Dj[37] ? Dj[38] : Dj[39]);
-               do {
-                 Lj(ww[Dj[9]].push(ww[Dj[7]] & Dj[11]), ww[Dj[7]] >>= Dj[10], ww[Dj[8]] -= Dj[10])
-               } while (ww[Dj[8]] > Dj[24]);
-               ww[Dj[6]] = -Dj[0]
-             } return ww[Dj[6]] > -Dj[0] && ww[Dj[9]].push((ww[Dj[7]] | ww[Dj[6]] << ww[Dj[8]]) & Dj[11]), jj(ww[Dj[9]])
-       }(Ru[ww[Dj[2]]]) : yu[ww[Dj[2]]]
-     }
+                 function TO(...OO) {
+                   return OO[NH[12]] = NH[22], kO(IO(QO(OO[NH[1]]), QO(OO[NH[2]])))
+                 }
```

#### 1653. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14779-L14781` → after: `L14370-L14372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14370-L14372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14370-L14372) · [Before (L14779-L14781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14779-L14781)

```diff
-     function jj(...ww) {
-       return ww[Dj[12]] = Dj[0], typeof cu !== Dj[17] && cu ? (new cu).decode(new Tu(ww[Dj[2]])) : typeof Ju !== Dj[17] && Ju ? Ju.from(ww[Dj[2]]).toString("utf-8") : Iu(ww[Dj[2]])
-     }
+                 function SO(...OO) {
+                   return OO[NH[12]] = NH[21], aO(IO(QO(OO[NH[1]]), QO(OO[NH[2]])), OO[NH[22]])
+                 }
```

#### 1654. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14783-L14785` → after: `L14374-L14376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14374-L14376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14374-L14376) · [Before (L14783-L14785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14783-L14785)

```diff
-     function pj(...ww) {
-       if (ww[Dj[12]] = Dj[4], ww[Dj[2]] === uj(111) + Dj[52]) return ww[Dj[0]] + ww[Dj[1]]
-     }
+                 function HO(...OO) {
+                   return OO[NH[12]] = NH[2], gO(ZO(LO(OO[NH[1]]), OO[NH[1]].length * NH[3]))
+                 }
```

#### 1655. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14787` → after: `L14378-L14394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14378-L14394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14378-L14394) · [Before (L14787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14787)

```diff
-     function oj() {}
+                 function IO(...OO) {
+                   function DO(OO) {
+                     var DO, MO, TO, SO, HO, IO, uO, kO = '=Bf6)NW{8$K@9DI5l`:&d!Ye.PM[x3(uSh#?AvUw^;%<~jiRL2JVmy]orG4ks}nH|taZ,qXcgbF*0z+pC17>"Q/TO_E';
+                     for (rH(DO = "" + (OO || ""), MO = DO.length, TO = [], SO = NH[1], HO = NH[1], IO = -NH[2]), uO = NH[1]; uO < MO; uO++) {
+                       var aO = kO.indexOf(DO[uO]);
+                       if (aO !== -NH[2])
+                         if (IO < NH[1]) IO = aO;
+                         else {
+                           rH(IO += aO * NH[33], SO |= IO << HO, HO += (IO & NH[36]) > NH[37] ? NH[38] : NH[39]);
+                           do {
+                             rH(TO.push(SO & NH[11]), SO >>= NH[3], HO -= NH[3])
+                           } while (HO > NH[26]);
+                           IO = -NH[2]
+                         }
+                     }
+                     return IO > -NH[2] && TO.push((SO | IO << HO) & NH[11]), dH(TO)
+ ... (1 more added lines; see GitHub link above)
```

#### 1656. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14789-L14836` → after: `L14396-L14404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14396-L14404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14396-L14404) · [Before (L14789-L14836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14789-L14836)

```diff
-     function Lj() {
-       Lj = function() {}
-     }
-     Lj(yu = {}, Ru = ["l$4!ZpOAn$oFbloU$w})]r(|$ig;5<f#Ss", '(1z[{O*]@1Fe:BTL7d5"TXCZo;=2Sii1n=PX3D2vVI1rhl', 'Pf9fr[(|"}j<Q/G{131e;C4cg|$eDFNvPs', "+@c.q<LZS}UGVq!|2y#5VA%v1.h]|i{U9IW[|PMZ:@%F3Di1&R?A{", 'iJ"oI2~>URM&iz9J73cq&`s', "MpYX0FtE;3bV,Bi*]Q", "PLL(TPYZY,1}|i>U,YXmYgil" … [truncated]
-       Lj(ww[Dj[12]] = Dj[2], ww[-Dj[15]] = [function() {
-         return globalThis
-       }, function() {
-         return global
-       }, function() {
-         return window
-       }, function() {
-         return new Function("return this")()
-       }], ww[Dj[13]] = Dj[18], ww[Dj[14]] = []);
-       try {
-         Lj(ww[Dj[13]] = Object, ww[Dj[14]][Dj[26]]("".__proto__.constructor.name))
-       } catch (Ru) {}
- ... (32 more removed lines; see GitHub link above)
+                   function MO(...OO) {
+                     return OO[NH[12]] = NH[2], typeof yH[OO[NH[1]]] === NH[18] ? yH[OO[NH[1]]] = DO(iH[OO[NH[1]]]) : yH[OO[NH[1]]]
+                   }
+                   OO[NH[12]] = NH[22], OO[NH[5]] = LO(OO[NH[1]]), OO[NH[5]].length > NH[53] && (OO[NH[5]] = ZO(OO[NH[5]], OO[NH[1]].length * NH[3]));
+                   var TO = Array(NH[53]),
+                     SO = Array(NH[53]);
+                   for (OO[NH[13]] = NH[1]; OO[NH[13]] < NH[53]; OO[NH[13]]++) rH(TO[OO[NH[13]]] = 909522486 ^ OO[NH[5]][OO[NH[13]]], SO[OO[NH[13]]] = 1549556828 ^ OO[NH[5]][OO[NH[13]]]);
+                   return OO[NH[31]] = ZO(TO.concat(LO(OO[NH[2]])), NH[54] + OO[NH[2]].length * NH[3]), gO(ZO(SO.concat(OO[NH[31]]), qH(MO(NH[88]), NH[54], 256)))
+                 }
```

#### 1657. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14838-L14840` → after: `L14406-L14418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14406-L14418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14406-L14418) · [Before (L14838-L14840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14838-L14840)

```diff
-         function Pw(...Pw) {
-           return Pw[Dj[12]] = Dj[0], typeof yu[Pw[Dj[2]]] === Dj[17] ? yu[Pw[Dj[2]]] = ww(Ru[Pw[Dj[2]]]) : yu[Pw[Dj[2]]]
-         }
+                 function uO(...DO) {
+                   function MO(...OO) {
+                     for (rH(OO[NH[12]] = NH[2], OO[NH[2]] = 'PB%2#?[_v@>~3).+/&GASnDamqspJchHgOL45,Zk^Nuz1MTU|{Ebyw*lXV"(drCYo]x07iI6R$e=t;fQKj}F`9<:8W!', OO[NH[22]] = "" + (OO[NH[1]] || ""), OO[NH[31]] = OO[NH[22]].length, OO[NH[44]] = [], OO[NH[57]] = NH[1], OO[NH[58]] = NH[1], … [truncated]
+                       if (OO[NH[56]] = OO[NH[2]].indexOf(OO[NH[22]][OO[-NH[55]]]), OO[NH[56]] !== -NH[2])
+                         if (OO[NH[26]] < NH[1]) OO[NH[26]] = OO[NH[56]];
+                         else {
+                           rH(OO[NH[26]] += OO[NH[56]] * NH[33], OO[NH[57]] |= OO[NH[26]] << OO[NH[58]], OO[NH[58]] += (OO[NH[26]] & NH[36]) > NH[37] ? NH[38] : NH[39]);
+                           do {
+                             rH(OO[NH[44]].push(OO[NH[57]] & NH[11]), OO[NH[57]] >>= NH[3], OO[NH[58]] -= NH[3])
+                           } while (OO[NH[58]] > NH[26]);
+                           OO[NH[26]] = -NH[2]
+                         } return OO[NH[26]] > -NH[2] && OO[NH[44]].push((OO[NH[57]] | OO[NH[26]] << OO[NH[58]]) & NH[11]), dH(OO[NH[44]])
+                   }
```

#### 1658. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14842-L14846` → after: `L14420-L14431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14420-L14431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14420-L14431) · [Before (L14842-L14846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14842-L14846)

```diff
-         function Uw(...ww) {
-           Lj(ww[Dj[12]] = Dj[2], ww[Dj[32]] = function(...ww) {
-             function Pw(...ww) {
-               return ww[Dj[12]] = Dj[1], uw(Fw(jw(ww[Dj[2]]), jw(ww[Dj[0]])))
-             }
+                   function TO(...OO) {
+                     return OO[NH[12]] = NH[2], typeof yH[OO[NH[1]]] === NH[18] ? yH[OO[NH[1]]] = MO(iH[OO[NH[1]]]) : yH[OO[NH[1]]]
+                   }
+                   DO[NH[12]] = NH[2];
+                   try {
+                     OO[NH[59]]
+                   } catch (SO) {
+                     OO[NH[59]] = NH[1]
+                   }
+                   for (rH(DO[-NH[61]] = OO[NH[59]] ? TO(NH[60]) + TO(121) + TO(122) : TO(NH[60]) + TO(123) + TO(NH[82]), DO[NH[22]] = "", DO[NH[31]] = NH[19]), DO[NH[10]] = NH[1]; DO[NH[10]] < DO[NH[1]].length; DO[NH[10]]++) rH(DO[NH[31]] = DO[NH[1]].charCodeAt(DO[NH[10]]), DO[NH … [truncated]
+                   return DO[NH[22]]
+                 }
```

#### 1659. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14848-L14855` → after: `L14433-L14444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14433-L14444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14433-L14444) · [Before (L14848-L14855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14848-L14855)

```diff
-             function Uw(...ww) {
-               return ww[Dj[12]] = Dj[4],
-                 function(...ww) {
-                   var Pw, Uw, Fw, Dw;
-                   for (Lj(ww[Dj[12]] = Dj[1], ww[Dj[32]] = ww[Dj[0]].length, ww[Dj[4]] = Array()), ww[-Dj[65]] = Array(Math.ceil(ww[Dj[2]].length / Dj[1])), Pw = Dj[2]; Pw < ww[-Dj[65]].length; Pw++) ww[-Dj[65]][Pw] = ww[Dj[2]].charCodeAt(Pw * Dj[1]) << Dj[10] | ww[Dj[2]].charCod … [truncated]
-                   for (; ww[-Dj[65]].length > Dj[2];) {
-                     for (Lj(Dw = Array(), Fw = Dj[2]), Pw = Dj[2]; Pw < ww[-Dj[65]].length; Pw++) Lj(Fw = (Fw << Dj[51]) + ww[-Dj[65]][Pw], Uw = Math.floor(Fw / ww[Dj[32]]), Fw -= Uw * ww[Dj[32]]), (Dw.length > Dj[2] || Uw > Dj[2]) && (Dw[Dw.length] = Uw);
-                     Lj(ww[Dj[4]][ww[Dj[4]].length] = Fw, ww[-Dj[65]] = Dw)
+                 function kO(...DO) {
+                   function MO(...OO) {
+                     for (rH(OO[NH[12]] = NH[2], OO[NH[5]] = 'vOCTLUqo1Ndn|{}>s5I,e@`F%V9jY=lS#4pmzw+3t0^"HubA<)Z.X[Bf]*k!r/&g$xJaP6Kc(i287RWy;~EMD:hG_?Q', OO[NH[24]] = "" + (OO[NH[1]] || ""), OO[NH[31]] = OO[NH[24]].length, OO[NH[10]] = [], OO[NH[65]] = NH[1], OO[NH[63]] = NH[1], … [truncated]
+                       if (OO[NH[64]] = OO[NH[5]].indexOf(OO[NH[24]][OO[NH[3]]]), OO[NH[64]] !== -NH[2])
+                         if (OO[NH[26]] < NH[1]) OO[NH[26]] = OO[NH[64]];
+                         else {
+                           rH(OO[NH[26]] += OO[NH[64]] * NH[33], OO[NH[65]] |= OO[NH[26]] << OO[NH[63]], OO[NH[63]] += (OO[NH[26]] & NH[36]) > NH[37] ? NH[38] : NH[39]);
+                           do {
+                             rH(OO[NH[10]].push(OO[NH[65]] & NH[11]), OO[NH[65]] >>= NH[3], OO[NH[63]] -= NH[3])
+                           } while (OO[NH[63]] > NH[26]);
+                           OO[NH[26]] = -NH[2]
+                         } return OO[NH[26]] > -NH[2] && OO[NH[10]].push((OO[NH[65]] | OO[NH[26]] << OO[NH[63]]) & NH[11]), dH(OO[NH[10]])
```

#### 1660. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14863-L14882` → after: `L14447-L14459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14447-L14459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14447-L14459) · [Before (L14863-L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14863-L14882)

```diff
-             function Fw(...ww) {
-               ww[Dj[12]] = Dj[1], ww[Dj[32]] = pw(ww[Dj[2]]), ww[Dj[32]].length > Dj[51] && (ww[Dj[32]] = gw(ww[Dj[32]], ww[Dj[2]].length * Dj[10]));
-               var Pw = Array(Dj[51]),
-                 Uw = Array(Dj[51]);
-               for (ww[Dj[20]] = Dj[2]; ww[Dj[20]] < Dj[51]; ww[Dj[20]]++) Lj(Pw[ww[Dj[20]]] = 909522486 ^ ww[Dj[32]][ww[Dj[20]]], Uw[ww[Dj[20]]] = 1549556828 ^ ww[Dj[32]][ww[Dj[20]]]);
-               return ww[Dj[19]] = gw(Pw.concat(pw(ww[Dj[0]])), Dj[53] + ww[Dj[0]].length * Dj[10]), ow(gw(Uw.concat(ww[Dj[19]]), pj(function(...ww) {
-                 return ww[Dj[12]] = Dj[0], typeof yu[ww[Dj[2]]] === Dj[17] ? yu[ww[Dj[2]]] = function(...ww) {
-                   for (Lj(ww[Dj[12]] = Dj[0], ww[-Dj[49]] = 'ABM0d%S;_Wz2qEtU,Qm=3)#eY$ICy+xhKFP^sr6l?wG}@8vR&oJ75*D4kjn{1|:Ou].>9`"gXpZVLaicNfbHT<[(/!~', ww[Dj[1]] = "" + (ww[Dj[2]] || ""), ww[Dj[48]] = ww[Dj[1]].length, ww[Dj[19]] = [], ww[-Dj[50]] = Dj[2], ww[Dj[8]] = Dj[2], w … [truncated]
-                     if (ww[Dj[33]] = ww[-Dj[49]].indexOf(ww[Dj[1]][ww[Dj[45]]]), ww[Dj[33]] !== -Dj[0])
-                       if (ww[Dj[34]] < Dj[2]) ww[Dj[34]] = ww[Dj[33]];
-                       else {
-                         Lj(ww[Dj[34]] += ww[Dj[33]] * Dj[35], ww[-Dj[50]] |= ww[Dj[34]] << ww[Dj[8]], ww[Dj[8]] += (ww[Dj[34]] & Dj[36]) > Dj[37] ? Dj[38] : Dj[39]);
-                         do {
-                           Lj(ww[Dj[19]].push(ww[-Dj[50]] & Dj[11]), ww[-Dj[50]] >>= Dj[10], ww[Dj[8]] -= Dj[10])
-                         } while (ww[Dj[8]] > Dj[24]);
-                         ww[Dj[34]] = -Dj[0]
- ... (4 more removed lines; see GitHub link above)
+                   function TO(...OO) {
+                     return OO[NH[12]] = NH[2], typeof yH[OO[NH[1]]] === NH[18] ? yH[OO[NH[1]]] = MO(iH[OO[NH[1]]]) : yH[OO[NH[1]]]
+                   }
+                   DO[NH[12]] = NH[2];
+                   try {
+                     OO[NH[66]]
+                   } catch (SO) {
+                     OO[NH[66]] = ""
+                   }
+                   for (rH(DO[NH[5]] = TO(125) + TO(126) + TO(NH[67]) + "/", DO[NH[13]] = "", DO[NH[31]] = DO[NH[1]].length), DO[NH[44]] = NH[1]; DO[NH[44]] < DO[NH[31]]; DO[NH[44]] += NH[21])
+                     for (DO[NH[17]] = DO[NH[1]].charCodeAt(DO[NH[44]]) << NH[53] | (DO[NH[44]] + NH[2] < DO[NH[31]] ? DO[NH[1]].charCodeAt(DO[NH[44]] + NH[2]) << NH[3] : NH[1]) | (DO[NH[44]] + NH[22] < DO[NH[31]] ? DO[NH[1]].charCodeAt(DO[NH[44]] + NH[22]) : NH[1]), DO[NH[9]] = N … [truncated]
+                   return DO[NH[13]]
+                 }
```

#### 1661. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14884-L14907` → after: `L14461-L14471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14461-L14471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14461-L14471) · [Before (L14884-L14907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14884-L14907)

```diff
-             function Dw(...Pw) {
-               function Fw(...ww) {
-                 return ww[Dj[12]] = Dj[0], typeof yu[ww[Dj[2]]] === Dj[17] ? yu[ww[Dj[2]]] = function(...ww) {
-                   for (Lj(ww[Dj[12]] = Dj[0], ww[Dj[32]] = 'xIMqGjnJU<Sv[!#5ph3DVO/~Y;uE6QkWl"A]1bLFs_{0RBay^}wP2N`zCeti).(,9r%?o|$:T7H*@fm>+ZKX8&=gcd4', ww[Dj[1]] = "" + (ww[Dj[2]] || ""), ww[Dj[55]] = ww[Dj[1]].length, ww[Dj[56]] = [], ww[Dj[28]] = Dj[2], ww[Dj[8]] = Dj[2], ww[ … [truncated]
-                     if (ww[Dj[5]] = ww[Dj[32]].indexOf(ww[Dj[1]][ww[Dj[54]]]), ww[Dj[5]] !== -Dj[0])
-                       if (ww[-Dj[42]] < Dj[2]) ww[-Dj[42]] = ww[Dj[5]];
-                       else {
-                         Lj(ww[-Dj[42]] += ww[Dj[5]] * Dj[35], ww[Dj[28]] |= ww[-Dj[42]] << ww[Dj[8]], ww[Dj[8]] += (ww[-Dj[42]] & Dj[36]) > Dj[37] ? Dj[38] : Dj[39]);
-                         do {
-                           Lj(ww[Dj[56]].push(ww[Dj[28]] & Dj[11]), ww[Dj[28]] >>= Dj[10], ww[Dj[8]] -= Dj[10])
-                         } while (ww[Dj[8]] > Dj[24]);
-                         ww[-Dj[42]] = -Dj[0]
-                       } return ww[-Dj[42]] > -Dj[0] && ww[Dj[56]].push((ww[Dj[28]] | ww[-Dj[42]] << ww[Dj[8]]) & Dj[11]), jj(ww[Dj[56]])
-                 }(Ru[ww[Dj[2]]]) : yu[ww[Dj[2]]]
-               }
-               Pw[Dj[12]] = Dj[0];
- ... (8 more removed lines; see GitHub link above)
+                 function aO(...OO) {
+                   var DO, MO, TO, SO;
+                   for (rH(OO[NH[12]] = NH[22], OO[-NH[68]] = OO[NH[2]].length, OO[NH[13]] = Array()), OO[NH[31]] = Array(Math.ceil(OO[NH[1]].length / NH[22])), DO = NH[1]; DO < OO[NH[31]].length; DO++) OO[NH[31]][DO] = OO[NH[1]].charCodeAt(DO * NH[22]) << NH[3] | OO[NH[1]].charCo … [truncated]
+                   for (; OO[NH[31]].length > NH[1];) {
+                     for (rH(SO = Array(), TO = NH[1]), DO = NH[1]; DO < OO[NH[31]].length; DO++) rH(TO = (TO << NH[53]) + OO[NH[31]][DO], MO = Math.floor(TO / OO[-NH[68]]), TO -= MO * OO[-NH[68]]), (SO.length > NH[1] || MO > NH[1]) && (SO[SO.length] = MO);
+                     rH(OO[NH[13]][OO[NH[13]].length] = TO, OO[NH[31]] = SO)
+                   }
+                   for (OO[NH[10]] = "", DO = OO[NH[13]].length - NH[2]; DO >= NH[1]; DO--) OO[NH[10]] += OO[NH[2]].charAt(OO[NH[13]][DO]);
+                   for (OO[NH[24]] = Math.ceil(OO[NH[1]].length * NH[3] / (Math.log(OO[NH[2]].length) / Math.log(NH[22]))), DO = OO[NH[10]].length; DO < OO[NH[24]]; DO++) OO[NH[10]] = OO[NH[2]][NH[1]] + OO[NH[10]];
+                   return OO[NH[10]]
+                 }
```

#### 1662. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14909-L14933` → after: `L14473-L14477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14473-L14477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14473-L14477) · [Before (L14909-L14933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14909-L14933)

```diff
-             function uw(...Pw) {
-               function Fw(...ww) {
-                 return ww[Dj[12]] = Dj[0], typeof yu[ww[Dj[2]]] === Dj[17] ? yu[ww[Dj[2]]] = function(...ww) {
-                   for (Lj(ww[Dj[12]] = Dj[0], ww[Dj[32]] = 'HOsLJDncAIjErbhPXmqfVpBGlkiSYMat*Cxo#&W5gd!+F{>^U<(RKTNeQ=|7z6~).$@%y?w;:"]v[20/83_49,`u}1Z', ww[Dj[1]] = "" + (ww[Dj[2]] || ""), ww[Dj[14]] = ww[Dj[1]].length, ww[Dj[9]] = [], ww[Dj[28]] = Dj[2], ww[Dj[8]] = Dj[2], ww[- … [truncated]
-                     if (ww[Dj[62]] = ww[Dj[32]].indexOf(ww[Dj[1]][ww[Dj[10]]]), ww[Dj[62]] !== -Dj[0])
-                       if (ww[-Dj[61]] < Dj[2]) ww[-Dj[61]] = ww[Dj[62]];
-                       else {
-                         Lj(ww[-Dj[61]] += ww[Dj[62]] * Dj[35], ww[Dj[28]] |= ww[-Dj[61]] << ww[Dj[8]], ww[Dj[8]] += (ww[-Dj[61]] & Dj[36]) > Dj[37] ? Dj[38] : Dj[39]);
-                         do {
-                           Lj(ww[Dj[9]].push(ww[Dj[28]] & Dj[11]), ww[Dj[28]] >>= Dj[10], ww[Dj[8]] -= Dj[10])
-                         } while (ww[Dj[8]] > Dj[24]);
-                         ww[-Dj[61]] = -Dj[0]
-                       } return ww[-Dj[61]] > -Dj[0] && ww[Dj[9]].push((ww[Dj[28]] | ww[-Dj[61]] << ww[Dj[8]]) & Dj[11]), jj(ww[Dj[9]])
-                 }(Ru[ww[Dj[2]]]) : yu[ww[Dj[2]]]
-               }
-               Pw[Dj[12]] = Dj[0];
- ... (9 more removed lines; see GitHub link above)
+                 function QO(...OO) {
+                   var DO, MO;
+                   for (rH(OO[NH[12]] = NH[2], OO[NH[5]] = "", OO[NH[69]] = -NH[2]); ++OO[NH[69]] < OO[NH[1]].length;) rH(DO = OO[NH[1]].charCodeAt(OO[NH[69]]), MO = OO[NH[69]] + NH[2] < OO[NH[1]].length ? OO[NH[1]].charCodeAt(OO[NH[69]] + NH[2]) : NH[1]), 55296 <= DO && DO <= 563 … [truncated]
+                   return OO[NH[5]]
+                 }
```

#### 1663. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14935-L14939` → after: `L14479-L14483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14479-L14483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14479-L14483) · [Before (L14935-L14939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14935-L14939)

```diff
-             function jw(...ww) {
-               var Pw, Uw;
-               for (Lj(ww[Dj[12]] = Dj[0], ww[Dj[0]] = "", ww[Dj[1]] = -Dj[0]); ++ww[Dj[1]] < ww[Dj[2]].length;) Lj(Pw = ww[Dj[2]].charCodeAt(ww[Dj[1]]), Uw = ww[Dj[1]] + Dj[0] < ww[Dj[2]].length ? ww[Dj[2]].charCodeAt(ww[Dj[1]] + Dj[0]) : Dj[2]), 55296 <= Pw && Pw <= 56319 && 563 … [truncated]
-               return ww[Dj[0]]
-             }
+                 function LO(...OO) {
+                   for (rH(OO[NH[12]] = NH[2], OO[NH[2]] = Array(OO[NH[1]].length >> NH[22])), OO[NH[13]] = NH[1]; OO[NH[13]] < OO[NH[2]].length; OO[NH[13]]++) OO[NH[2]][OO[NH[13]]] = NH[1];
+                   for (OO[NH[13]] = NH[1]; OO[NH[13]] < OO[NH[1]].length * NH[3]; OO[NH[13]] += NH[3]) OO[NH[2]][OO[NH[13]] >> NH[43]] |= (OO[NH[1]].charCodeAt(OO[NH[13]] / NH[3]) & NH[11]) << NH[75] - OO[NH[13]] % NH[74];
+                   return OO[NH[2]]
+                 }
```

#### 1664. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14941-L14946` → after: `L14485-L14488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14485-L14488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14485-L14488) · [Before (L14941-L14946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14941-L14946)

```diff
-             function pw(ww) {
-               var Pw, Uw = Array(ww.length >> Dj[1]);
-               for (Pw = Dj[2]; Pw < Uw.length; Pw++) Uw[Pw] = Dj[2];
-               for (Pw = Dj[2]; Pw < ww.length * Dj[10]; Pw += Dj[10]) Uw[Pw >> Dj[7]] |= (ww.charCodeAt(Pw / Dj[10]) & Dj[11]) << Dj[72] - Pw % Dj[71];
-               return Uw
-             }
+                 function gO(...OO) {
+                   for (rH(OO[NH[12]] = NH[2], OO[NH[2]] = ""), OO[NH[22]] = NH[1]; OO[NH[22]] < OO[NH[1]].length * NH[74]; OO[NH[22]] += NH[3]) OO[NH[2]] += String.fromCharCode(OO[NH[1]][OO[NH[22]] >> NH[43]] >>> NH[75] - OO[NH[22]] % NH[74] & NH[11]);
+                   return OO[NH[2]]
+                 }
```

#### 1665. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14948-L14951` → after: `L14490-L14492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14490-L14492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14490-L14492) · [Before (L14948-L14951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14948-L14951)

```diff
-             function ow(...ww) {
-               for (Lj(ww[Dj[12]] = Dj[0], ww[Dj[32]] = ""), ww[Dj[20]] = Dj[2]; ww[Dj[20]] < ww[Dj[2]].length * Dj[71]; ww[Dj[20]] += Dj[10]) ww[Dj[32]] += String.fromCharCode(ww[Dj[2]][ww[Dj[20]] >> Dj[7]] >>> Dj[72] - ww[Dj[20]] % Dj[71] & Dj[11]);
-               return ww[Dj[32]]
-             }
+                 function zO(...OO) {
+                   return OO[NH[12]] = NH[22], OO[NH[1]] >>> OO[NH[2]] | OO[NH[1]] << NH[74] - OO[NH[2]]
+                 }
```

#### 1666. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14953-L14955` → after: `L14494-L14496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14494-L14496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14494-L14496) · [Before (L14953-L14955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14953-L14955)

```diff
-             function Lw(ww, Pw) {
-               return ww >>> Pw | ww << Dj[71] - Pw
-             }
+                 function EO(...OO) {
+                   return OO[NH[12]] = NH[22], OO[NH[1]] >>> OO[NH[2]]
+                 }
```

#### 1667. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14957-L14959` → after: `L14498-L14500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14498-L14500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14498-L14500) · [Before (L14957-L14959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14957-L14959)

```diff
-             function Kw(...ww) {
-               return ww[Dj[12]] = Dj[1], ww[Dj[2]] >>> ww[Dj[0]]
-             }
+                 function PO(OO, DO, MO) {
+                   return OO & DO ^ ~OO & MO
+                 }
```

#### 1668. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14961-L14963` → after: `L14502-L14504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14502-L14504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14502-L14504) · [Before (L14961-L14963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14961-L14963)

```diff
-             function tw(...ww) {
-               return ww[Dj[12]] = Dj[4], ww[Dj[2]] & ww[Dj[0]] ^ ~ww[Dj[2]] & ww[Dj[1]]
-             }
+                 function xO(OO, DO, MO) {
+                   return OO & DO ^ OO & MO ^ DO & MO
+                 }
```

#### 1669. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14965-L14967` → after: `L14506-L14508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14506-L14508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14506-L14508) · [Before (L14965-L14967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14965-L14967)

```diff
-             function ew(...ww) {
-               return ww[Dj[12]] = Dj[4], ww[Dj[2]] & ww[Dj[0]] ^ ww[Dj[2]] & ww[Dj[1]] ^ ww[Dj[0]] & ww[Dj[1]]
-             }
+                 function XO(...OO) {
+                   return OO[NH[12]] = NH[2], zO(OO[NH[1]], NH[22]) ^ zO(OO[NH[1]], NH[38]) ^ zO(OO[NH[1]], 22)
+                 }
```

#### 1670. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14969-L14971` → after: `L14510-L14512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14510-L14512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14510-L14512) · [Before (L14969-L14971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14969-L14971)

```diff
-             function Qw(...ww) {
-               return ww[Dj[12]] = Dj[0], Lw(ww[Dj[2]], Dj[1]) ^ Lw(ww[Dj[2]], Dj[38]) ^ Lw(ww[Dj[2]], 22)
-             }
+                 function pO(...OO) {
+                   return OO[NH[12]] = NH[2], zO(OO[NH[1]], NH[24]) ^ zO(OO[NH[1]], 11) ^ zO(OO[NH[1]], 25)
+                 }
```

#### 1671. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14973-L14975` → after: `L14514-L14516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14514-L14516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14514-L14516) · [Before (L14973-L14975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14973-L14975)

```diff
-             function hw(...ww) {
-               return ww[Dj[12]] = Dj[0], Lw(ww[Dj[2]], Dj[22]) ^ Lw(ww[Dj[2]], 11) ^ Lw(ww[Dj[2]], 25)
-             }
+                 function wO(...OO) {
+                   return OO[NH[12]] = NH[2], zO(OO[NH[1]], NH[26]) ^ zO(OO[NH[1]], NH[73]) ^ EO(OO[NH[1]], NH[21])
+                 }
```

#### 1672. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14977-L14979` → after: `L14518-L14529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14518-L14529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14518-L14529) · [Before (L14977-L14979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14977-L14979)

```diff
-             function Ew(ww) {
-               return Lw(ww, Dj[24]) ^ Lw(ww, Dj[69]) ^ Kw(ww, Dj[4])
-             }
+                 function CO(...OO) {
+                   return OO[NH[12]] = NH[2], zO(OO[NH[1]], 17) ^ zO(OO[NH[1]], NH[77]) ^ EO(OO[NH[1]], NH[76])
+                 }
+ 
+                 function ZO(...DO) {
+                   var MO, TO, SO, HO, IO, uO, kO, aO, QO, LO, gO, zO;
+                   for (rH(DO[NH[12]] = NH[22], DO[NH[22]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), DO[NH[21]] = new Array(NH[78])), rH(DO[NH[1]][DO[NH[2]] >> NH[43]] |= NH[72] << NH[75] - DO[NH[2]] % NH[74], DO … [truncated]
+                     for (rH(MO = DO[NH[22]][NH[1]], TO = DO[NH[22]][NH[2]], SO = DO[NH[22]][NH[22]], HO = DO[NH[22]][NH[21]], IO = DO[NH[22]][NH[44]], uO = DO[NH[22]][NH[43]], kO = DO[NH[22]][NH[24]], aO = DO[NH[22]][NH[26]]), LO = NH[1]; LO < NH[78]; LO++) rH(DO[NH[21]][LO] = LO … [truncated]
+                     rH(DO[NH[22]][NH[1]] = KO(MO, DO[NH[22]][NH[1]]), DO[NH[22]][NH[2]] = KO(TO, DO[NH[22]][NH[2]]), DO[NH[22]][NH[22]] = KO(SO, DO[NH[22]][NH[22]]), DO[NH[22]][NH[21]] = KO(HO, DO[NH[22]][NH[21]]), DO[NH[22]][NH[44]] = KO(IO, DO[NH[22]][NH[44]]), DO[NH[22]][NH[43 … [truncated]
+                   }
+                   return DO[NH[22]]
+                 }
```

#### 1673. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14982` → after: `L14545-L14554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14545-L14554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14545-L14554) · [Before (L14982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14982)

```diff
-               return ww[Dj[12]] = Dj[0], Lw(ww[Dj[2]], 17) ^ Lw(ww[Dj[2]], Dj[73]) ^ Kw(ww[Dj[2]], Dj[31])
+               for (rH(OO[NH[12]] = NH[2], OO[NH[84]] = ';9~v$_12uw#^z=70*8gHn[:DNRbr>UKY/.GySV4"5mfTpc`hP3Fot&]le|Eai,WC}{+6QsdxIBZ%AjJqLOk)M@!(?X<', OO[NH[22]] = "" + (OO[NH[1]] || ""), OO[NH[21]] = OO[NH[22]].length, OO[NH[10]] = [], OO[-NH[85]] = NH[1], OO[NH[9]] = NH[1], OO[- … [truncated]
+                 if (OO[NH[47]] = OO[NH[84]].indexOf(OO[NH[22]][OO[NH[83]]]), OO[NH[47]] !== -NH[2])
+                   if (OO[-NH[82]] < NH[1]) OO[-NH[82]] = OO[NH[47]];
+                   else {
+                     rH(OO[-NH[82]] += OO[NH[47]] * NH[33], OO[-NH[85]] |= OO[-NH[82]] << OO[NH[9]], OO[NH[9]] += (OO[-NH[82]] & NH[36]) > NH[37] ? NH[38] : NH[39]);
+                     do {
+                       rH(OO[NH[10]].push(OO[-NH[85]] & NH[11]), OO[-NH[85]] >>= NH[3], OO[NH[9]] -= NH[3])
+                     } while (OO[NH[9]] > NH[26]);
+                     OO[-NH[82]] = -NH[2]
+                   } return OO[-NH[82]] > -NH[2] && OO[NH[10]].push((OO[-NH[85]] | OO[-NH[82]] << OO[NH[9]]) & NH[11]), dH(OO[NH[10]])
```

#### 1674. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14986-L14989` → after: `L14558-L14596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14558-L14596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14558-L14596) · [Before (L14986-L14989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14986-L14989)

```diff
-               var Uw, Fw, Dw, uw, jw, pw, ow, Lw, Kw, gw, nw, sw;
-               for (Lj(Pw[Dj[12]] = Dj[1], Pw[Dj[32]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), Pw[Dj[75]] = new Array(Dj[74])), Lj(Pw[Dj[2]][Pw[Dj[0]] >> Dj[7]] |= Dj[58] << Dj[72] - Pw[Dj[0]] % Dj[71], Pw[Dj[2] … [truncated]
-                 for (Lj(Uw = Pw[Dj[32]][Dj[2]], Fw = Pw[Dj[32]][Dj[0]], Dw = Pw[Dj[32]][Dj[1]], uw = Pw[Dj[32]][Dj[4]], jw = Pw[Dj[32]][Dj[19]], pw = Pw[Dj[32]][Dj[7]], ow = Pw[Dj[32]][Dj[22]], Lw = Pw[Dj[32]][Dj[24]]), gw = Dj[2]; gw < Dj[74]; gw++) Lj(Pw[Dj[75]][gw] = gw < Dj[5 … [truncated]
-                 Lj(Pw[Dj[32]][Dj[2]] = Ww(Uw, Pw[Dj[32]][Dj[2]]), Pw[Dj[32]][Dj[0]] = Ww(Fw, Pw[Dj[32]][Dj[0]]), Pw[Dj[32]][Dj[1]] = Ww(Dw, Pw[Dj[32]][Dj[1]]), Pw[Dj[32]][Dj[4]] = Ww(uw, Pw[Dj[32]][Dj[4]]), Pw[Dj[32]][Dj[19]] = Ww(jw, Pw[Dj[32]][Dj[19]]), Pw[Dj[32]][Dj[7]] = Ww(p … [truncated]
+               return OO[NH[12]] = NH[2], typeof yH[OO[NH[1]]] === NH[18] ? yH[OO[NH[1]]] = DO(iH[OO[NH[1]]]) : yH[OO[NH[1]]]
+             }
+             let SO = {
+               [TO(NH[72]) + TO(129)]: TO(130) + "1",
+               [TO(131) + TO(132)]: TO(133) + "kj",
+               [TO(134)]: TO(135) + TO(136),
+               [TO(137)]: TO(138)
+             };
+             rH(MO = NH[86], (0, LO[TO(139)])(zO.oc, SO))
+           }
+         }), 5810), (0, LO[DO(NH[41]) + DO(141)])((() => {
+           function OO(OO) {
+             return typeof yH[OO] === NH[18] ? yH[OO] = function(...OO) {
+               for (rH(OO[NH[12]] = NH[2], OO[NH[2]] = 'P6FmC<`IqrQUbY&T=(Jju8?i#Hk$ZvX9%]WdL):~{R.elfM5!o+n;/DSBKps}A_3"^|E[*4yxG1ON7>@gVac2whzt0,', OO[NH[87]] = "" + (OO[NH[1]] || ""), OO[NH[89]] = OO[NH[87]].length, OO[NH[10]] = [], OO[NH[53]] = NH[1], OO[NH[8]] = NH[1], OO[NH[ … [truncated]
+                 if (OO[NH[90]] = OO[NH[2]].indexOf(OO[NH[87]][OO[-NH[88]]]), OO[NH[90]] !== -NH[2])
+                   if (OO[NH[26]] < NH[1]) OO[NH[26]] = OO[NH[90]];
+ ... (23 more added lines; see GitHub link above)
```

#### 1675. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14991` → after: `L14598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14598) · [Before (L14991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14991)

```diff
-               return Pw[Dj[32]]
+               return IO > -NH[2] && TO.push((SO | IO << HO) & NH[11]), dH(TO)
```

#### 1676. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14995` → after: `L14602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14602) · [Before (L14995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14995)

```diff
-               return Lj(ww[Dj[12]] = Dj[1], ww[-Dj[77]] = (ww[Dj[2]] & Dj[76]) + (ww[Dj[0]] & Dj[76]), ww[Dj[4]] = (ww[Dj[2]] >> Dj[51]) + (ww[Dj[0]] >> Dj[51]) + (ww[-Dj[77]] >> Dj[51])), ww[Dj[4]] << Dj[51] | ww[-Dj[77]] & Dj[76]
+               return OO[NH[12]] = NH[2], typeof yH[OO[NH[1]]] === NH[18] ? yH[OO[NH[1]]] = MO(iH[OO[NH[1]]]) : yH[OO[NH[1]]]
```

#### 1677. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L14997-L15006` → after: `L14604-L14642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14604-L14642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14604-L14642) · [Before (L14997-L15006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L14997-L15006)

```diff
-             return Lj(ww[Dj[12]] = Dj[2], ww[Dj[32]] = Dj[2], ww[Dj[61]] = ""), ww[Dj[1]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -16800791 … [truncated]
-               hex: function(...ww) {
-                 return ww[Dj[12]] = Dj[0], Dw(function(...ww) {
-                   return ww[Dj[12]] = Dj[0], ow(gw(pw(ww[Dj[2]]), ww[Dj[2]].length * Dj[10]))
-                 }(jw(ww[Dj[2]])))
-               },
-               b64: Pw,
-               any: Uw,
-               hex_hmac: function(...ww) {
-                 return ww[Dj[12]] = Dj[1], Dw(Fw(jw(ww[Dj[2]]), jw(ww[Dj[0]])))
+             DO[NH[12]] = NH[1], rH(DO[NH[31]] = OO(143) + OO(144) + OO(145) + TO(146) + TO(147) + TO(148) + "om", DO[NH[74]] = TO(149) + TO(150) + TO(151) + TO(NH[66]) + TO(153) + "?", DO[NH[17]] = TO(154) + TO(NH[81]) + TO(NH[16]) + TO(157), DO[NH[31]].match(DO[NH[74]] + DO[NH[1 … [truncated]
+           }(), MO = NH[52]
+         })))
+       }
+     })();
+     var cH, JH, BH, mH, FH, tH, oH, vH, VH, bH = MO(45201),
+       GH = MO(45209),
+       nH = MO(44953),
+       OI = MO(44957),
+       DI = MO(44949),
+       MI = MO(45624);
+     class TI extends bH.e {
+       constructor(OO) {
+         super(OO);
+         const {
+           lifeformType: DO,
+ ... (23 more added lines; see GitHub link above)
```

#### 1678. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L15008-L15011` → after: `L14644-L14652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14644-L14652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14644-L14652) · [Before (L15008-L15011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L15008-L15011)

```diff
-               b64_hmac: Pw,
-               any_hmac: Uw
-             }
-           }(), console.log(ww[Dj[32]]))
+               specularColor: [0, 0, 0],
+               ambientColor: [1, 1, 1]
+             },
+             features: DO => {
+               (0, GH.d)(DO, OO, 1, 1), (0, dT.k)(DO, nH.b), (0, OI.c)(DO, (0, gO.f)().YL), (0, DI.d)(DO), (0, dT.D)(DO)
+             },
+             freeze: !0
+           });
+           for (const DO of TO.meshes) this.isPartOfMeshGroup(DO, HO) && (DO.material = uO)
```

#### 1679. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L15056-L15073` → after: `L14655-L14667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14655-L14667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14655-L14667) · [Before (L15056-L15073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L15056-L15073)

```diff
-     })(), (() => {
-       function ww(...ww) {
-         return ww[Dj[12]] = Dj[0], typeof yu[ww[Dj[2]]] === Dj[17] ? yu[ww[Dj[2]]] = function(ww) {
-           var Pw, Uw, Fw, Dw, uw, jw, pw;
-           for (Lj(Pw = "" + (ww || ""), Uw = Pw.length, Fw = [], Dw = Dj[2], uw = Dj[2], jw = -Dj[0]), pw = Dj[2]; pw < Uw; pw++) {
-             var ow = 'NuxV4jASBD_J%kziPQ[R0rInbWT:dhct`G<LpUlo?E(FM)^XKC$wHe}qOYmaf#Zg&>|=9;v861*~+7/y@"{],53!2.s'.indexOf(Pw[pw]);
-             if (ow !== -Dj[0])
-               if (jw < Dj[2]) jw = ow;
-               else {
-                 Lj(jw += ow * Dj[35], Dw |= jw << uw, uw += (jw & Dj[36]) > Dj[37] ? Dj[38] : Dj[39]);
-                 do {
-                   Lj(Fw.push(Dw & Dj[11]), Dw >>= Dj[10], uw -= Dj[10])
-                 } while (uw > Dj[24]);
-                 jw = -Dj[0]
-               }
-           }
- ... (2 more removed lines; see GitHub link above)
+       updateVariation(OO, DO, MO) {
+         const TO = (0, MI.b)(DO, MO);
+         if (!TO) return void console.error(`No texture metadata found for variation "${MO}" of mob type "${DO}"`);
+         const {
+           atlasIdx1: SO,
+           atlasIdx2: HO,
+           atlasIdx3: IO
+         } = TO;
+         this.updateAtlas(OO, {
+           1: SO,
+           2: HO,
+           3: IO
+         })
```

#### 1680. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L15075-L15083` → after: `L14669-L14712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14669-L14712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14669-L14712) · [Before (L15075-L15083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L15075-L15083)

```diff
-       if ([][Dj[12]] = Dj[2], ww(137) in oj && function(...ww) {
-           ww[Dj[12]] = Dj[2]
-         }(), Dj[81]) {
-         function Pw(ww) {
-           var Pw, Uw, Fw, Dw, uw, jw, pw;
-           for (Lj(Pw = "" + (ww || ""), Uw = Pw.length, Fw = [], Dw = Dj[2], uw = Dj[2], jw = -Dj[0]), pw = Dj[2]; pw < Uw; pw++) {
-             var ow = 'I.ONWXUAVGcMemriQP/2wfYn)j5d=Zzg@+Es~"*4a90JbB[k3vH!l|`?D}q;h1R%oS#FCK{L7pT>t(:_yu&8x6,]$^<'.indexOf(Pw[pw]);
-             if (ow !== -Dj[0])
-               if (jw < Dj[2]) jw = ow;
+       isPartOfMeshGroup(OO, DO) {
+         return OO.name.split("|")[1] === DO
+       }
+     }
+     const SI = [85, 0, 1, 56, "c", 41, 169, 170, 131, 243, 135, 8, 255, "length", "e", 247, 52, 4, "undefined", void 0, 2, "d", 3, 43, 63, 6, "fromCodePoint", 7, 12, "push", 130, "b", 118, "a", "i", "g", 91, 208, "f", 8191, 88, 13, 14, 9, 159, 154, 127, 128, !0, !1];
+ 
+     function HI(...OO) {
+       return OO[SI[13]] = SI[2], typeof mH !== SI[18] && mH ? (new mH).decode(new FH(OO[SI[1]])) : typeof tH !== SI[18] && tH ? tH.from(OO[SI[1]]).toString("utf-8") : VH(OO[SI[1]])
+     }
+ 
+     function II() {
+       II = function() {}
+     }
+     II(cH = {}, JH = ["Rh1f+yV$I;61=LI,j^LXwou7!`t}tqz4&0", "ow:UnhD1q^Yz46kD84M", "L[yX|u6M)u*iqj)l<DxUC$HZag_@=RIL![[(P~N>d", 'P^:U!D"Z#P', "*C8pd(&oK^i]?_6F?_wG&A0", '/h<)Q?))q@Z@MbRF+Jen#L8;A;)|:qzn[2"pA7BiQS6]W&`DV[]wS', '!eLF>,8M(`>gS?IL]jedi^wT6q@`"_@f/NY:nOOTCJx*vX', "&JI … [truncated]
+       II(OO[SI[13]] = SI[1], OO[SI[16]] = [function() {
+         return globalThis
+ ... (28 more added lines; see GitHub link above)
```

#### 1681. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L15085` → after: `L14714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14714) · [Before (L15085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L15085)

```diff
-                 Lj(jw += ow * Dj[35], Dw |= jw << uw, uw += (jw & Dj[36]) > Dj[37] ? Dj[38] : Dj[39]);
+                 II(OO[SI[35]] += OO[SI[34]] * SI[36], OO[SI[37]] |= OO[SI[35]] << OO[SI[38]], OO[SI[38]] += (OO[SI[35]] & SI[39]) > SI[40] ? SI[41] : SI[42]);
```

#### 1682. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L15087-L15092` → after: `L14716-L14719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14716-L14719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14716-L14719) · [Before (L15087-L15092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L15087-L15092)

```diff
-                   Lj(Fw.push(Dw & Dj[11]), Dw >>= Dj[10], uw -= Dj[10])
-                 } while (uw > Dj[24]);
-                 jw = -Dj[0]
-               }
-           }
-           return jw > -Dj[0] && Fw.push((Dw | jw << uw) & Dj[11]), jj(Fw)
+                   II(OO[-SI[30]].push(OO[SI[37]] & SI[12]), OO[SI[37]] >>= SI[11], OO[SI[38]] -= SI[11])
+                 } while (OO[SI[38]] > SI[27]);
+                 OO[SI[35]] = -SI[2]
+               } return OO[SI[35]] > -SI[2] && OO[-SI[30]].push((OO[SI[37]] | OO[SI[35]] << OO[SI[38]]) & SI[12]), HI(OO[-SI[30]])
```

#### 1683. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L15095-L15096` → after: `L14722-L14723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14722-L14723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14722-L14723) · [Before (L15095-L15096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L15095-L15096)

```diff
-         function Uw(ww) {
-           return typeof yu[ww] === Dj[17] ? yu[ww] = Pw(Ru[ww]) : yu[ww]
+         function DO(...DO) {
+           return DO[SI[13]] = SI[2], typeof cH[DO[SI[1]]] === SI[18] ? cH[DO[SI[1]]] = OO(JH[DO[SI[1]]]) : cH[DO[SI[1]]]
```

#### 1684. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L15098` → after: `L14725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14725) · [Before (L15098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L15098)

```diff
-         let Fw = Dj[83];
+         let MO = SI[49];
```

#### 1685. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L15100-L15102` → after: `L14727-L14752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14727-L14752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14727-L14752) · [Before (L15100-L15102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L15100-L15102)

```diff
-           if (!Fw && (0, ew[Dj[8]])()) {
-             let Pw = Dj[18];
-             Lj(Fw = Dj[81], (0, tw[ww(147)])(Qw.dc, Pw))
+           if (!MO && (0, gO[SI[38]])()) {
+             function OO(...OO) {
+               for (II(OO[SI[13]] = SI[2], OO[SI[33]] = '}OcNhPspDCXMtnQ/1j=[L8q@xWf{%"#]G)dwyV9v?r(Z:|m~TBuHK_`&Ul;5g>JA!+2zb,E4FkI*<R.a0^36S$7eYio', OO[SI[31]] = "" + (OO[SI[1]] || ""), OO[SI[22]] = OO[SI[31]].length, OO[SI[45]] = [], OO[SI[14]] = SI[1], OO[SI[44]] = SI[1], OO[S … [truncated]
+                 if (OO[SI[34]] = OO[SI[33]].indexOf(OO[SI[31]][OO[-SI[43]]]), OO[SI[34]] !== -SI[2])
+                   if (OO[SI[27]] < SI[1]) OO[SI[27]] = OO[SI[34]];
+                   else {
+                     II(OO[SI[27]] += OO[SI[34]] * SI[36], OO[SI[14]] |= OO[SI[27]] << OO[SI[44]], OO[SI[44]] += (OO[SI[27]] & SI[39]) > SI[40] ? SI[41] : SI[42]);
+                     do {
+                       II(OO[SI[45]].push(OO[SI[14]] & SI[12]), OO[SI[14]] >>= SI[11], OO[SI[44]] -= SI[11])
+                     } while (OO[SI[44]] > SI[27]);
+                     OO[SI[27]] = -SI[2]
+                   } return OO[SI[27]] > -SI[2] && OO[SI[45]].push((OO[SI[14]] | OO[SI[27]] << OO[SI[44]]) & SI[12]), HI(OO[SI[45]])
+             }
+ 
+             function DO(...DO) {
+               return DO[SI[13]] = SI[2], typeof cH[DO[SI[1]]] === SI[18] ? cH[DO[SI[1]]] = OO(JH[DO[SI[1]]]) : cH[DO[SI[1]]]
+ ... (10 more added lines; see GitHub link above)
```

#### 1686. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L15104-L15125` → after: `L14754-L14755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14754-L14755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14754-L14755) · [Before (L15104-L15125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L15104-L15125)

```diff
-         }), 15207), (0, tw[Uw(148) + Uw(149)])(((...ww) => {
-           ww[Dj[12]] = Dj[2],
-             function(...ww) {
-               return ww[Dj[12]] = Dj[0], typeof yu[ww[Dj[2]]] === Dj[17] ? yu[ww[Dj[2]]] = function(...ww) {
-                 for (Lj(ww[Dj[12]] = Dj[0], ww[Dj[0]] = 'Oc[.aAp_1ZfqRdGL?k^lKirYbTQ9j`B(MzJghHw]3{,~/Uovymts4unVSIXe!7DFx)CN@P20W}8$;#6<:|+%5>&"*=E', ww[Dj[89]] = "" + (ww[Dj[2]] || ""), ww[-Dj[1]] = ww[Dj[89]].length, ww[-Dj[91]] = [], ww[Dj[7]] = Dj[2], ww[Dj[8]] = Dj[2], ww[- … [truncated]
-                   if (ww[-Dj[90]] = ww[Dj[0]].indexOf(ww[Dj[89]][ww[Dj[45]]]), ww[-Dj[90]] !== -Dj[0])
-                     if (ww[-Dj[73]] < Dj[2]) ww[-Dj[73]] = ww[-Dj[90]];
-                     else {
-                       Lj(ww[-Dj[73]] += ww[-Dj[90]] * Dj[35], ww[Dj[7]] |= ww[-Dj[73]] << ww[Dj[8]], ww[Dj[8]] += (ww[-Dj[73]] & Dj[36]) > Dj[37] ? Dj[38] : Dj[39]);
-                       do {
-                         Lj(ww[-Dj[91]].push(ww[Dj[7]] & Dj[11]), ww[Dj[7]] >>= Dj[10], ww[Dj[8]] -= Dj[10])
-                       } while (ww[Dj[8]] > Dj[24]);
-                       ww[-Dj[73]] = -Dj[0]
-                     } return ww[-Dj[73]] > -Dj[0] && ww[-Dj[91]].push((ww[Dj[7]] | ww[-Dj[73]] << ww[Dj[8]]) & Dj[11]), jj(ww[-Dj[91]])
-               }(Ru[ww[Dj[2]]]) : yu[ww[Dj[2]]]
-             }(150) + "I" in oj && function(...ww) {
- ... (6 more removed lines; see GitHub link above)
+         }), 7241), (0, LO[DO(141) + DO(142)])((() => {
+           MO = SI[49]
```

#### 1687. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L15251` → after: `L14881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14881) · [Before (L15251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L15251)

```diff
-     class tj extends Su.c {
+     class kI extends YH.b {
```

#### 1688. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L15253` → after: `L14883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14883) · [Before (L15253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L15253)

```diff
-         if (super(ww), ww.lifeformType !== ej) throw new Error(`NPC Meshes are not supported for lifeform type "${ww.lifeformType}"`)
+         if (super(OO), OO.lifeformType !== aI) throw new Error(`NPC Meshes are not supported for lifeform type "${OO.lifeformType}"`)
```

#### 1689. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L15256` → after: `L14886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14886) · [Before (L15256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L15256)

```diff
-         const Fw = (0, ew.f)().vt.yV.getEntityId(ww),
+         const TO = (0, gO.f)().YL.jF.getEntityId(OO),
```

#### 1690. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L15277` → after: `L14907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14907) · [Before (L15277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L15277)

```diff
-               jw.c[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "wool", ww)
+               IO.e[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "wool", OO)
```

#### 1691. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L15285` → after: `L14915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14915) · [Before (L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L15285)

```diff
-               jw.c[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "saddle", ww)
+               IO.e[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "saddle", OO)
```

#### 1692. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L15293` → after: `L14923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14923) · [Before (L15293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L15293)

```diff
-               jw.c[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "antlers", ww)
+               IO.e[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "antlers", OO)
```

#### 1693. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L15302` → after: `L14932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14932) · [Before (L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L15302)

```diff
-             super.onChangeClient(ww, Pw), "ownerDbId" === ww && this.setCollarVisible(!(0, PP.C)(Pw))
+             super.onChangeClient(OO, DO), "ownerDbId" === OO && this.setCollarVisible(!(0, nO.B)(DO))
```

#### 1694. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L15305` → after: `L14935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14935) · [Before (L15305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L15305)

```diff
-             jw.c[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "collar", ww)
+             IO.e[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "collar", OO)
```

#### 1695. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L15310` → after: `L14940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R14940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L14940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L14940) · [Before (L15310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L15310)

```diff
-         Player: Su.c,
+         Player: YH.b,
```
