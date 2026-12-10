# Changed — Bundle Modifications Report (Part 075 / 076)

- **Updated at**: `2026-12-11T01:35 JST`
- **Part**: `75 / 76` (**401** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 074](part-074.md) · [Part 076 →](part-076.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (8wx45.6e265ffb → u5xdw.1043d2f9 · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (1993 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 1249. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24285-L24286` → after: `L23546-L23548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23546-L23548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23546-L23548) · [Before (L24285-L24286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24285-L24286)

```diff
-           function rt(tt, pt) {
-             return pt > tt
+           function gW() {
+             var rr;
+             null === (rr = Ar) || void 0 === rr || rr.close(), Ar = null, dr.j.removeItem(Xr), dr.g.removeItem(Sr)
```

#### 1250. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24290` → after: `L23552-L23581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23552-L23581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23552-L23581) · [Before (L24290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24290)

```diff
-             return 0 === Ut.size ? ot(rt) : et
+             const rr = Lr;
+             if (null === rr || ar) return;
+             const Wr = (0, Rr.peekVisitSessionId)(),
+               or = {
+                 v: 1,
+                 page: pr,
+                 client: rr.client,
+                 startedAt: rr.startedAt,
+                 beatAt: Date.now(),
+                 visible: "visible" === document.visibilityState,
+                 snapshot: {
+                   ...UW(),
+                   ...BW(rr)
+                 },
+                 visit: Wr,
+                 release: String(xr.b),
+ ... (14 more added lines; see GitHub link above)
```

#### 1251. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24294-L24296` → after: `L23585-L23593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23585-L23593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23585-L23593) · [Before (L24294-L24296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24294-L24296)

```diff
-             Gt = null, et = ot(rt), (0, Rt.unstable_batchedUpdates)((() => {
-               for (const tt of Ut) tt()
-             }))
+             return null === Lr || "home" === Lr.client ? null : SW(BW(Lr))
+           }
+ 
+           function SW(rr) {
+             let {
+               renderDistance: Wr,
+               renderDistanceVertical: or
+             } = rr;
+             return "number" === typeof Wr && "number" === typeof or ? [Wr, or] : null
```

#### 1252. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24300-L24302` → after: `L23597-L23609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23597-L23609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23597-L23609) · [Before (L24300-L24302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24300-L24302)

```diff
-             if (null !== Gt && (clearTimeout(Gt), Gt = null), mt) return void(Tt = !0);
-             const tt = performance.now();
-             ot(rt) !== et && (kt = tt + bt), tt < kt ? Kt() : Gt = setTimeout(Kt, bt)
+             const rr = Lr;
+             return null === rr ? {
+               client: null,
+               playedS: null,
+               snapshot: UW()
+             } : {
+               client: rr.client,
+               playedS: Math.round((Date.now() - rr.startedAt) / 1e3),
+               snapshot: {
+                 ...UW(),
+                 ...BW(rr)
+               }
+             }
```

#### 1253. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24306` → after: `L23613-L23617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23613-L23617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23613-L23617) · [Before (L24306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24306)

```diff
-             mt = tt, tt && null !== Gt && (clearTimeout(Gt), Gt = null, Tt = !0), !tt && Tt && (Tt = !1, Kt())
+             try {
+               return rr.snapshot()
+             } catch (Wr) {
+               return console.warn("Couldn't read the page kill snapshot", Wr), {}
+             }
```

#### 1254. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24309-L24310` → after: `L23620-L23621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23620-L23621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23620-L23621) · [Before (L24309-L24310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24309-L24310)

```diff
-           function ot(tt) {
-             return tt(document.documentElement.clientWidth, document.documentElement.clientHeight)
+           function NW() {
+             return Date.now() - performance.timeOrigin
```

#### 1255. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24313-L24317` → after: `L23624-L23632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23624-L23632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23624-L23632) · [Before (L24313-L24317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24313-L24317)

```diff
-           function It(tt) {
-             window.addEventListener("resize", tt), window.addEventListener("orientationchange", tt);
-             const pt = "function" === typeof window.matchMedia ? (0, At.i)("(orientation: portrait)", tt) : null;
-             return () => {
-               window.removeEventListener("resize", tt), window.removeEventListener("orientationchange", tt), null === pt || void 0 === pt || pt()
+           function UW() {
+             var rr, Wr;
+             const or = performance.memory;
+             return {
+               pageAgeS: Math.round(NW() / 1e3),
+               deviceMemory: null !== (rr = navigator.deviceMemory) && void 0 !== rr ? rr : null,
+               cores: null !== (Wr = navigator.hardwareConcurrency) && void 0 !== Wr ? Wr : null,
+               jsHeapMiB: or ? zW(or.Qp) : null,
+               jsHeapLimitMiB: or ? zW(or.Cp) : null
```

#### 1256. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24322-L24345` → after: `L23637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23637) · [Before (L24322-L24345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24322-L24345)

```diff
-             const [pt, ht] = (0, Lt.useState)((() => ot(tt))), Rt = (0, Lt.useRef)(tt);
-             Rt.current = tt;
-             const At = (0, Lt.useRef)(pt);
-             return At.current = pt, (0, Lt.useEffect)((() => {
-               const tt = () => {
-                 const tt = ot(Rt.current);
-                 tt !== At.current && (At.current = tt, ht(tt))
-               };
-               return 0 === Ut.size && (et = ot(rt), kt = 0, Ot = It(it)), Ut.add(tt), tt(), () => {
-                 var pt;
-                 (Ut.delete(tt), 0 === Ut.size) && (null === (pt = Ot) || void 0 === pt || pt(), Ot = null)
-               }
-             }), []), pt
-           }
-         }, , , , (tt, pt, ht) => {
-           ht.d(pt, {
- ... (8 more removed lines; see GitHub link above)
+             return Math.round(rr / Dr * 10) / 10
```

#### 1257. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24348-L24354` → after: `L23640-L23650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23640-L23650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23640-L23650) · [Before (L24348-L24354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24348-L24354)

```diff
-           function At(tt, pt) {
-             const ht = window.matchMedia(tt),
-               Lt = () => {
-                 pt(ht.matches)
-               };
-             return ht.addEventListener("change", Lt), () => {
-               ht.removeEventListener("change", Lt)
+           function DW() {
+             if (null === Ar && "undefined" !== typeof BroadcastChannel) try {
+               const rr = new BroadcastChannel(zr);
+               rr.onmessage = Wr => {
+                 var or;
+                 (null === (or = Wr.data) || void 0 === or ? void 0 : or.ask) === pr && rr.postMessage({
+                   alive: pr
+                 })
+               }, Ar = rr
+             } catch (rr) {
+               console.warn("Couldn't open the page kill channel", rr)
```

#### 1258. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24363-L24370` → after: `L23654-L23663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23654-L23663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23654-L23663) · [Before (L24363-L24370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24363-L24370)

```diff
-           ht.d(pt, {
-             b: () => kt,
-             d: () => mt,
-             g: () => rt,
-             k: () => ft,
-             l: () => et,
-             m: () => Ot,
-             p: () => Kt
+           or.r(Wr), or.d(Wr, {
+             CONNECTED_ACTIVITY_REFRESH_MS: () => dr,
+             VISIT_SESSION_EXPIRY_MS: () => Zr,
+             getLastInputAtMs: () => Kr,
+             getVisitSessionId: () => Nr,
+             isVisitKeptByGameServer: () => Dr,
+             onVisitSessionGameServerConnected: () => zr,
+             onVisitStarted: () => Br,
+             peekVisitSessionId: () => Ur,
+             setupVisitSessionTracking: () => Lr
```

#### 1259. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24372-L24377` → after: `L23665-L23679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23665-L23679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23665-L23679) · [Before (L24372-L24377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24372-L24377)

```diff
-           var Lt = ht(1180),
-             Rt = ht(914),
-             At = ht(39);
-           const bt = 160,
-             Ut = "cameraFOVPortraitFollowsDefault",
-             Gt = "portraitFovCohort";
+           var mr = or(1076),
+             xr = or(1139),
+             Vr = or(37);
+           const Zr = 3e5,
+             dr = 3e4,
+             Rr = 3e4,
+             gr = {
+               idStorageKey: "visitSessionId",
+               lastActivityStorageKey: "visitSessionLastActivityMs",
+               expiryMs: Zr
+             };
+           let Xr = null,
+             nr = null,
+             Sr = !1;
+           const Er = [];
```

#### 1260. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24379-L24380` → after: `L23681-L23684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23681-L23684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23681-L23684) · [Before (L24379-L24380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24379-L24380)

```diff
-           function et() {
-             return "wide" === Rt.c.portrait_fov_v1 ? bt : Lt.b
+           function Br(rr) {
+             return Er.push(rr), () => {
+               const Wr = Er.indexOf(rr); - 1 !== Wr && Er.splice(Wr, 1)
+             }
```

#### 1261. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24384` → after: `L23688-L23700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23688-L23700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23688-L23700) · [Before (L24384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24384)

```diff
-             return null !== At.g.getItem("cameraFOV")
+             let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vr.j;
+             const Wr = (0, xr.b)(rr, gr),
+               or = null !== Wr && (0, xr.e)(rr, gr),
+               Zr = or ? Wr : (0, mr.h)();
+             (0, xr.l)(rr, gr, Zr);
+             const dr = Sr ? "return" : "load";
+             if (Sr = !0, !or)
+               for (const mr of Er) try {
+                 mr(Zr, dr)
+               } catch (Rr) {
+                 console.error("Visit started listener failed", Rr)
+               }
+             return Zr
```

#### 1262. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24388` → after: `L23704-L23706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23704-L23706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23704-L23706) · [Before (L24388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24388)

```diff
-             return null !== At.g.getItem("cameraFOVPortrait")
+             let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vr.j;
+             const Wr = (0, xr.b)(rr, gr);
+             return null !== Wr && (0, xr.e)(rr, gr) ? Wr : null
```

#### 1263. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24391-L24393` → after: `L23709-L23717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23709-L23717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23709-L23717) · [Before (L24391-L24393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24391-L24393)

```diff
-           function Tt() {
-             const tt = At.g.getItem("cameraFOV");
-             return null !== tt && !0 !== At.g.getItem(Ut) ? tt : et()
+           function zr(rr) {
+             let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vr.j;
+             pr(), (0, xr.h)(Wr, gr);
+             const or = setInterval((() => {
+               rr() ? (0, xr.e)(Wr, gr) ? (0, xr.h)(Wr, gr) : Nr(Wr) : Xr === or && pr()
+             }), dr);
+             return Xr = or, () => {
+               Xr === or && pr()
+             }
```

#### 1264. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24397-L24398` → after: `L23721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23721) · [Before (L24397-L24398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24397-L24398)

```diff
-             const tt = At.g.getItem(Gt);
-             return "eligible" === tt || "saved" === tt ? tt : kt() || mt() ? "saved" : "eligible"
+             return null !== Xr
```

#### 1265. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24402` → after: `L23725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23725) · [Before (L24402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24402)

```diff
-             return "eligible" === Ot()
+             null !== Xr && (clearInterval(Xr), Xr = null)
```

#### 1266. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24406-L24407` → after: `L23729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23729) · [Before (L24406-L24407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24406-L24407)

```diff
-             var tt;
-             return null !== (tt = At.g.getItem("cameraFOVPortrait")) && void 0 !== tt ? tt : Tt()
+             return nr
```

#### 1267. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24410-L24414` → after: `L23732-L23753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23732-L23753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23732-L23753) · [Before (L24410-L24414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24410-L24414)

```diff
-           function Kt(tt, pt, ht, Lt) {
-             const Rt = tt.cameraFOV !== pt.cameraFOV;
-             (Rt || tt.cameraFOVPortrait !== pt.cameraFOVPortrait) && At.g.setItem(Gt, Lt);
-             const bt = !mt() && Rt;
-             bt && !ht && At.g.setItem(Ut, !0), (tt.cameraFOVPortrait !== pt.cameraFOVPortrait || bt) && (tt.cameraFOVPortrait === Tt() ? At.g.removeItem("cameraFOVPortrait") : At.g.setItem("cameraFOVPortrait", tt.cameraFOVPortrait))
+           function Lr() {
+             Nr();
+             const rr = () => {
+               nr = performance.now()
+             };
+             let Wr = Date.now();
+             const or = () => {
+               rr(), Date.now() - Wr >= Rr && (Wr = Date.now(), Nr())
+             };
+             for (const mr of ["pointerdown", "keydown", "wheel"]) window.addEventListener(mr, or, {
+               capture: !0,
+               passive: !0
+             });
+             for (const mr of ["pointermove", "touchmove"]) window.addEventListener(mr, rr, {
+               capture: !0,
+               passive: !0
+ ... (6 more added lines; see GitHub link above)
```

#### 1268. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24416` → after: `L23755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23755) · [Before (L24416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24416)

```diff
-         }, , , , , , (tt, pt, ht) => {
+         }, , , , (rr, Wr, or) => {
```

#### 1269. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24418-L24419` → after: `L23757-L23760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23757-L23760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23757-L23760) · [Before (L24418-L24419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24418-L24419)

```diff
-             c: () => At,
-             f: () => bt
+             b: () => xr,
+             e: () => Vr,
+             h: () => Zr,
+             l: () => dr
```

#### 1270. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24421-L24422` → after: `L23762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23762) · [Before (L24421-L24422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24421-L24422)

```diff
-           var Lt = ht(39);
-           const Rt = "purchaseProtectionPending";
+           var mr = or(423);
```

#### 1271. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24424-L24425` → after: `L23764-L23766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23764-L23766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23764-L23766) · [Before (L24424-L24425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24424-L24425)

```diff
-           function At() {
-             return Lt.g.getItem(Rt)
+           function xr(rr, Wr) {
+             const or = rr.getItem(Wr.idStorageKey);
+             return "string" === typeof or && (0, mr.Nc)(or) ? or : null
```

#### 1272. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24428-L24429` → after: `L23769-L23771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23769-L23771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23769-L23771) · [Before (L24428-L24429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24428-L24429)

```diff
-           function bt(tt) {
-             null === tt ? Lt.g.removeItem(Rt) : Lt.g.setItem(Rt, tt)
+           function Vr(rr, Wr) {
+             const or = rr.getItem(Wr.lastActivityStorageKey);
+             return !("number" !== typeof or || !Number.isFinite(or)) && Date.now() - or <= Wr.expiryMs
```

#### 1273. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24441-L24443` → after: `L23774-L23775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23774-L23775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23774-L23775) · [Before (L24441-L24443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24441-L24443)

```diff
-           function Gt(tt) {
-             for (const pt of Array.from(tt.querySelectorAll(Lt))) pt.remove();
-             for (const pt of Array.from(tt.querySelectorAll(Rt))) pt.closest(At) || pt.remove()
+           function Zr(rr, Wr) {
+             rr.setItem(Wr.lastActivityStorageKey, Date.now())
```

#### 1274. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24446-L24447` → after: `L23778-L23779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23778-L23779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23778-L23779) · [Before (L24446-L24447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24446-L24447)

```diff
-           function et(tt) {
-             return Array.from(tt.addedNodes).some((tt => tt instanceof Element && (tt.matches(bt) || null !== tt.querySelector(bt))))
+           function dr(rr, Wr, or) {
+             rr.setItem(Wr.idStorageKey, or), Zr(rr, Wr)
```

#### 1275. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24449-L24458` → after: `L23781-L23784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23781-L23784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23781-L23784) · [Before (L24449-L24458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24449-L24458)

```diff
- 
-           function kt(tt) {
-             Gt(tt);
-             const pt = new MutationObserver((pt => {
-               pt.some(et) && Gt(tt)
-             }));
-             return pt.observe(tt, {
-               childList: !0,
-               subtree: !0
-             }), () => pt.disconnect()
+         }, , , , , (rr, Wr, or) => {
+           function mr() {
+             var rr;
+             return null !== (rr = "u5xdw") ? rr : ""
```

#### 1276. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24462-L24475` → after: `L23788-L23790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23788-L23790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23788-L23790) · [Before (L24462-L24475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24462-L24475)

```diff
-             const tt = document.getElementById(Ut);
-             if (tt) return kt(tt);
-             let pt = null;
-             const ht = new MutationObserver((() => {
-               const tt = document.getElementById(Ut);
-               tt && (ht.disconnect(), pt = kt(tt))
-             }));
-             return ht.observe(document.documentElement, {
-               childList: !0
-             }), document.body && ht.observe(document.body, {
-               childList: !0
-             }), () => {
-               var tt;
-               ht.disconnect(), null === (tt = pt) || void 0 === tt || tt()
+             const rr = mr();
+             return "" === rr ? {} : {
+               clientBuild: rr
```

#### 1277. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24481-L24482` → after: `L23801-L23802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23801-L23802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23801-L23802) · [Before (L24481-L24482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24481-L24482)

```diff
-             e: () => gt,
-             h: () => nt,
+             g: () => er,
+             i: () => tr,
```

#### 1278. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24488` → after: `L23807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23807) · [Before (L24488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24488)

```diff
-             x: () => vt
+             w: () => Ir
```

#### 1279. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24490-L24505` → after: `L23809-L23824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23809-L23824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23809-L23824) · [Before (L24490-L24505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24490-L24505)

```diff
-           var Lt = ht(1324),
-             Rt = ht(123),
-             At = ht(1262),
-             bt = ht(1269),
-             Ut = ht(1278),
-             Gt = ht(1285),
-             et = ht(1287),
-             kt = ht(1293),
-             mt = ht(1317),
-             Tt = ht(781),
-             Ot = ht(396),
-             rt = ht(723),
-             ft = ht(424),
-             Kt = ht(741),
-             it = ht(1215),
-             qt = ht(1242);
+           var mr = or(1240),
+             xr = or(125),
+             Vr = or(1195),
+             Zr = or(1199),
+             dr = or(1208),
+             Rr = or(1217),
+             gr = or(1220),
+             Xr = or(1222),
+             nr = or(1234),
+             Sr = or(773),
+             Er = or(382),
+             Br = or(699),
+             Nr = or(412),
+             Ur = or(707),
+             zr = or(1157),
+             Dr = or(1174);
```

#### 1280. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24530` → after: `L23849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23849) · [Before (L24530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24530)

```diff
-             (0, Ot.l)() || (0, Tt.isDiscordClient)() && ((0, Ot.g)() ? (console.log("Discord: in discord preprod, loading preprod"), tt = "preprod") : (console.log("Discord: in discord prod, loading bloxd.io"), tt = "bloxd.io"));
+             (0, Er.j)() || (0, Sr.isDiscordClient)() && ((0, Er.f)() ? (console.log("Discord: in discord preprod, loading preprod"), rr = "preprod") : (console.log("Discord: in discord prod, loading bloxd.io"), rr = "bloxd.io"));
```

#### 1281. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24532-L24534` → after: `L23851-L23853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23851-L23853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23851-L23853) · [Before (L24532-L24534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24532-L24534)

```diff
-               crazyGamesNinetyNineNightsBundle: At.d,
-               coolmathgames: bt.c,
-               preprod: Ut.d,
+               crazyGamesNinetyNineNightsBundle: Vr.b,
+               coolmathgames: Zr.b,
+               preprod: dr.c,
```

#### 1282. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24536` → after: `L23855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23855) · [Before (L24536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24536)

```diff
-               "bloxd.io": et.e
+               "bloxd.io": gr.d
```

#### 1283. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24542` → after: `L23861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23861) · [Before (L24542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24542)

```diff
-               } if (console.log(`Aggregator is ${tt}`), "bloxd.io" === tt && qt.j) return lt = !0,
+               } if (console.log(`Aggregator is ${rr}`), "bloxd.io" === rr && Dr.h) return fr = !0,
```

#### 1284. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24549` → after: `L23868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23868) · [Before (L24549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24549)

```diff
-                   At = tt => !Lt.has(tt) && !(0, rt.I)(Rt.d[tt]) && (Lt.add(tt), !0),
+                   Vr = rr => !mr.has(rr) && !(0, Br.E)(xr.c[rr]) && (mr.add(rr), !0),
```

#### 1285. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24567-L24568` → after: `L23886-L23887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23886-L23887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23886-L23887) · [Before (L24567-L24568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24567-L24568)

```diff
-               }(et.e);
-             if ("bloxd.io" === tt && it.d) {
+               }(gr.d);
+             if ("bloxd.io" === rr && zr.c) {
```

#### 1286. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24577` → after: `L23896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23896) · [Before (L24577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24577)

```diff
-                   return 0 !== pt ? Rt : 0 === ht ? [...Rt, It] : [...Rt, ...null !== (Lt = Qt[ht]) && void 0 !== Lt ? Lt : []]
+                   return 0 !== Wr ? xr : 0 === or ? [...xr, Kr] : [...xr, ...null !== (mr = Lr[or]) && void 0 !== mr ? mr : []]
```

#### 1287. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24586-L24587` → after: `L23905-L23906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23905-L23906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23905-L23906) · [Before (L24586-L24587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24586-L24587)

```diff
-               }(et.e);
-               return ht = et.e, jt = ht.homeRowSize + ot, tt
+               }(gr.d);
+               return or = gr.d, Ar = or.homeRowSize + pr, rr
```

#### 1288. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24594` → after: `L23913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23913) · [Before (L24594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24594)

```diff
-             return lt ? Dt : ft.Xb
+             return fr ? Fr : Nr.Db
```

#### 1289. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24607` → after: `L23926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23926) · [Before (L24607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24607)

```diff
-               const tt = Rt.d[Zt];
+               const rr = xr.c[vr];
```

#### 1290. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24617-L24618` → after: `L23936-L23937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23936-L23937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23936-L23937) · [Before (L24617-L24618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24617-L24618)

```diff
-             const pt = null !== (tt = Pt().availableGameNamesWithVariation.categoryGroup) && void 0 !== tt ? tt : [];
-             return (0, kt.i)(pt)
+             const Wr = null !== (rr = br().availableGameNamesWithVariation.categoryGroup) && void 0 !== rr ? rr : [];
+             return (0, Xr.f)(Wr)
```

#### 1291. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24629` → after: `L23948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23948) · [Before (L24629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24629)

```diff
-             const tt = (0, mt.e)(Pt());
+             const rr = (0, nr.b)(br());
```

#### 1292. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24636-L24640` → after: `L23955-L23959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23955-L23959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23955-L23959) · [Before (L24636-L24640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24636-L24640)

```diff
-             const Lt = new Set((0, ft.hc)(ht));
-             return [...new Set((0, mt.e)(Pt()))].filter((tt => {
-               if ((0, Kt.j)(tt)) return !1;
-               const At = Rt.d[tt];
-               return !(0, rt.I)(At) && (pt(At.title).toLowerCase().includes(ht) || pt(At.description).toLowerCase().includes(ht) || Lt.has(At.type))
+             const mr = new Set((0, Nr.Ub)(or));
+             return [...new Set((0, nr.b)(br()))].filter((rr => {
+               if ((0, Ur.l)(rr)) return !1;
+               const Vr = xr.c[rr];
+               return !(0, Br.E)(Vr) && (Wr(Vr.title).toLowerCase().includes(or) || Wr(Vr.description).toLowerCase().includes(or) || mr.has(Vr.type))
```

#### 1293. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24643` → after: `L23962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23962) · [Before (L24643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24643)

```diff
-         }, , , , , (tt, pt, ht) => {
+         }, , , , (rr, Wr, or) => {
```

#### 1294. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24645-L24648` → after: `L23964-L23967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23964-L23967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23964-L23967) · [Before (L24645-L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24645-L24648)

```diff
-             d: () => Ot,
-             e: () => it,
-             i: () => mt,
-             m: () => Kt
+             c: () => Er,
+             f: () => zr,
+             g: () => nr,
+             i: () => Ur
```

#### 1295. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24650-L24653` → after: `L23969-L23972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23969-L23972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23969-L23972) · [Before (L24650-L24653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24650-L24653)

```diff
-           var Lt = ht(1223),
-             Rt = ht(914),
-             At = ht(781),
-             bt = ht(39);
+           var mr = or(1162),
+             xr = or(906),
+             Vr = or(773),
+             Zr = or(37);
```

#### 1296. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24666` → after: `L23985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23985) · [Before (L24666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24666)

```diff
-             kt = (0, Lt.c)("cg_first_screen_v1", (() => (0, Lt.g)("cg_first_screen_v1"))),
+             Xr = (0, mr.b)("cg_first_screen_v1", (() => (0, mr.f)("cg_first_screen_v1"))),
```

#### 1297. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24668` → after: `L23987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23987) · [Before (L24668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24668)

```diff
-             Tt = kt.inCohort ? Rt.c.cg_first_screen_v1 : null,
+             Sr = Xr.inCohort ? xr.b.cg_first_screen_v1 : null,
```

#### 1298. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24672` → after: `L23991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23991) · [Before (L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24672)

```diff
-             return null !== Tt && Tt in Gt ? Tt : null
+             return null !== Sr && Sr in Rr ? Sr : null
```

#### 1299. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24677` → after: `L23996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L23996) · [Before (L24677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24677)

```diff
-             return "number" === typeof tt && Number.isFinite(tt) ? tt : 0
+             return "number" === typeof rr && Number.isFinite(rr) ? rr : 0
```

#### 1300. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24688` → after: `L24007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24007) · [Before (L24688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24688)

```diff
-         }, , , , , , , , (tt, pt, ht) => {
+         }, , , , , (rr, Wr, or) => {
```

#### 1301. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24690-L24691` → after: `L24009-L24010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24009-L24010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24009-L24010) · [Before (L24690-L24691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24690-L24691)

```diff
-             c: () => Tt,
-             g: () => Ot
+             b: () => Sr,
+             f: () => Er
```

#### 1302. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24693-L24698` → after: `L24012-L24017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24012-L24017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24012-L24017) · [Before (L24693-L24698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24693-L24698)

```diff
-           var Lt = ht(1226),
-             Rt = ht(914),
-             At = ht(781),
-             bt = ht(111),
-             Ut = ht(1233),
-             Gt = ht(39);
+           var mr = or(1166),
+             xr = or(906),
+             Vr = or(773),
+             Zr = or(113),
+             dr = or(1168),
+             Rr = or(37);
```

#### 1303. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24707` → after: `L24026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24026) · [Before (L24707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24707)

```diff
-             if ("undefined" === typeof window || !(0, Rt.l)(tt)) return {
+             if ("undefined" === typeof window || !(0, xr.i)(rr)) return {
```

#### 1304. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24727` → after: `L24046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24046) · [Before (L24727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24727)

```diff
-             if ("crazygames" !== At.siteUsed || "true" !== bt.currentUrl.getSearchParam("isFirstSession") || !Ut.l || (0, Lt.j)()) return !1;
+             if ("crazygames" !== Vr.siteUsed || "true" !== Zr.currentUrl.getSearchParam("isFirstSession") || !dr.j || (0, mr.i)()) return !1;
```

#### 1305. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24729` → after: `L24048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24048) · [Before (L24729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24729)

```diff
-             const ht = null !== (pt = mt) && void 0 !== pt ? pt : Gt.g.getItem(kt);
+             const or = null !== (Wr = nr) && void 0 !== Wr ? Wr : Rr.g.getItem(Xr);
```

#### 1306. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24736` → after: `L24055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24055) · [Before (L24736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24736)

```diff
-             }(Ot) && (!(0, Rt.l)(Ot) || (mt = Math.random() < .5 ? tt : Ot, Gt.g.setItem(kt, mt), mt === tt))
+             }(Er) && (!(0, xr.i)(Er) || (nr = Math.random() < .5 ? rr : Er, Rr.g.setItem(Xr, nr), nr === rr))
```

#### 1307. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24738` → after: `L24057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24057) · [Before (L24738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24738)

```diff
-         }, , , (tt, pt, ht) => {
+         }, , , , (rr, Wr, or) => {
```

#### 1308. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24740-L24743` → after: `L24059-L24062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24059-L24062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24059-L24062) · [Before (L24740-L24743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24740-L24743)

```diff
-             e: () => Tt,
-             h: () => mt,
-             j: () => Ut,
-             n: () => kt
+             c: () => Sr,
+             f: () => nr,
+             i: () => dr,
+             m: () => Xr
```

#### 1309. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24745-L24748` → after: `L24064-L24067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24064-L24067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24064-L24067) · [Before (L24745-L24748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24745-L24748)

```diff
-           var Lt = ht(26),
-             Rt = ht(781),
-             At = ht(111),
-             bt = ht(1233);
+           var mr = or(25),
+             xr = or(773),
+             Vr = or(113),
+             Zr = or(1168);
```

#### 1310. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24751` → after: `L24070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24070) · [Before (L24751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24751)

```diff
-             return (0, bt.o)() || At.currentUrl.hasSearchParam("g") || (0, Rt.is99NightsCrazyGamesBundle)()
+             return (0, Zr.m)() || Vr.currentUrl.hasSearchParam("g") || (0, xr.is99NightsCrazyGamesBundle)()
```

#### 1311. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24761` → after: `L24080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24080) · [Before (L24761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24761)

```diff
-             let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bt.o;
+             let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zr.m;
```

#### 1312. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24766` → after: `L24085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24085) · [Before (L24766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24766)

```diff
-             let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bt.o;
+             let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zr.m;
```

#### 1313. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24770` → after: `L24089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24089) · [Before (L24770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24770)

```diff
-                 Lt.m.unsubscribe(kt), et.delete(Ut), pt()
+                 mr.l.unsubscribe(Xr), gr.delete(dr), Wr()
```

#### 1314. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24775` → after: `L24094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24094) · [Before (L24775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24775)

```diff
-               kt = Lt.m.subscribe("appManagerUpdated|gameState", (tt => {
+               Xr = mr.l.subscribe("appManagerUpdated|gameState", (rr => {
```

#### 1315. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24780` → after: `L24099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24099) · [Before (L24780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24780)

```diff
-         }, , , , , , , (tt, pt, ht) => {
+         }, , (rr, Wr, or) => {
```

#### 1316. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24786-L24787` → after: `L24105-L24108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24105-L24108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24105-L24108) · [Before (L24786-L24787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24786-L24787)

```diff
-             e: () => Rt,
-             i: () => Lt,
+             c: () => xr,
+             d: () => mr,
+             g: () => Vr,
+             j: () => gr,
```

#### 1317. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24789-L24791` → after: `L24110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24110) · [Before (L24789-L24791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24789-L24791)

```diff
-             l: () => et,
-             n: () => Gt,
-             o: () => Ut,
+             m: () => dr,
```

#### 1318. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24809` → after: `L24128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24128) · [Before (L24809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24809)

```diff
-         }, , , , , , , , , (tt, pt, ht) => {
+         }, , , , , , (rr, Wr, or) => {
```

#### 1319. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24813-L24814` → after: `L24133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24133) · [Before (L24813-L24814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24813-L24814)

```diff
-             f: () => kt,
-             j: () => Tt
+             h: () => Sr
```

#### 1320. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24816-L24820` → after: `L24135-L24139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24135-L24139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24135-L24139) · [Before (L24816-L24820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24816-L24820)

```diff
-           var Lt = ht(914),
-             Rt = ht(1223),
-             At = ht(781),
-             bt = ht(1250),
-             Ut = ht(39);
+           var mr = or(906),
+             xr = or(1162),
+             Vr = or(773),
+             Zr = or(1179),
+             dr = or(37);
```

#### 1321. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24822-L24823` → after: `L24141-L24142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24141-L24142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24141-L24142) · [Before (L24822-L24823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24822-L24823)

```diff
-           const et = (0, Rt.c)("classic_home_v1", (function() {
-               return "crazygames" === At.siteUsed ? (0, Rt.g)("classic_home_v1") : bt.g
+           const gr = (0, xr.b)("classic_home_v1", (function() {
+               return "crazygames" === Vr.siteUsed ? (0, xr.f)("classic_home_v1") : Zr.f
```

#### 1322. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24826` → after: `L24145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24145) · [Before (L24826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24826)

```diff
-             mt = et.inCohort ? Lt.c.classic_home_v1 : null,
+             nr = gr.inCohort ? mr.b.classic_home_v1 : null,
```

#### 1323. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24828` → after: `L24147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24147) · [Before (L24828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24828)

```diff
-         }, , , , , , , , (tt, pt, ht) => {
+         }, , , , , (rr, Wr, or) => {
```

#### 1324. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24830-L24831` → after: `L24149-L24150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24149-L24150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24149-L24150) · [Before (L24830-L24831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24830-L24831)

```diff
-             e: () => Ot,
-             g: () => Tt
+             c: () => Er,
+             f: () => Sr
```

#### 1325. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24833-L24838` → after: `L24152-L24157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24152-L24157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24152-L24157) · [Before (L24833-L24838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24833-L24838)

```diff
-           var Lt = ht(1258),
-             Rt = ht(1226),
-             At = ht(97),
-             bt = ht(1233),
-             Ut = ht(39),
-             Gt = ht(1159);
+           var mr = or(1187),
+             xr = or(1166),
+             Vr = or(103),
+             Zr = or(1168),
+             dr = or(37),
+             Rr = or(1070);
```

#### 1326. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24842` → after: `L24161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24161) · [Before (L24842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24842)

```diff
-             return At.featureFlags.tellsNewPlayers && bt.l && !(0, Rt.j)() && !Lt.c
+             return Vr.featureFlags.tellsNewPlayers && Zr.j && !(0, xr.i)() && !mr.d
```

#### 1327. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24857` → after: `L24176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24176) · [Before (L24857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24857)

```diff
-             c: () => Lt,
+             d: () => mr,
```

#### 1328. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24864` → after: `L24183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24183) · [Before (L24864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24864)

```diff
-             const pt = null !== (tt = window.bloxdRecoveryLink) && void 0 !== tt ? tt : null;
+             const Wr = null !== (rr = window.bloxdRecoveryLink) && void 0 !== rr ? rr : null;
```

#### 1329. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24867` → after: `L24186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24186) · [Before (L24867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24867)

```diff
-         }, , , , (tt, pt, ht) => {
+         }, , , , , , , , (rr, Wr, or) => {
```

#### 1330. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24869` → after: `L24188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24188) · [Before (L24869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24869)

```diff
-             d: () => Lt
+             b: () => mr
```

#### 1331. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24888` → after: `L24207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24207) · [Before (L24888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24888)

```diff
-         }, , , , , , , (tt, pt, ht) => {
+         }, , , , (rr, Wr, or) => {
```

#### 1332. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24890` → after: `L24209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24209) · [Before (L24890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24890)

```diff
-             c: () => Lt
+             b: () => mr
```

#### 1333. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24923` → after: `L24242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24242) · [Before (L24923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24923)

```diff
-             d: () => Rt
+             c: () => xr
```

#### 1334. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24937` → after: `L24256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24256) · [Before (L24937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24937)

```diff
-         }, , , , , , , (tt, pt, ht) => {
+         }, , , , , , , , , (rr, Wr, or) => {
```

#### 1335. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24955` → after: `L24274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24274) · [Before (L24955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24955)

```diff
-         }, , (tt, pt, ht) => {
+         }, , , (rr, Wr, or) => {
```

#### 1336. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24957` → after: `L24276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24276) · [Before (L24957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24957)

```diff
-             e: () => Lt
+             d: () => mr
```

#### 1337. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24974` → after: `L24293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24293) · [Before (L24974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24974)

```diff
-         }, , , , , , (tt, pt, ht) => {
+         }, , (rr, Wr, or) => {
```

#### 1338. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24978` → after: `L24297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24297) · [Before (L24978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24978)

```diff
-             i: () => mt
+             f: () => nr
```

#### 1339. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24980-L24985` → after: `L24299-L24304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24299-L24304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24299-L24304) · [Before (L24980-L24985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24980-L24985)

```diff
-           var Lt = ht(741),
-             Rt = ht(1300),
-             At = ht(1308),
-             bt = ht(743),
-             Ut = ht(123);
-           const Gt = new Set([...At.e, bt.n]);
+           var mr = or(707),
+             xr = or(1224),
+             Vr = or(1229),
+             Zr = or(715),
+             dr = or(125);
+           const Rr = new Set([...Vr.g, Zr.l]);
```

#### 1340. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24989` → after: `L24308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24308) · [Before (L24989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24989)

```diff
-             for (const ht of Object.keys(Ut.d)) {
+             for (const or of Object.keys(dr.c)) {
```

#### 1341. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24991-L24992` → after: `L24310-L24311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24310-L24311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24310-L24311) · [Before (L24991-L24992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L24991-L24992)

```diff
-               if (!Gt.has(ht) || (0, Lt.j)(At)) continue;
-               const bt = (0, Rt.e)(At, !0);
+               if (!Rr.has(or) || (0, mr.l)(Vr)) continue;
+               const Zr = (0, xr.f)(Vr, !0);
```

#### 1342. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25005` → after: `L24324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24324) · [Before (L25005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25005)

```diff
-             return null !== (pt = et.find((pt => pt === tt))) && void 0 !== pt ? pt : null
+             return null !== (Wr = gr.find((Wr => Wr === rr))) && void 0 !== Wr ? Wr : null
```

#### 1343. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25016` → after: `L24335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24335) · [Before (L25016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25016)

```diff
-         }, , , , , , , (tt, pt, ht) => {
+         }, , (rr, Wr, or) => {
```

#### 1344. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25019-L25020` → after: `L24338-L24339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24338-L24339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24338-L24339) · [Before (L25019-L25020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25019-L25020)

```diff
-             e: () => Ut,
-             f: () => et
+             f: () => dr,
+             g: () => gr
```

#### 1345. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25022-L25024` → after: `L24341-L24343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24341-L24343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24341-L24343) · [Before (L25022-L25024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25022-L25024)

```diff
-           var Lt = ht(741),
-             Rt = ht(432),
-             At = ht(743);
+           var mr = or(707),
+             xr = or(423),
+             Vr = or(715);
```

#### 1346. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25028` → after: `L24347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24347) · [Before (L25028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25028)

```diff
-             return (0, Lt.j)(tt) ? Gt((0, Lt.o)(tt)) : tt !== At.j || pt ? bt.includes(tt) ? "classic_survivalFactory" : "classic" === (0, Rt.gc)(tt) ? tt : (0, Rt.gc)(tt) : "classic_worlds"
+             return (0, mr.l)(rr) ? Rr((0, mr.n)(rr)) : rr !== Vr.h || Wr ? Zr.includes(rr) ? "classic_survivalFactory" : "classic" === (0, xr.Zb)(rr) ? rr : (0, xr.Zb)(rr) : "classic_worlds"
```

#### 1347. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25032` → after: `L24351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24351) · [Before (L25032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25032)

```diff
-             return (0, Lt.t)(tt)
+             return (0, mr.s)(rr)
```

#### 1348. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25036-L25037` → after: `L24355-L24356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24355-L24356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24355-L24356) · [Before (L25036-L25037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25036-L25037)

```diff
-             const pt = (0, Lt.o)(tt);
-             return pt && (0, Rt.Rc)(pt) ? pt : null
+             const Wr = (0, mr.n)(rr);
+             return Wr && (0, xr.Nc)(Wr) ? Wr : null
```

#### 1349. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25039` → after: `L24358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24358) · [Before (L25039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25039)

```diff
-         }, , , , , , , , (tt, pt, ht) => {
+         }, , , , , (rr, Wr, or) => {
```

#### 1350. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25041-L25042` → after: `L24360-L24361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24360-L24361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24360-L24361) · [Before (L25041-L25042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25041-L25042)

```diff
-             b: () => Rt,
-             e: () => Lt
+             d: () => xr,
+             g: () => mr
```

#### 1351. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25046` → after: `L24365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24365) · [Before (L25046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25046)

```diff
-         }, , , , , , , , , (tt, pt, ht) => {
+         }, , , , , (rr, Wr, or) => {
```

#### 1352. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25058` → after: `L24377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24377) · [Before (L25058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25058)

```diff
-             e: () => Lt
+             b: () => mr
```

#### 1353. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25060` → after: `L24379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24379) · [Before (L25060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25060)

```diff
-         }, , , , , , , (tt, pt, ht) => {
+         }, , , , , , (rr, Wr, or) => {
```

#### 1354. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25062` → after: `L24381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24381) · [Before (L25062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25062)

```diff
-             c: () => Ut,
+             b: () => dr,
```

#### 1355. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25065-L25066` → after: `L24384-L24385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24384-L24385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24384-L24385) · [Before (L25065-L25066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25065-L25066)

```diff
-             i: () => et,
-             j: () => Rt
+             h: () => gr,
+             i: () => xr
```

#### 1356. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25146` → after: `L24465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24465) · [Before (L25146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25146)

```diff
-         }, , , , , , (tt, pt) => {
+         }, , , , , , , (rr, Wr) => {
```

#### 1357. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25174` → after: `L24493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24493) · [Before (L25174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25174)

```diff
-         }, , , , (tt, pt, ht) => {
+         }, , , , , , , , (rr, Wr, or) => {
```

#### 1358. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25176` → after: `L24495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24495) · [Before (L25176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25176)

```diff
-             e: () => Vt
+             b: () => Tr
```

#### 1359. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25178-L25184` → after: `L24497-L24503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24497-L24503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24497-L24503) · [Before (L25178-L25184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25178-L25184)

```diff
-           var Lt = ht(64),
-             Rt = ht(1339),
-             At = ht(1345),
-             bt = ht(2353),
-             Ut = ht(1418),
-             Gt = ht(97),
-             et = ht(1330),
+           var mr = or(68),
+             xr = or(1259),
+             Vr = or(1267),
+             Zr = or(2286),
+             dr = or(1329),
+             Rr = or(103),
+             gr = or(1247),
```

#### 1360. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25186-L25219` → after: `L24505-L24538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24505-L24538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24505-L24538) · [Before (L25186-L25219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25186-L25219)

```diff
-             mt = ht(2532),
-             Tt = ht(1771),
-             Ot = ht(1679),
-             rt = ht(781),
-             ft = ht(2553),
-             Kt = ht(22),
-             it = ht(424),
-             qt = ht(4084),
-             ot = ht(4152),
-             It = ht(1994),
-             Qt = ht(1646),
-             Yt = ht(1631),
-             Bt = ht(3858),
-             Dt = ht(4165),
-             Mt = ht(4167),
-             Ct = ht(1982),
- ... (18 more removed lines; see GitHub link above)
+             nr = or(2475),
+             Sr = or(1743),
+             Er = or(1644),
+             Br = or(773),
+             Nr = or(2508),
+             Ur = or(20),
+             zr = or(412),
+             Dr = or(4085),
+             pr = or(4143),
+             Kr = or(1928),
+             Lr = or(1618),
+             lr = or(1604),
+             Qr = or(3848),
+             Fr = or(4153),
+             ar = or(4161),
+             Cr = or(1920),
+ ... (18 more added lines; see GitHub link above)
```

#### 1361. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25230` → after: `L24549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24549) · [Before (L25230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25230)

```diff
-             } = (0, Ut.A)(), {
+             } = (0, dr.v)(), {
```

#### 1362. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25234-L25235` → after: `L24553-L24554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24553-L24554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24553-L24554) · [Before (L25234-L25235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25234-L25235)

```diff
-             (0, Kt.l)(["openEverythingMenuName", "initSdkSelectorFinished", "appBilling"]);
-             const tp = (0, Rt.t)(),
+             (0, Ur.s)(["openEverythingMenuName", "initSdkSelectorFinished", "appBilling"]);
+             const jr = (0, xr.h)(),
```

#### 1363. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25240-L25242` → after: `L24559-L24561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24559-L24561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24559-L24561) · [Before (L25240-L25242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25240-L25242)

```diff
-               Lp = (0, It.d)(pp).length,
-               Rp = `${Et("socialBar:onlineFriendCount",{count:Lp})}. ${Et("socialBar:friendRequestCount",{count:hp.length})}`,
-               Ap = (0, Pt.O)(),
+               oW = (0, Kr.g)(rW).length,
+               mW = `${yr("socialBar:onlineFriendCount",{count:oW})}. ${yr("socialBar:friendRequestCount",{count:WW.length})}`,
+               xW = (0, br.J)(),
```

#### 1364. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25247` → after: `L24566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24566) · [Before (L25247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25247)

```diff
-               Gp = (0, vt.H)(),
+               dW = (0, Ir.K)(),
```

#### 1365. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25250-L25252` → after: `L24569-L24571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24569-L24571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24569-L24571) · [Before (L25250-L25252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25250-L25252)

```diff
-               Tp = null !== (pt = null === kp || void 0 === kp ? void 0 : kp.querySelector(".TitleContainer")) && void 0 !== pt ? pt : null,
-               Op = null !== (ht = null === kp || void 0 === kp ? void 0 : kp.querySelector(".HomeHeaderRightContainer")) && void 0 !== ht ? ht : null,
-               rp = (0, mt.h)({
+               nW = null !== (Wr = null === gW || void 0 === gW ? void 0 : gW.querySelector(".TitleContainer")) && void 0 !== Wr ? Wr : null,
+               SW = null !== (or = null === gW || void 0 === gW ? void 0 : gW.querySelector(".HomeHeaderRightContainer")) && void 0 !== or ? or : null,
+               EW = (0, nr.g)({
```

#### 1366. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25258` → after: `L24577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24577) · [Before (L25258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25258)

```diff
-               ip = (0, xt.j)(),
+               UW = (0, Hr.f)(),
```

#### 1367. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25266-L25269` → after: `L24585-L24588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24585-L24588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24585-L24588) · [Before (L25266-L25269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25266-L25269)

```diff
-                   return pt && ((0, jt.R)(), (0, Bt.d)().then((tt => {
-                     Rt || 0 === tt.length || "popup" === (0, Dt.b)((0, Mt.e)(tt[0]), {
-                       gameState: Kt.b.get("gameState"),
-                       isMenuOpen: (0, Ct.q)()
+                   return Wr && ((0, Ar.Y)(), (0, Qr.c)().then((rr => {
+                     xr || 0 === rr.length || "popup" === (0, Fr.c)((0, ar.d)(rr[0]), {
+                       gameState: Ur.d.get("gameState"),
+                       isMenuOpen: (0, Cr.p)()
```

#### 1368. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25272` → after: `L24591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24591) · [Before (L25272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25272)

```diff
-                         body: tt => (0, Xt.jsx)(lt.c, {
+                         body: rr => (0, wr.jsx)(fr.f, {
```

#### 1369. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25282` → after: `L24601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24601) · [Before (L25282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25282)

```diff
-                     Rt = !0, clearTimeout(Lt), ht && ht.tearDownNotification(), pt && (0, jt.S)()
+                     xr = !0, clearTimeout(mr), or && or.tearDownNotification(), Wr && (0, Ar.ab)()
```

#### 1370. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25286` → after: `L24605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24605) · [Before (L25286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25286)

```diff
-             const op = Et((0, nt.j)("store:title")),
+             const DW = yr((0, er.n)("store:title")),
```

#### 1371. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25288` → after: `L24607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24607) · [Before (L25288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25288)

```diff
-               Qp = Ip && (0, Xt.jsx)(Qt.d, {
+               KW = pW && (0, wr.jsx)(Lr.e, {
```

#### 1372. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25299-L25301` → after: `L24618-L24620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24618-L24620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24618-L24620) · [Before (L25299-L25301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25299-L25301)

```diff
-                   ...ut.h,
-                   onPointerEnter: Pt.w,
-                   onPointerDown: Pt.w,
+                   ...cr.i,
+                   onPointerEnter: br.r,
+                   onPointerDown: br.r,
```

#### 1373. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25303` → after: `L24622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24622) · [Before (L25303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25303)

```diff
-                     Up && (0, Ft.f)("homeHeader", tt.target), (0, Pt.s)({
+                     ZW && (0, tr.f)("homeHeader", rr.target), (0, br.n)({
```

#### 1374. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25305` → after: `L24624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24624) · [Before (L25305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25305)

```diff
-                       source: (0, vt.k)(Up, ep, "homeHeader")
+                       source: (0, Ir.m)(ZW, RW, "homeHeader")
```

#### 1375. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25308` → after: `L24627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24627) · [Before (L25308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25308)

```diff
-                   children: [(0, Xt.jsx)(gt.D, {}), (0, Xt.jsx)(Ot.e, {
+                   children: [(0, wr.jsx)(Gr.O, {}), (0, wr.jsx)(Er.e, {
```

#### 1376. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25318` → after: `L24637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24637) · [Before (L25318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25318)

```diff
-                   }), Up && (0, Xt.jsx)(Ft.d, {
+                   }), ZW && (0, wr.jsx)(tr.e, {
```

#### 1377. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25328-L25329` → after: `L24647-L24648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24647-L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24647-L24648) · [Before (L25328-L25329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25328-L25329)

```diff
-                 Kt.b.set({
-                   openEverythingMenuName: it.q.SETTINGS
+                 Ur.d.set({
+                   openEverythingMenuName: zr.o.SETTINGS
```

#### 1378. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25356` → after: `L24675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24675) · [Before (L25356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25356)

```diff
-                       ...ut.h,
+                       ...cr.i,
```

#### 1379. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25358-L25359` → after: `L24677-L24678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24677-L24678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24677-L24678) · [Before (L25358-L25359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25358-L25359)

```diff
-                         Kt.b.set({
-                           openEverythingMenuName: it.q.SETTINGS,
+                         Ur.d.set({
+                           openEverythingMenuName: zr.o.SETTINGS,
```

#### 1380. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25365` → after: `L24684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24684) · [Before (L25365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25365)

```diff
-                       }) : Jt ? (0, Xt.jsx)(Tt.b, {
+                       }) : Pr ? (0, wr.jsx)(Sr.d, {
```

#### 1381. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25367` → after: `L24686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24686) · [Before (L25367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25367)

```diff
-                       }) : (0, Xt.jsx)(st.d, {
+                       }) : (0, wr.jsx)(Or.e, {
```

#### 1382. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25381` → after: `L24700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24700) · [Before (L25381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25381)

```diff
-                       children: [(0, Xt.jsx)(mt.e, {}), ct && !Jt && !St.isLoggedIn() && (0, Xt.jsxs)("div", {
+                       children: [(0, wr.jsx)(nr.c, {}), Yr && !Pr && !ir.isLoggedIn() && (0, wr.jsxs)("div", {
```

#### 1383. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25390` → after: `L24709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24709) · [Before (L25390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25390)

```diff
-                         ...ut.h,
+                         ...cr.i,
```

#### 1384. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25392` → after: `L24711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24711) · [Before (L25392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25392)

```diff
-                         children: (0, Xt.jsx)(Tt.b, {
+                         children: (0, wr.jsx)(Sr.d, {
```

#### 1385. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25404` → after: `L24723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24723) · [Before (L25404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25404)

```diff
-                         ...ut.h,
+                         ...cr.i,
```

#### 1386. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25406` → after: `L24725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24725) · [Before (L25406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25406)

```diff
-                         children: !Jt && (0, Xt.jsx)(bt.c, {
+                         children: !Pr && (0, wr.jsx)(Zr.d, {
```

#### 1387. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25412-L25414` → after: `L24731-L24733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24731-L24733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24731-L24733) · [Before (L25412-L25414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25412-L25414)

```diff
-                       onPointerEnter: Pt.w,
-                       onPointerDown: Pt.w,
-                       children: [(0, Xt.jsx)(Nt.d, {
+                       onPointerEnter: br.r,
+                       onPointerDown: br.r,
+                       children: [(0, wr.jsx)(Jr.c, {
```

#### 1388. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25416` → after: `L24735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24735) · [Before (L25416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25416)

```diff
-                       }), null !== ip && (0, Xt.jsx)(Ht.d, {
+                       }), null !== UW && (0, wr.jsx)(ur.c, {
```

#### 1389. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25418` → after: `L24737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24737) · [Before (L25418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25418)

```diff
-                         labelKeys: (0, wt.s)(Date.now()).socialBarKeys,
+                         labelKeys: (0, qr.w)(Date.now()).socialBarKeys,
```

#### 1390. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25422` → after: `L24741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24741) · [Before (L25422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25422)

```diff
-                     }), Gt.featureFlags.useSocialFeatures && !ct && (0, Xt.jsx)(Qt.d, {
+                     }), Rr.featureFlags.useSocialFeatures && !Yr && (0, wr.jsx)(Lr.e, {
```

#### 1391. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25444` → after: `L24763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24763) · [Before (L25444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25444)

```diff
-                         ...ut.h,
+                         ...cr.i,
```

#### 1392. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25446-L25447` → after: `L24765-L24766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24765-L24766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24765-L24766) · [Before (L25446-L25447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25446-L25447)

```diff
-                           Kt.b.set({
-                             openEverythingMenuName: it.q.SOCIAL
+                           Ur.d.set({
+                             openEverythingMenuName: zr.o.SOCIAL
```

#### 1393. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25452` → after: `L24771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24771) · [Before (L25452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25452)

```diff
-                         }), (0, Xt.jsx)(dt.c, {})]
+                         }), (0, wr.jsx)(kr.d, {})]
```

#### 1394. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25455` → after: `L24774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24774) · [Before (L25455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25455)

```diff
-                   }), (0, Xt.jsx)(ot.c, {
+                   }), (0, wr.jsx)(pr.d, {
```

#### 1395. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25466` → after: `L24785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24785) · [Before (L25466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25466)

```diff
-                       children: (0, Xt.jsx)(ft.b, {
+                       children: (0, wr.jsx)(Nr.e, {
```

#### 1396. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25476` → after: `L24795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24795) · [Before (L25476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25476)

```diff
-         }, , , , , (tt, pt, ht) => {
+         }, , , , (rr, Wr, or) => {
```

#### 1397. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25478-L25482` → after: `L24797-L24801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24797-L24801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24797-L24801) · [Before (L25478-L25482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25478-L25482)

```diff
-             e: () => bt,
-             i: () => Ut,
-             m: () => Rt,
-             q: () => At,
-             t: () => Gt
+             b: () => Zr,
+             d: () => dr,
+             f: () => xr,
+             g: () => Vr,
+             h: () => Rr
```

#### 1398. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25484` → after: `L24803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24803) · [Before (L25484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25484)

```diff
-           var Lt = ht(1188);
+           var mr = or(1090);
```

#### 1399. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25494` → after: `L24813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24813) · [Before (L25494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25494)

```diff
-             Ut = `(orientation: landscape) and (max-height: ${bt}px)`;
+             dr = `(orientation: landscape) and (max-height: ${Zr}px)`;
```

#### 1400. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25497` → after: `L24816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24816) · [Before (L25497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25497)

```diff
-             return (0, Lt.m)(Lt.h)
+             return (0, mr.i)(mr.e)
```

#### 1401. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25499` → after: `L24818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24818) · [Before (L25499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25499)

```diff
-         }, , , , , , (tt, pt, ht) => {
+         }, , , , , , , , (rr, Wr, or) => {
```

#### 1402. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25503-L25506` → after: `L24822-L24825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24822-L24825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24822-L24825) · [Before (L25503-L25506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25503-L25506)

```diff
-           var Lt = ht(64),
-             Rt = ht(77),
-             At = ht(26),
-             bt = ht(1348);
+           var mr = or(68),
+             xr = or(79),
+             Vr = or(25),
+             Zr = or(1270);
```

#### 1403. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25524` → after: `L24843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24843) · [Before (L25524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25524)

```diff
-             return (0, Lt.useEffect)((() => (et || (et = !0, At.m.subscribe("userContextUpdated", (tt => {
+             return (0, mr.useEffect)((() => (gr || (gr = !0, Vr.l.subscribe("userContextUpdated", (rr => {
```

#### 1404. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25529` → after: `L24848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24848) · [Before (L25529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25529)

```diff
-             })), At.m.subscribe("userContextIsUpdating", (() => {
+             })), Vr.l.subscribe("userContextIsUpdating", (() => {
```

#### 1405. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25574-L25575` → after: `L24893-L24894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24893-L24894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24893-L24894) · [Before (L25574-L25575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25574-L25575)

```diff
-           var Lt = ht(1173),
-             Rt = ht(1354),
+           var mr = or(1084),
+             xr = or(1272),
```

#### 1406. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25577-L25583` → after: `L24896-L24902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24896-L24902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24896-L24902) · [Before (L25577-L25583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25577-L25583)

```diff
-             bt = ht(707),
-             Ut = ht(732),
-             Gt = ht(1410),
-             et = ht(2311),
-             kt = ht(702),
-             mt = ht(405),
-             Tt = ht(743);
+             Zr = or(684),
+             dr = or(705),
+             Rr = or(1323),
+             gr = or(2245),
+             Xr = or(682),
+             nr = or(393),
+             Sr = or(715);
```

#### 1407. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25588-L25590` → after: `L24907-L24909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24907-L24909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24907-L24909) · [Before (L25588-L25590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25588-L25590)

```diff
-           var rt = ht(123),
-             ft = ht(741),
-             Kt = ht(417);
+           var Br = or(125),
+             Nr = or(707),
+             Ur = or(400);
```

#### 1408. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25594` → after: `L24913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24913) · [Before (L25594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25594)

```diff
-             const Rt = null === (Lt = rt.d[pt]) || void 0 === Lt ? void 0 : Lt.recentlyPlayedAs;
+             const xr = null === (mr = Br.c[Wr]) || void 0 === mr ? void 0 : mr.recentlyPlayedAs;
```

#### 1409. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25596` → after: `L24915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24915) · [Before (L25596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25596)

```diff
-             At = (0, ft.j)(pt) ? {
+             Vr = (0, Nr.l)(Wr) ? {
```

#### 1410. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25599` → after: `L24918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24918) · [Before (L25599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25599)

```diff
-               schematicId: (0, ft.o)(pt),
+               schematicId: (0, Nr.n)(Wr),
```

#### 1411. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25601` → after: `L24920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24920) · [Before (L25601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25601)

```diff
-             } : "classic" === pt && ht && !(0, Kt.H)(ht) ? {
+             } : "classic" === Wr && or && !(0, Ur.w)(or) ? {
```

#### 1412. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25607` → after: `L24926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24926) · [Before (L25607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25607)

```diff
-               gameNameWithVariation: null !== Rt && void 0 !== Rt ? Rt : pt,
+               gameNameWithVariation: null !== xr && void 0 !== xr ? xr : Wr,
```

#### 1413. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25633` → after: `L24952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24952) · [Before (L25633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25633)

```diff
-             }(tt, At, !!ht && (0, Kt.w)(ht) === Tt.b.STANDARD && !Rt ? ht : void 0)
+             }(rr, Vr, !!or && (0, Ur.m)(or) === Sr.c.STANDARD && !xr ? or : void 0)
```

#### 1414. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25635-L25636` → after: `L24954-L24955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24954-L24955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24954-L24955) · [Before (L25635-L25636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25635-L25636)

```diff
-           var qt = ht(26),
-             ot = ht(1361);
+           var Dr = or(25),
+             pr = or(1276);
```

#### 1415. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25650` → after: `L24969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L24969) · [Before (L25650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25650)

```diff
-               return pt instanceof Error ? pt : Yt(pt)
+               return Wr instanceof Error ? Wr : lr(Wr)
```

#### 1416. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25711-L25712` → after: `L25030-L25031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25030-L25031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25030-L25031) · [Before (L25711-L25712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25711-L25712)

```diff
-                 }).intervalCap && tt.intervalCap >= 1)) throw new TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${tt.intervalCap?.toString()??""}\` (${typeof tt.intervalCap})`);
-               if (void 0 === tt.interval || !(Number.isFinite(tt.interval) && tt.interval >= 0)) throw new TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${tt.interval?.toString()??""}\` (${typeof tt.interval})`);
+                 }).intervalCap && rr.intervalCap >= 1)) throw new TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${rr.intervalCap?.toString()??""}\` (${typeof rr.intervalCap})`);
+               if (void 0 === rr.interval || !(Number.isFinite(rr.interval) && rr.interval >= 0)) throw new TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${rr.interval?.toString()??""}\` (${typeof rr.interval})`);
```

#### 1417. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25734` → after: `L25053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25053) · [Before (L25734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25734)

```diff
-                 this.#Lt = this.#pt ? this.#kt : 0
+                 this.#mr = this.#Wr ? this.#Xr : 0
```

#### 1418. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25755` → after: `L25074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25074) · [Before (L25755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25755)

```diff
-               0 === this.#Lt && 0 === this.#kt && this.#Ut && (clearInterval(this.#Ut), this.#Ut = void 0), this.#Lt = this.#pt ? this.#kt : 0, this.#Yt()
+               0 === this.#mr && 0 === this.#Xr && this.#dr && (clearInterval(this.#dr), this.#dr = void 0), this.#mr = this.#Wr ? this.#Xr : 0, this.#lr()
```

#### 1419. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25764` → after: `L25083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25083) · [Before (L25764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25764)

```diff
-               if (!("number" === typeof tt && tt >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${tt}\` (${typeof tt})`);
+               if (!("number" === typeof rr && rr >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${rr}\` (${typeof rr})`);
```

#### 1420. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25802` → after: `L25121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25121) · [Before (L25802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25802)

```diff
-                         if ("number" !== typeof ht || 1 !== Math.sign(ht)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${ht}\``);
+                         if ("number" !== typeof or || 1 !== Math.sign(or)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${or}\``);
```

#### 1421. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25818` → after: `L25137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25137) · [Before (L25818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25818)

```diff
-                           } else "function" === typeof tt.cancel && tt.cancel(), !1 === Rt ? Ut() : Rt instanceof Error ? Gt(Rt) : (et.message = Rt ?? `Promise timed out after ${ht} milliseconds`, Gt(et))
+                           } else "function" === typeof rr.cancel && rr.cancel(), !1 === xr ? dr() : xr instanceof Error ? Rr(xr) : (gr.message = xr ?? `Promise timed out after ${or} milliseconds`, Rr(gr))
```

#### 1422. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25888` → after: `L25207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25207) · [Before (L25888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25888)

```diff
-           var Ct = ht(1366),
+           var Cr = or(1282),
```

#### 1423. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25890-L25908` → after: `L25209-L25227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25209-L25227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25209-L25227) · [Before (L25890-L25908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25890-L25908)

```diff
-             lt = ht(39),
-             Xt = (ht(1388), ht(1393)),
-             st = ht(1407),
-             dt = ht(1413),
-             Wt = ht(1557),
-             ut = ht(1574),
-             Pt = ht(1605);
-           var gt = ht(2345),
-             Ft = ht(1631),
-             nt = ht(1429),
-             vt = ht(723),
-             Zt = ht(1460),
-             yt = ht(2165),
-             Nt = ht(1418),
-             wt = ht(781),
-             xt = ht(2197),
- ... (3 more removed lines; see GitHub link above)
+             fr = or(37),
+             wr = (or(1303), or(1305)),
+             Or = or(1315),
+             kr = or(1327),
+             hr = or(1531),
+             cr = or(1541),
+             br = or(1574);
+           var Gr = or(2280),
+             tr = or(1604),
+             er = or(1343),
+             Ir = or(699),
+             vr = or(1383),
+             Mr = or(2078),
+             Jr = or(1329),
+             qr = or(773),
+             Hr = or(2119),
+ ... (3 more added lines; see GitHub link above)
```

#### 1424. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25923` → after: `L25242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25242) · [Before (L25923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25923)

```diff
-               return Lt = !0 === ht.deleted ? this.deletedReplacement(tt) : null, null === Lt ? ht : await pt(Lt, (() => {}))
+               return mr = !0 === or.deleted ? this.deletedReplacement(rr) : null, null === mr ? or : await Wr(mr, (() => {}))
```

#### 1425. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25926-L25927` → after: `L25245-L25246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25245-L25246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25245-L25246) · [Before (L25926-L25927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25926-L25927)

```diff
-               if (!(tt instanceof bt.b && 401 === tt.httpCode)) return null;
-               const ht = (0, Vt.i)();
+               if (!(rr instanceof Zr.e && 401 === rr.httpCode)) return null;
+               const or = (0, Tr.g)();
```

#### 1426. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25931` → after: `L25250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25250) · [Before (L25931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25931)

```diff
-               return null !== Rt && (console.error(`guest_token_fallback: the index refused recovered guest ${Lt}'s token, so the page plays as a fresh guest`), (0, ct.e)((0, Vt.k)(Rt))), Rt
+               return null !== xr && (console.error(`guest_token_fallback: the index refused recovered guest ${mr}'s token, so the page plays as a fresh guest`), (0, Yr.e)((0, Tr.j)(xr))), xr
```

#### 1427. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25934` → after: `L25253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25253) · [Before (L25934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25934)

```diff
-               const pt = (0, Vt.i)();
+               const Wr = (0, Tr.g)();
```

#### 1428. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25937` → after: `L25256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25256) · [Before (L25937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25937)

```diff
-               return null !== ht && console.warn(`guest_token_fallback: the page's guest ${(0,Vt.k)(tt)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), ht
+               return null !== or && console.warn(`guest_token_fallback: the page's guest ${(0,Tr.j)(rr)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), or
```

#### 1429. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25940` → after: `L25259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25259) · [Before (L25940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25940)

```diff
-               return this.fellBack.has(tt) ? null : (this.fellBack.add(tt), (0, Vt.y)())
+               return this.fellBack.has(rr) ? null : (this.fellBack.add(rr), (0, Tr.E)())
```

#### 1430. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25943-L25944` → after: `L25262-L25263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25262-L25263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25262-L25263) · [Before (L25943-L25944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25943-L25944)

```diff
-           var Et = ht(2204),
-             St = ht(1544);
+           var yr = or(2128),
+             ir = or(1510);
```

#### 1431. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25946-L25949` → after: `L25265-L25268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25265-L25268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25265-L25268) · [Before (L25946-L25949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25946-L25949)

```diff
-           var tp = ht(1479),
-             pp = ht(2062),
-             hp = ht(2213),
-             Lp = ht(2049);
+           var jr = or(1398),
+             rW = or(1983),
+             WW = or(2132),
+             oW = or(1972);
```

#### 1432. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25953` → after: `L25272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25272) · [Before (L25953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25953)

```diff
-             return tt instanceof bt.b && 435 === tt.httpCode ? tt.responseBody : null
+             return rr instanceof Zr.e && 435 === rr.httpCode ? rr.responseBody : null
```

#### 1433. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25984` → after: `L25303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25303) · [Before (L25984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L25984)

```diff
-             const pt = (0, tp.b)(tt.name, !Ht.featureFlags.canSeeRealPlayerNames),
+             const Wr = (0, jr.d)(rr.name, !ur.featureFlags.canSeeRealPlayerNames),
```

#### 1434. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26018` → after: `L25337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25337) · [Before (L26018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26018)

```diff
-                   typedConfirm: (0, Nt.w)(Zt.f.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
+                   typedConfirm: (0, Jr.s)(vr.h.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
```

#### 1435. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26030` → after: `L25349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25349) · [Before (L26030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26030)

```diff
-                 const ht = await (0, pp.f)(`${nt.clientSideServerUrls.indexUrl}${tt}`, {
+                 const or = await (0, rW.g)(`${er.clientSideServerUrls.indexUrl}${rr}`, {
```

#### 1436. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26033` → after: `L25352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25352) · [Before (L26033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26033)

```diff
-                 if (ht.status >= 500) throw new bt.b(ht.status, `${ht.status} ${tt}`, null, null, null, (0, Lp.d)(ht));
+                 if (or.status >= 500) throw new Zr.e(or.status, `${or.status} ${rr}`, null, null, null, (0, oW.f)(or));
```

#### 1437. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26039` → after: `L25358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25358) · [Before (L26039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26039)

```diff
-               console.error(`Failed to post ${tt}:`, Lt), ht = "accountDeletion:failed"
+               console.error(`Failed to post ${rr}:`, mr), or = "accountDeletion:failed"
```

#### 1438. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26046-L26047` → after: `L25365-L25366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25365-L25366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25365-L25366) · [Before (L26046-L26047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26046-L26047)

```diff
-           var kp = ht(2102),
-             mp = ht(22),
+           var gW = or(2031),
+             XW = or(20),
```

#### 1439. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26049-L26057` → after: `L25368-L25376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25368-L25376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25368-L25376) · [Before (L26049-L26057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26049-L26057)

```diff
-             Op = ht(2117),
-             rp = ht(2132),
-             fp = ht(2215),
-             Kp = ht(2232),
-             ip = ht(2249),
-             qp = ht(1026),
-             op = ht(1434),
-             Ip = ht(1565);
-           const Qp = Op.b.requests["appCheck.getToken"].timeoutMs;
+             SW = or(2037),
+             EW = or(2058),
+             BW = or(2136),
+             NW = or(2164),
+             UW = or(2174),
+             zW = or(2181),
+             DW = or(1354),
+             pW = or(1533);
+           const KW = SW.d.requests["appCheck.getToken"].timeoutMs;
```

#### 1440. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26062` → after: `L25381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25381) · [Before (L26062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26062)

```diff
-               if (tt instanceof bt.b) return String(tt.httpCode);
+               if (rr instanceof Zr.e) return String(rr.httpCode);
```

#### 1441. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26066` → after: `L25385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25385) · [Before (L26066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26066)

```diff
-             (0, fp.reportClientError)("app_check", pt, void 0 === ht ? tt : `${tt}_${ht}`)
+             (0, BW.reportClientError)("app_check", Wr, void 0 === or ? rr : `${rr}_${or}`)
```

#### 1442. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26107` → after: `L25426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25426) · [Before (L26107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26107)

```diff
-             return tt >= 0 && tt < 18e4 ? Dp : null
+             return rr >= 0 && rr < 18e4 ? QW : null
```

#### 1443. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26111` → after: `L25430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25430) · [Before (L26111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26111)

```diff
-             const Lt = () => (null === ht && ((0, St.f)("appCheck_b"), ht = async function() {
+             const mr = () => (null === or && ((0, ir.h)("appCheck_b"), or = async function() {
```

#### 1444. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26115` → after: `L25434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25434) · [Before (L26115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26115)

```diff
-                   token: await Xt.b.getRecaptchaToken()
+                   token: await wr.d.getRecaptchaToken()
```

#### 1445. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26125` → after: `L25444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25444) · [Before (L26125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26125)

```diff
-                 const tt = await (0, Ip.g)("app_check_ask_reuse_v1", {
+                 const rr = await (0, pW.h)("app_check_ask_reuse_v1", {
```

#### 1446. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26136` → after: `L25455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25455) · [Before (L26136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26136)

```diff
-               if (null === pt.ask) pt.ask = null !== (Ut = Rt ? jp() : null) && void 0 !== Ut ? Ut : function() {
+               if (null === Wr.ask) Wr.ask = null !== (dr = xr ? CW() : null) && void 0 !== dr ? dr : function() {
```

#### 1447. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26143` → after: `L25462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25462) · [Before (L26143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26143)

```diff
-             const et = bt.posted ? null : await Promise.race([bt.token, (0, vt.R)(2500).then((() => "tooSlow"))]),
+             const gr = Zr.posted ? null : await Promise.race([Zr.token, (0, Ir.L)(2500).then((() => "tooSlow"))]),
```

#### 1448. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26158` → after: `L25477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25477) · [Before (L26158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26158)

```diff
-                   } = await mL(`${nt.clientSideServerUrls.indexUrl}/index/app-traffic-code`, {
+                   } = await nm(`${er.clientSideServerUrls.indexUrl}/index/app-traffic-code`, {
```

#### 1449. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26168` → after: `L25487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25487) · [Before (L26168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26168)

```diff
-               if (null !== ht) return (0, Kp.o)("appCheck"), ht;
+               if (null !== or) return (0, NW.s)("appCheck"), or;
```

#### 1450. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26171` → after: `L25490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25490) · [Before (L26171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26171)

```diff
-             const Ot = "b" === (null === kt || void 0 === kt ? void 0 : kt.method) ? kt : await Lt();
+             const Er = "b" === (null === Xr || void 0 === Xr ? void 0 : Xr.method) ? Xr : await mr();
```

#### 1451. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26176` → after: `L25495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25495) · [Before (L26176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26176)

```diff
-             return (0, Kp.o)(`appCheck_b_${(At?pt.refused:Gt)?"refused":null!==Tt&&void 0!==Tt?Tt:"late"}`), rt
+             return (0, NW.s)(`appCheck_b_${(Vr?Wr.refused:Rr)?"refused":null!==Sr&&void 0!==Sr?Sr:"late"}`), Br
```

#### 1452. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26181` → after: `L25500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25500) · [Before (L26181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26181)

```diff
-             } = await mL(`${nt.clientSideServerUrls.indexUrl}/index/traffic-code`, {
+             } = await nm(`${er.clientSideServerUrls.indexUrl}/index/traffic-code`, {
```

#### 1453. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26186` → after: `L25505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25505) · [Before (L26186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26186)

```diff
-               [bt.N]: qp.p.client
+               [Zr.$]: zW.o.client
```

#### 1454. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26190-L26198` → after: `L25509-L25517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25509-L25517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25509-L25517) · [Before (L26190-L26198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26190-L26198)

```diff
-           var sp = ht(2256),
-             dp = ht(432),
-             Wp = ht(2263),
-             Pp = ht(1532),
-             gp = ht(856),
-             Fp = ht(1801),
-             np = ht(1815),
-             vp = ht(1809),
-             Zp = ht(1594);
+           var wW = or(2196),
+             OW = or(423),
+             kW = or(2202),
+             hW = or(1452),
+             cW = or(852),
+             bW = or(1778),
+             GW = or(1787),
+             tW = or(1780),
+             eW = or(1559);
```

#### 1455. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26200` → after: `L25519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25519) · [Before (L26200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26200)

```diff
-             Np = Zp.c;
+             vW = eW.e;
```

#### 1456. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26206` → after: `L25525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25525) · [Before (L26206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26206)

```diff
-               durationMs: (0, vp.e)(pt, gp.U),
+               durationMs: (0, tW.b)(Wr, cW.T),
```

#### 1457. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26208` → after: `L25527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25527) · [Before (L26208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26208)

```diff
-               ...(0, Fp.c)()
+               ...(0, bW.b)()
```

#### 1458. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26210` → after: `L25529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25529) · [Before (L26210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26210)

```diff
-           }(0, St.y)((tt => {
+           }(0, ir.z)((rr => {
```

#### 1459. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26218` → after: `L25537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25537) · [Before (L26218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26218)

```diff
-             if (!Zp.c || yp >= 3) return;
+             if (!eW.e || IW >= 3) return;
```

#### 1460. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26221` → after: `L25540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25540) · [Before (L26221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26221)

```diff
-             wp(`${gp.xb}:${pt}:${ht}:${bt}`, Rt), null !== At && (wp(`widget_blocked:${bt}`, At.blockedMs), wp(`widget_longest:${bt}`, At.longestMs), null !== At.crossOriginTaskMs && wp(`widget_xorigin:${bt}`, At.crossOriginTaskMs))
+             MW(`${cW.ub}:${Wr}:${or}:${Zr}`, xr), null !== Vr && (MW(`widget_blocked:${Zr}`, Vr.blockedMs), MW(`widget_longest:${Zr}`, Vr.longestMs), null !== Vr.crossOriginTaskMs && MW(`widget_xorigin:${Zr}`, Vr.crossOriginTaskMs))
```

#### 1461. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26223-L26228` → after: `L25542-L25547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25542-L25547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25542-L25547) · [Before (L26223-L26228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26223-L26228)

```diff
-           var xp = ht(2266),
-             Hp = ht(2273),
-             Vp = ht(2276),
-             cp = ht(2280),
-             zp = ht(1432),
-             ap = ht(2285);
+           var JW = or(2206),
+             qW = or(2211),
+             HW = or(2217),
+             uW = or(2220),
+             TW = or(1345),
+             YW = or(2225);
```

#### 1462. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26235` → after: `L25554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25554) · [Before (L26235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26235)

```diff
-               durationMs: (0, vp.e)(pt, gp.U),
+               durationMs: (0, tW.b)(Wr, cW.T),
```

#### 1463. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26237` → after: `L25556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25556) · [Before (L26237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26237)

```diff
-               ...(0, Fp.c)()
+               ...(0, bW.b)()
```

#### 1464. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26273` → after: `L25592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25592) · [Before (L26273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26273)

```diff
-                     Sp("discord_authorise", tt instanceof cp.b && null !== (pt = tt.code) && void 0 !== pt ? pt : 0, (0, cp.k)(tt) ? "authorise_cancelled" : "authorise_error"), (0, fp.reportClientError)("login_failed", tt, "discord_authorise")
+                     yW("discord_authorise", rr instanceof uW.d && null !== (Wr = rr.code) && void 0 !== Wr ? Wr : 0, (0, uW.n)(rr) ? "authorise_cancelled" : "authorise_error"), (0, BW.reportClientError)("login_failed", rr, "discord_authorise")
```

#### 1465. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26275-L26276` → after: `L25594-L25595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25594-L25595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25594-L25595) · [Before (L26275-L26276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26275-L26276)

```diff
-                   const ht = (0, cp.k)(tt);
-                   throw new(jt().AbortError)(new zh(Gt.d.DISCORD, tt instanceof Error ? tt.message : String(tt), {
+                   const or = (0, uW.n)(rr);
+                   throw new(Ar().AbortError)(new so(Rr.c.DISCORD, rr instanceof Error ? rr.message : String(rr), {
```

#### 1466. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26285` → after: `L25604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25604) · [Before (L26285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26285)

```diff
-               return await mL(`${nt.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
+               return await nm(`${er.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
```

#### 1467. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26287` → after: `L25606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25606) · [Before (L26287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26287)

```diff
-                 bloxdClientEnvironment: zp.d.clientEnvironment,
+                 bloxdClientEnvironment: TW.c.clientEnvironment,
```

#### 1468. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26291` → after: `L25610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25610) · [Before (L26291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26291)

```diff
-               }, At.getMetricsCookies()).catch(Vp.f)
+               }, Vr.getMetricsCookies()).catch(HW.c)
```

#### 1469. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26296` → after: `L25615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25615) · [Before (L26296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26296)

```diff
-               throw new zh(Gt.d.DISCORD, (0, Vp.d)(tt) ? Gt.e : tt.message, {
+               throw new so(Rr.c.DISCORD, (0, HW.b)(rr) ? Rr.g : rr.message, {
```

#### 1470. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26305` → after: `L25624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25624) · [Before (L26305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26305)

```diff
-                 confirmText: (0, tp.g)(At),
+                 confirmText: (0, jr.r)(Vr),
```

#### 1471. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26321` → after: `L25640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25640) · [Before (L26321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26321)

```diff
-               if (!(0, cp.i)(pt) || !ht.isAuthenticatedWith(tt)) throw function(tt) {
+               if (!(0, uW.k)(Wr) || !or.isAuthenticatedWith(rr)) throw function(rr) {
```

#### 1472. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26323` → after: `L25642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25642) · [Before (L26323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26323)

```diff
-               }(pt), new zh(Gt.d.DISCORD, "auth:discordLoginFailedRetry", {
+               }(Wr), new so(Rr.c.DISCORD, "auth:discordLoginFailedRetry", {
```

#### 1473. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26328-L26335` → after: `L25647-L25654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25647-L25654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25647-L25654) · [Before (L26328-L26335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26328-L26335)

```diff
-             null !== Lt && Zt.f.get().setCurrentLanguage(Lt)
-           }
-           var hh = ht(2288),
-             Lh = ht(2293),
-             Rh = ht(2302),
-             Ah = ht(2313),
-             bh = ht(2330),
-             Uh = ht(2321);
+             null !== mr && vr.h.get().setCurrentLanguage(mr)
+           }
+           var ro = or(2227),
+             Wo = or(2233),
+             oo = or(2242),
+             mo = or(2251),
+             xo = or(2266),
+             Vo = or(2258);
```

#### 1474. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26343` → after: `L25662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25662) · [Before (L26343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26343)

```diff
-               if (await this.appVersionPolicySettled, (0, Rh.d)()) return void await this.logIn(tt);
+               if (await this.appVersionPolicySettled, (0, oo.h)()) return void await this.logIn(rr);
```

#### 1475. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26348` → after: `L25667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25667) · [Before (L26348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26348)

```diff
-               this.held = pt, (0, Rh.f)((() => {
+               this.held = Wr, (0, oo.j)((() => {
```

#### 1476. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26361` → after: `L25680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25680) · [Before (L26361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26361)

```diff
-               } else console.log(`Dropping a late Game Center sign-in: ${pt}`)
+               } else console.log(`Dropping a late Game Center sign-in: ${Wr}`)
```

#### 1477. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26364` → after: `L25683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25683) · [Before (L26364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26364)

```diff
-               return (0, hh.s)(this.bridge, Gt.d.GAME_CENTER) ? null !== mp.b.get("appUpdateStoreUrl") ? "the app must update first" : (0, bh.l)(tt) ? "the player kept playing as a guest" : null !== mp.b.get("gameAccountSwitchPrompt") ? "the player is already asked to switch acco … [truncated]
+               return (0, ro.v)(this.bridge, Rr.c.GAME_CENTER) ? null !== XW.d.get("appUpdateStoreUrl") ? "the app must update first" : (0, xo.j)(rr) ? "the player kept playing as a guest" : null !== XW.d.get("gameAccountSwitchPrompt") ? "the player is already asked to switch acco … [truncated]
```

#### 1478. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26373` → after: `L25692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25692) · [Before (L26373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26373)

```diff
-             return tt.currentType() === Gt.d.ANONYMOUS && (0, Rh.d)()
+             return rr.currentType() === Rr.c.ANONYMOUS && (0, oo.h)()
```

#### 1479. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26377` → after: `L25696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25696) · [Before (L26377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26377)

```diff
-               this.runLoginJob = tt, this.bridge = pt, this.appVersionPolicySettled = ht, this.refresh = void 0, this.silentLink = void 0, this.refresh = new Rh.b(pt, {
+               this.runLoginJob = rr, this.bridge = Wr, this.appVersionPolicySettled = or, this.refresh = void 0, this.silentLink = void 0, this.refresh = new oo.d(Wr, {
```

#### 1480. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26389` → after: `L25708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25708) · [Before (L26389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26389)

```diff
-               }), this.silentLink = new Ah.e(pt, {
+               }), this.silentLink = new mo.d(Wr, {
```

#### 1481. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26392` → after: `L25711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25711) · [Before (L26392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26392)

```diff
-               }), new Gh(pt, ht, (tt => this.logInLate(Gt.d.GAME_CENTER, tt)))
+               }), new Zo(Wr, or, (rr => this.logInLate(Rr.c.GAME_CENTER, rr)))
```

#### 1482. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26398-L26399` → after: `L25717-L25718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25717-L25718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25717-L25718) · [Before (L26398-L26399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26398-L26399)

```diff
-                 const ht = (0, hh.h)(this.bridge);
-                 if (null === ht || (0, hh.m)()) return !1;
+                 const or = (0, ro.i)(this.bridge);
+                 if (null === or || (0, ro.o)()) return !1;
```

#### 1483. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26403` → after: `L25722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25722) · [Before (L26403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26403)

```diff
-                 const Lt = this.signInSilently(ht, (() => !pt || (0, Rh.d)())).then((tt => {
+                 const mr = this.signInSilently(or, (() => !Wr || (0, oo.h)())).then((rr => {
```

#### 1484. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26407` → after: `L25726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25726) · [Before (L26407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26407)

```diff
-                     return null !== pt && (0, bh.l)(pt.accountId) ? (console.log(`Not logging in with ${ht}: the player kept playing as a guest`), null) : pt
+                     return null !== Wr && (0, xo.j)(Wr.accountId) ? (console.log(`Not logging in with ${or}: the player kept playing as a guest`), null) : Wr
```

#### 1485. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26414` → after: `L25733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25733) · [Before (L26414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26414)

```diff
-                 return "timedOut" === Rt ? (console.warn(`No ${ht} sign-in within 6000ms, so starting as a guest`), Lt.then((tt => null !== tt && this.logInLate(ht, tt))), !1) : null !== Rt && await this.logInSilently(ht, Rt, {
+                 return "timedOut" === xr ? (console.warn(`No ${or} sign-in within 6000ms, so starting as a guest`), mr.then((rr => null !== rr && this.logInLate(or, rr))), !1) : null !== xr && await this.logInSilently(or, xr, {
```

#### 1486. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26424-L26425` → after: `L25743-L25744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25743-L25744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25743-L25744) · [Before (L26424-L26425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26424-L26425)

```diff
-               const ht = hh.d[tt];
-               if (await this.appVersionPolicySettled, !(0, hh.s)(this.bridge, tt)) throw new Hp.g("unavailable");
+               const or = ro.e[rr];
+               if (await this.appVersionPolicySettled, !(0, ro.v)(this.bridge, rr)) throw new qW.g("unavailable");
```

#### 1487. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26427` → after: `L25746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25746) · [Before (L26427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26427)

```diff
-                 const Rt = await this.bridge.request(`${ht}.signIn`, {});
+                 const xr = await this.bridge.request(`${or}.signIn`, {});
```

#### 1488. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26429` → after: `L25748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25748) · [Before (L26429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26429)

```diff
-                 const At = (0, Lh.f)(this.bridge, Rt);
+                 const Vr = (0, Wo.h)(this.bridge, xr);
```

#### 1489. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26433` → after: `L25752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25752) · [Before (L26433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26433)

```diff
-                   throw "linkedElsewhere" === (0, ap.v)(Ut) && (0, bh.n)(At.accountId, !1), Ut
+                   throw "linkedElsewhere" === (0, YW.v)(dr) && (0, xo.k)(Vr.accountId, !1), dr
```

#### 1490. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26438` → after: `L25757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25757) · [Before (L26438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26438)

```diff
-                 return (0, bh.n)(At.accountId, !0), bt
+                 return (0, xo.k)(Vr.accountId, !0), Zr
```

#### 1491. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26444-L26445` → after: `L25763-L25764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25763-L25764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25763-L25764) · [Before (L26444-L26445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26444-L26445)

```diff
-               (0, hh.h)(this.bridge) === tt && ((0, hh.q)(), this.bridge.request(`${hh.d[tt]}.signOut`, {}).catch((pt => {
-                 console.warn(`Failed to sign the app's ${tt} sign-in out:`, pt)
+               (0, ro.i)(this.bridge) === rr && ((0, ro.r)(), this.bridge.request(`${ro.e[rr]}.signOut`, {}).catch((Wr => {
+                 console.warn(`Failed to sign the app's ${rr} sign-in out:`, Wr)
```

#### 1492. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26449` → after: `L25768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25768) · [Before (L26449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26449)

```diff
-               const ht = hh.d[tt];
+               const or = ro.e[rr];
```

#### 1493. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26451-L26455` → after: `L25770-L25774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25770-L25774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25770-L25774) · [Before (L26451-L26455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26451-L26455)

```diff
-                 if (await this.appVersionPolicySettled, !(0, hh.s)(this.bridge, tt)) return console.log(`Not signing in with ${tt}: the app version policy switches ${ht} off`), eh;
-                 if (null !== mp.b.get("appUpdateStoreUrl")) return console.log(`Not signing in with ${tt}: the app must update first`), eh;
-                 if (!pt()) return console.log(`Not signing in with ${tt}: the player left the homepage or signed out while the app version policy loaded`), eh;
-                 const Lt = await this.bridge.request(`${ht}.signInSilently`, {});
-                 return (0, Uh.i)(ht, Lt), "reason" in Lt ? (console.log(`No silent ${tt} sign-in: ${Lt.reason}`), "dismissed" === Lt.reason && (0, hh.q)(), {
+                 if (await this.appVersionPolicySettled, !(0, ro.v)(this.bridge, rr)) return console.log(`Not signing in with ${rr}: the app version policy switches ${or} off`), Ro;
+                 if (null !== XW.d.get("appUpdateStoreUrl")) return console.log(`Not signing in with ${rr}: the app must update first`), Ro;
+                 if (!Wr()) return console.log(`Not signing in with ${rr}: the player left the homepage or signed out while the app version policy loaded`), Ro;
+                 const mr = await this.bridge.request(`${or}.signInSilently`, {});
+                 return (0, Vo.i)(or, mr), "reason" in mr ? (console.log(`No silent ${rr} sign-in: ${mr.reason}`), "dismissed" === mr.reason && (0, ro.r)(), {
```

#### 1494. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26457` → after: `L25776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25776) · [Before (L26457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26457)

```diff
-                   asked: (0, Uh.f)(Lt)
+                   asked: (0, Vo.e)(mr)
```

#### 1495. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26459` → after: `L25778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25778) · [Before (L26459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26459)

```diff
-                   credential: (0, Lh.f)(this.bridge, Lt),
+                   credential: (0, Wo.h)(this.bridge, mr),
```

#### 1496. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26463` → after: `L25782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25782) · [Before (L26463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26463)

```diff
-                 return console.warn(`The app's silent ${tt} sign-in failed:`, Lt), eh
+                 return console.warn(`The app's silent ${rr} sign-in failed:`, mr), Ro
```

#### 1497. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26487` → after: `L25806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25806) · [Before (L26487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26487)

```diff
-                 if (void 0 !== Rt && Gt.whamm !== Rt) throw new Hp.d(`The ${Gt.type} login now goes to another account`);
+                 if (void 0 !== xr && Rr.whamm !== xr) throw new qW.c(`The ${Rr.type} login now goes to another account`);
```

#### 1498. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26493` → after: `L25812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25812) · [Before (L26493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26493)

```diff
-                 return (0, bh.i)(tt.accountId) ? {
+                 return (0, xo.h)(rr.accountId) ? {
```

#### 1499. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26500-L26501` → after: `L25819-L25820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25819-L25820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25819-L25820) · [Before (L26500-L26501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26500-L26501)

```diff
-                 const ht = (0, Hp.u)(Rt);
-                 return "switchNeedsConfirm" === (null === ht || void 0 === ht ? void 0 : ht.errorCode) ? this.offerSwitch(tt, pt, ht.name) : null !== ht ? console.log(`The index server refused the silent ${tt} login: ${ht.errorCode}`) : console.warn(`Failed to log in with ${tt} a … [truncated]
+                 const or = (0, qW.r)(xr);
+                 return "switchNeedsConfirm" === (null === or || void 0 === or ? void 0 : or.errorCode) ? this.offerSwitch(rr, Wr, or.name) : null !== or ? console.log(`The index server refused the silent ${rr} login: ${or.errorCode}`) : console.warn(`Failed to log in with ${rr} a … [truncated]
```

#### 1500. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26508-L26509` → after: `L25827-L25828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25827-L25828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25827-L25828) · [Before (L26508-L26509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26508-L26509)

```diff
-                   const ht = !(0, hh.m)() && kh(pt);
-                   return ht || console.log(`Dropping a late ${tt} sign-in`), ht
+                   const or = !(0, ro.o)() && go(Wr);
+                   return or || console.log(`Dropping a late ${rr} sign-in`), or
```

#### 1501. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26514` → after: `L25833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25833) · [Before (L26514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26514)

```diff
-               mp.b.set({
+               XW.d.set({
```

#### 1502. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26519` → after: `L25838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25838) · [Before (L26519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26519)

```diff
-                     mp.b.set({
+                     XW.d.set({
```

#### 1503. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26521` → after: `L25840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25840) · [Before (L26521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26521)

```diff
-                     }), (0, bh.n)(pt.accountId, !0);
+                     }), (0, xo.k)(Wr.accountId, !0);
```

#### 1504. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26527` → after: `L25846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25846) · [Before (L26527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26527)

```diff
-                     }) || console.log(`Didn't switch to the ${tt} account: the player is no longer a guest on the homepage`)
+                     }) || console.log(`Didn't switch to the ${rr} account: the player is no longer a guest on the homepage`)
```

#### 1505. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26530` → after: `L25849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25849) · [Before (L26530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26530)

```diff
-                     mp.b.set({
+                     XW.d.set({
```

#### 1506. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26532` → after: `L25851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25851) · [Before (L26532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26532)

```diff
-                     }), (0, bh.n)(pt.accountId, !1)
+                     }), (0, xo.k)(Wr.accountId, !1)
```

#### 1507. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26538-L26541` → after: `L25857-L25860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25857-L25860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25857-L25860) · [Before (L26538-L26541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26538-L26541)

```diff
-           var Th = ht(2338),
-             Oh = ht(2298),
-             rh = ht(1797);
-           const fh = `${Gt.d.CRAZY_GAMES}:login:cg_page`;
+           var no = or(2275),
+             So = or(2237),
+             Eo = or(1776);
+           const Bo = `${Rr.c.CRAZY_GAMES}:login:cg_page`;
```

#### 1508. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26561-L26562` → after: `L25880-L25881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25880-L25881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25880-L25881) · [Before (L26561-L26562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26561-L26562)

```diff
-               isOnHomepage: Rh.d,
-               whenOnHomepage: Rh.f,
+               isOnHomepage: oo.h,
+               whenOnHomepage: oo.j,
```

#### 1509. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26576` → after: `L25895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25895) · [Before (L26576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26576)

```diff
-             return Xt.b.getRecaptchaToken().catch((tt => (console.error("Failed to get token via method B:", tt), null)))
+             return wr.d.getRecaptchaToken().catch((rr => (console.error("Failed to get token via method B:", rr), null)))
```

#### 1510. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26580` → after: `L25899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25899) · [Before (L26580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26580)

```diff
-             if ((0, St.f)("pending"), await kp.appBridge.ready, Fh && tt.usesAppCheck() && await (qh ??= new Promise((tt => {
+             if ((0, ir.h)("pending"), await gW.appBridge.ready, to && rr.usesAppCheck() && await (zo ??= new Promise((rr => {
```

#### 1511. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26582` → after: `L25901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25901) · [Before (L26582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26582)

```diff
-                 xp.d.then((() => {
+                 JW.c.then((() => {
```

#### 1512. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26585-L26586` → after: `L25904-L25905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25904-L25905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25904-L25905) · [Before (L26585-L26586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26585-L26586)

```diff
-               })), qh), tt.usesAppCheck()) return (0, St.f)("appCheck"), lp(Lt, ht);
-             Xt.b.preload();
+               })), zo), rr.usesAppCheck()) return (0, ir.h)("appCheck"), AW(mr, or);
+             wr.d.preload();
```

#### 1513. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26594` → after: `L25913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25913) · [Before (L26594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26594)

```diff
-               At = (0, st.j)();
+               Vr = (0, Or.k)();
```

#### 1514. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26597` → after: `L25916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25916) · [Before (L26597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26597)

```diff
-               (0, St.f)("a");
+               (0, ir.h)("a");
```

#### 1515. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26609-L26615` → after: `L25928-L25934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25928-L25934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25928-L25934) · [Before (L26609-L26615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26609-L26615)

```diff
-                 Lt = (0, st.x)(),
-                 At = () => dt.h.whenTurnstileLoaded().then((() => Lt ? dt.h.getTurnstileToken(tt.whamm, pt, void 0, Wt.d) : dt.h.getTurnstileToken(tt.whamm, pt)));
-               Rt.x.a = await (null !== ht && void 0 !== ht ? ht : At()).catch((ht => {
-                 if (!(0, Wt.j)(ht)) throw ht;
-                 if ((0, st.n)(), Lt) throw ht;
-                 return console.error("Turnstile errored, checking with a new widget:", ht), Ut = !0, dt.h.getTurnstileToken(tt.whamm, pt, void 0, Wt.d)
-               })).catch((tt => (console.error("Failed to get token via method A:", tt), (0, dt.c)(tt) || (0, st.r)(), null)))
+                 mr = (0, Or.q)(),
+                 Vr = () => kr.m.whenTurnstileLoaded().then((() => mr ? kr.m.getTurnstileToken(rr.whamm, Wr, void 0, hr.e) : kr.m.getTurnstileToken(rr.whamm, Wr)));
+               xr.x.a = await (null !== or && void 0 !== or ? or : Vr()).catch((or => {
+                 if (!(0, hr.l)(or)) throw or;
+                 if ((0, Or.m)(), mr) throw or;
+                 return console.error("Turnstile errored, checking with a new widget:", or), dr = !0, kr.m.getTurnstileToken(rr.whamm, Wr, void 0, hr.e)
+               })).catch((rr => (console.error("Failed to get token via method A:", rr), (0, kr.g)(rr) || (0, Or.o)(), null)))
```

#### 1516. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26618` → after: `L25937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25937) · [Before (L26618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26618)

```diff
-             null !== Rt.x.a ? Rt.x.w = null !== (Gt = null === (et = (0, ut.e)()) || void 0 === et ? void 0 : et.id) && void 0 !== Gt ? Gt : null : ((0, St.f)(At ? "a_b" : "b"), Rt.x.b = await oh());
+             null !== xr.x.a ? xr.x.w = null !== (Rr = null === (gr = (0, cr.d)()) || void 0 === gr ? void 0 : gr.id) && void 0 !== Rr ? Rr : null : ((0, ir.h)(Vr ? "a_b" : "b"), xr.x.b = await Do());
```

#### 1517. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26620-L26621` → after: `L25939-L25940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25939-L25940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25939-L25940) · [Before (L26620-L26621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26620-L26621)

```diff
-               mt = null !== Rt.x.a ? Ut ? "a_retry_a" : "a" : At ? kt : "b";
-             for (const bt in Rt.x)(0, vt.I)(Rt.x[bt]) && delete Rt.x[bt];
+               nr = null !== xr.x.a ? dr ? "a_retry_a" : "a" : Vr ? Xr : "b";
+             for (const Zr in xr.x)(0, Ir.E)(xr.x[Zr]) && delete xr.x[Zr];
```

#### 1518. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26627-L26628` → after: `L25946-L25947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25946-L25947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25946-L25947) · [Before (L26627-L26628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26627-L26628)

```diff
-               if ((0, vt.I)(Rt.x.w) || !(Ot instanceof bt.b) || 400 !== Ot.httpCode) throw Ot;
-               console.error("The index refused a code for the page's extra Turnstile widget's token:", Ot), (0, St.f)("a_b");
+               if ((0, Ir.E)(xr.x.w) || !(Er instanceof Zr.e) || 400 !== Er.httpCode) throw Er;
+               console.error("The index refused a code for the page's extra Turnstile widget's token:", Er), (0, ir.h)("a_b");
```

#### 1519. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26633` → after: `L25952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25952) · [Before (L26633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26633)

```diff
-               }, Lt), (0, Kp.o)(kt), Tt
+               }, mr), (0, NW.s)(Xr), Sr
```

#### 1520. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26635` → after: `L25954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25954) · [Before (L26635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26635)

```diff
-             return (0, Kp.o)(mt), Tt
+             return (0, NW.s)(nr), Sr
```

#### 1521. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26662` → after: `L25981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25981) · [Before (L26662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26662)

```diff
-               return this.prom.then((tt => (this.isStored && (0, Kp.o)("cached"), tt.trafficCode)))
+               return this.prom.then((rr => (this.isStored && (0, NW.s)("cached"), rr.trafficCode)))
```

#### 1522. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26672` → after: `L25991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L25991) · [Before (L26672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26672)

```diff
-               return !!(0, st.i)(pt, Date.now()) && (tt(), this.hasDoneOneTimeCleanup = !0, !0)
+               return !!(0, Or.j)(Wr, Date.now()) && (rr(), this.hasDoneOneTimeCleanup = !0, !0)
```

#### 1523. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26681` → after: `L26000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26000) · [Before (L26681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26681)

```diff
-                 const ht = JSON.parse(null !== (pt = lt.g.getItem(this.storageKey)) && void 0 !== pt ? pt : "{}");
+                 const or = JSON.parse(null !== (Wr = fr.g.getItem(this.storageKey)) && void 0 !== Wr ? Wr : "{}");
```

#### 1524. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26692` → after: `L26011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26011) · [Before (L26692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26692)

```diff
-               this.hadFreshCodeAtBoot = !(0, st.g)(tt, Date.now()), this.hadAccountCodeAtBoot = (0, st.c)(tt), Tp.d || (0, st.j)() && this.hadFreshCodeAtBoot || Xt.b.preload()
+               this.hadFreshCodeAtBoot = !(0, Or.g)(rr, Date.now()), this.hadAccountCodeAtBoot = (0, Or.d)(rr), nW.e || (0, Or.k)() && this.hadFreshCodeAtBoot || wr.d.preload()
```

#### 1525. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26697` → after: `L26016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26016) · [Before (L26697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26697)

```diff
-               let Rt = null !== (ht = this.cache[Lt]) && void 0 !== ht ? ht : null;
+               let xr = null !== (or = this.cache[mr]) && void 0 !== or ? or : null;
```

#### 1526. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26711` → after: `L26030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26030) · [Before (L26711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26711)

```diff
-               return null === tt.whamm ? null : (0, st.u)(tt.whamm, tt.type)
+               return null === rr.whamm ? null : (0, Or.p)(rr.whamm, rr.type)
```

#### 1527. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26721` → after: `L26040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26040) · [Before (L26721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26721)

```diff
-               null !== (null !== (pt = this.cache[ht]) && void 0 !== pt ? pt : null) && (delete this.cache[ht], await this.onCacheUpdated())
+               null !== (null !== (Wr = this.cache[or]) && void 0 !== Wr ? Wr : null) && (delete this.cache[or], await this.onCacheUpdated())
```

#### 1528. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26731` → after: `L26050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26050) · [Before (L26731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26731)

```diff
-               Lt = [pt[0], pt[1], pt[2], tt ? ht : null, ht];
+               mr = [Wr[0], Wr[1], Wr[2], rr ? or : null, or];
```

#### 1529. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26736` → after: `L26055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26055) · [Before (L26736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26736)

```diff
-           }), 6e4), qt.m.subscribe("leaveGame", (() => {
+           }), 6e4), Dr.l.subscribe("leaveGame", (() => {
```

#### 1530. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26745` → after: `L26064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26064) · [Before (L26745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26745)

```diff
-                 }, this._newPlayerDeal = ot, this._gifting = Qt, this.whamm = null !== Ut && void 0 !== Ut ? Ut : function(tt) {
+                 }, this._newPlayerDeal = pr, this._gifting = Lr, this.whamm = null !== dr && void 0 !== dr ? dr : function(rr) {
```

#### 1531. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26747` → after: `L26066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26066) · [Before (L26747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26747)

```diff
-                   return tt["3PSIDMC"] ? null === (pt = (0, Lt.d)(tt["3PSIDMC"])) || void 0 === pt ? void 0 : pt.x : null
+                   return rr["3PSIDMC"] ? null === (Wr = (0, mr.b)(rr["3PSIDMC"])) || void 0 === Wr ? void 0 : Wr.x : null
```

#### 1532. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26752` → after: `L26071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26071) · [Before (L26752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26752)

```diff
-                 kp.appBridge.ready.then(tt).then((() => xp.d)).then(tt)
+                 gW.appBridge.ready.then(rr).then((() => JW.c)).then(rr)
```

#### 1533. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26786` → after: `L26105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26105) · [Before (L26786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26786)

```diff
-               Date.now() - (null !== Lt && void 0 !== Lt ? Lt : Rt) >= 3e5 || At()(bt, this.recentlyPlayedGames) ? lt.g.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = bt
+               Date.now() - (null !== mr && void 0 !== mr ? mr : xr) >= 3e5 || Vr()(Zr, this.recentlyPlayedGames) ? fr.g.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = Zr
```

#### 1534. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26790` → after: `L26109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26109) · [Before (L26790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26790)

```diff
-                 tt === this && qt.m.bm("userContextUpdated", tt)
+                 rr === this && Dr.l.Un("userContextUpdated", rr)
```

#### 1535. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26801` → after: `L26120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26120) · [Before (L26801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26801)

```diff
-               return Tp.d && this.appTrafficCodeOn && kp.appBridge.supports("appCheck")
+               return nW.e && this.appTrafficCodeOn && gW.appBridge.supports("appCheck")
```

#### 1536. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26823` → after: `L26142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26142) · [Before (L26823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26823)

```diff
-               return this.availableUserContextTypes.some((pt => pt !== Gt.d.ANONYMOUS && pt !== tt))
+               return this.availableUserContextTypes.some((Wr => Wr !== Rr.c.ANONYMOUS && Wr !== rr))
```

#### 1537. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26826` → after: `L26145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26145) · [Before (L26826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26826)

```diff
-               return null === this.type || this.type === Gt.d.ANONYMOUS ? null : this.whamm
+               return null === this.type || this.type === Rr.c.ANONYMOUS ? null : this.whamm
```

#### 1538. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26875` → after: `L26194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26194) · [Before (L26875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26875)

```diff
-               return (0, Kt.x)(this.ranks, this.getPlayerName(), kt.e)
+               return (0, Ur.o)(this.ranks, this.getPlayerName(), Xr.e)
```

#### 1539. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26883` → after: `L26202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26202) · [Before (L26883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26883)

```diff
-               return dt.h.showWidgetPopupWhile(tt), (0, Kp.m)(tt),
+               return kr.m.showWidgetPopupWhile(rr), (0, NW.o)(rr),
```

#### 1540. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26889` → after: `L26208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26208) · [Before (L26889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26889)

```diff
-                     wp(`${gp.qb}:${(0,St.E)()}`, performance.now() - pt)
+                     MW(`${cW.ob}:${(0,ir.D)()}`, performance.now() - Wr)
```

#### 1541. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26896` → after: `L26215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26215) · [Before (L26896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26896)

```diff
-                 (0, hp.j)(tt) && Yh.getTrafficCode(this, "refetch").catch((() => {}))
+                 (0, WW.e)(rr) && Lo.getTrafficCode(this, "refetch").catch((() => {}))
```

#### 1542. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26917` → after: `L26236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26236) · [Before (L26917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26917)

```diff
-           }, null, [], !1, null, [], null, null, [], 0, mt.g, !1, !1, null, !1);
+           }, null, [], !1, null, [], null, null, [], 0, nr.d, !1, !1, null, !1);
```

#### 1543. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26930` → after: `L26249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26249) · [Before (L26930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26930)

```diff
-               console.error("Failed to sign out of Firebase:", tt), (0, Pp.Nf)(new Error("Failed to sign out of Firebase"), {
+               console.error("Failed to sign out of Firebase:", rr), (0, hW.WK)(new Error("Failed to sign out of Firebase"), {
```

#### 1544. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26936-L26937` → after: `L26255-L26256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26255-L26256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26255-L26256) · [Before (L26936-L26937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26936-L26937)

```diff
-               [Gt.d.GOOGLE]: () => {
-                 sh(Gt.d.GOOGLE)
+               [Rr.c.GOOGLE]: () => {
+                 Oo(Rr.c.GOOGLE)
```

#### 1545. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26939` → after: `L26258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26258) · [Before (L26939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26939)

```diff
-               [Gt.d.DISCORD]: () => {
+               [Rr.c.DISCORD]: () => {
```

#### 1546. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26944-L26946` → after: `L26263-L26265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26263-L26265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26263-L26265) · [Before (L26944-L26946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26944-L26946)

```diff
-               [Gt.d.CRAZY_GAMES]: () => {},
-               [Gt.d.APPLE]: () => {
-                 sh(Gt.d.APPLE)
+               [Rr.c.CRAZY_GAMES]: () => {},
+               [Rr.c.APPLE]: () => {
+                 Oo(Rr.c.APPLE)
```

#### 1547. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26948-L26949` → after: `L26267-L26268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26267-L26268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26267-L26268) · [Before (L26948-L26949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26948-L26949)

```diff
-               [Gt.d.MICROSOFT]: () => {
-                 sh(Gt.d.MICROSOFT)
+               [Rr.c.MICROSOFT]: () => {
+                 Oo(Rr.c.MICROSOFT)
```

#### 1548. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26951-L26953` → after: `L26270-L26272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26270-L26272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26270-L26272) · [Before (L26951-L26953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26951-L26953)

```diff
-               [Gt.d.MSN]: () => {},
-               [Gt.d.PLAY_GAMES]: () => {
-                 gh().signOut(Gt.d.PLAY_GAMES)
+               [Rr.c.MSN]: () => {},
+               [Rr.c.PLAY_GAMES]: () => {
+                 Go().signOut(Rr.c.PLAY_GAMES)
```

#### 1549. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26955-L26956` → after: `L26274-L26275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26274-L26275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26274-L26275) · [Before (L26955-L26956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26955-L26956)

```diff
-               [Gt.d.GAME_CENTER]: () => {
-                 gh().signOut(Gt.d.GAME_CENTER)
+               [Rr.c.GAME_CENTER]: () => {
+                 Go().signOut(Rr.c.GAME_CENTER)
```

#### 1550. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26960-L26964` → after: `L26279-L26283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26279-L26283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26279-L26283) · [Before (L26960-L26964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26960-L26964)

```diff
-               [Gt.d.GOOGLE]: "/index/google/login",
-               [Gt.d.APPLE]: "/index/apple/login",
-               [Gt.d.MICROSOFT]: "/index/microsoft/login",
-               [Gt.d.GAME_CENTER]: "/index/game-center/login",
-               [Gt.d.PLAY_GAMES]: "/index/play-games/login"
+               [Rr.c.GOOGLE]: "/index/google/login",
+               [Rr.c.APPLE]: "/index/apple/login",
+               [Rr.c.MICROSOFT]: "/index/microsoft/login",
+               [Rr.c.GAME_CENTER]: "/index/game-center/login",
+               [Rr.c.PLAY_GAMES]: "/index/play-games/login"
```

#### 1551. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26979-L26980` → after: `L26298-L26299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26298-L26299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26298-L26299) · [Before (L26979-L26980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26979-L26980)

```diff
-                   const ht = null !== (tt = this.userContexts.get(this.currentUserContextType)) && void 0 !== tt ? tt : Ch;
-                   ht.prefetchDeferredTrafficCode(), (0, np.setClientAnalyticsUserContext)(null !== (pt = this.userContexts.get(this.currentUserContextType)) && void 0 !== pt ? pt : null), qt.m.bm("userContextUpdated", ht), this.isCurrentUserContextUpdating = !1, this.shouldPublis … [truncated]
+                   const or = null !== (rr = this.userContexts.get(this.currentUserContextType)) && void 0 !== rr ? rr : Co;
+                   or.prefetchDeferredTrafficCode(), (0, GW.setClientAnalyticsUserContext)(null !== (Wr = this.userContexts.get(this.currentUserContextType)) && void 0 !== Wr ? Wr : null), Dr.l.Un("userContextUpdated", or), this.isCurrentUserContextUpdating = !1, this.shouldPublis … [truncated]
```

#### 1552. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26990` → after: `L26309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26309) · [Before (L26990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26990)

```diff
-                   return null !== (tt = this.userContexts.get(this.currentUserContextType)) && void 0 !== tt ? tt : null
+                   return null !== (rr = this.userContexts.get(this.currentUserContextType)) && void 0 !== rr ? rr : null
```

#### 1553. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26992` → after: `L26311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26311) · [Before (L26992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26992)

```diff
-                 loadGuest: () => this.getOrCreateUserContext(Gt.d.ANONYMOUS, ih.LOGIN),
+                 loadGuest: () => this.getOrCreateUserContext(Rr.c.ANONYMOUS, Uo.LOGIN),
```

#### 1554. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26997` → after: `L26316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26316) · [Before (L26997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L26997)

```diff
-                   const Lt = await this.getOrCreateUserContext(Gt.d.ANONYMOUS, ih.LOGIN);
+                   const mr = await this.getOrCreateUserContext(Rr.c.ANONYMOUS, Uo.LOGIN);
```

#### 1555. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27025` → after: `L26344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26344) · [Before (L27025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27025)

```diff
-               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, qt.m.bm("userContextIsUpdating"))
+               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, Dr.l.Un("userContextIsUpdating"))
```

#### 1556. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27044` → after: `L26363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26363) · [Before (L27044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27044)

```diff
-               return await this.synchronize((async () => this.currentUserContextType !== Gt.d.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Cr … [truncated]
+               return await this.synchronize((async () => this.currentUserContextType !== Rr.c.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Cr … [truncated]
```

#### 1557. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27050` → after: `L26369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26369) · [Before (L27050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27050)

```diff
-                 throw console.error(`Failed to set current user context to ${tt}:`, pt.message), ht !== ih.LINK && yt.f.reloadIfScheduled(), this.currentUserContextType === tt ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), pt
+                 throw console.error(`Failed to set current user context to ${rr}:`, Wr.message), or !== Uo.LINK && Mr.h.reloadIfScheduled(), this.currentUserContextType === rr ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), Wr
```

#### 1558. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27060` → after: `L26379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26379) · [Before (L27060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27060)

```diff
-                 null === this.tryGetUserContext(Gt.d.ANONYMOUS) && await this.createUserContext(Gt.d.ANONYMOUS, ih.LOGIN, !1, !1, !0)
+                 null === this.tryGetUserContext(Rr.c.ANONYMOUS) && await this.createUserContext(Rr.c.ANONYMOUS, Uo.LOGIN, !1, !1, !0)
```

#### 1559. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27069-L27070` → after: `L26388-L26389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26388-L26389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26388-L26389) · [Before (L27069-L27070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27069-L27070)

```diff
-                 if (Lt && this.onCurrentUserContextIsUpdating(), pt || (0, xt.d)() !== tt || await (0, Vt.s)(), !Lt) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (Rt = this.userContexts.get(Gt.d.ANONYMO … [truncated]
-                 await this.setCurrentUserContextNow(Gt.d.ANONYMOUS, !0, ih.LOGIN, !1), this.userContexts.get(Gt.d.ANONYMOUS).hasLogin() && (await (0, Vt.s)(), await this.setCurrentUserContextNow(Gt.d.ANONYMOUS, !0, ih.LOGIN, !1))
+                 if (mr && this.onCurrentUserContextIsUpdating(), Wr || (0, Hr.d)() !== rr || await (0, Tr.u)(), !mr) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (xr = this.userContexts.get(Rr.c.ANONYMO … [truncated]
+                 await this.setCurrentUserContextNow(Rr.c.ANONYMOUS, !0, Uo.LOGIN, !1), this.userContexts.get(Rr.c.ANONYMOUS).hasLogin() && (await (0, Tr.u)(), await this.setCurrentUserContextNow(Rr.c.ANONYMOUS, !0, Uo.LOGIN, !1))
```

#### 1560. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27074` → after: `L26393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26393) · [Before (L27074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27074)

```diff
-               const tt = this.userContexts.get(Gt.d.ANONYMOUS);
+               const rr = this.userContexts.get(Rr.c.ANONYMOUS);
```

#### 1561. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27079` → after: `L26398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26398) · [Before (L27079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27079)

```diff
-               return null !== (tt = null === (pt = this.userContexts.get(this.currentUserContextType)) || void 0 === pt ? void 0 : pt.whamm) && void 0 !== tt ? tt : null
+               return null !== (rr = null === (Wr = this.userContexts.get(this.currentUserContextType)) || void 0 === Wr ? void 0 : Wr.whamm) && void 0 !== rr ? rr : null
```

#### 1562. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27085` → after: `L26404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26404) · [Before (L27085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27085)

```diff
-               null !== pt && (0, et.d)(pt) && await gh().refresh.refreshIfDue(pt, this.userContexts.get(pt));
+               null !== Wr && (0, gr.c)(Wr) && await Go().refresh.refreshIfDue(Wr, this.userContexts.get(Wr));
```

#### 1563. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27088` → after: `L26407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26407) · [Before (L27088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27088)

```diff
-                 if ((0, et.d)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
+                 if ((0, gr.c)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
```

#### 1564. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27094` → after: `L26413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26413) · [Before (L27094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27094)

```diff
-                   throw console.error("Failed to get current user context:", tt.message), yt.f.reloadIfScheduled(), this.updateCurrentUserContext(null), tt
+                   throw console.error("Failed to get current user context:", rr.message), Mr.h.reloadIfScheduled(), this.updateCurrentUserContext(null), rr
```

#### 1565. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27115` → after: `L26434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26434) · [Before (L27115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27115)

```diff
-               return null !== (tt = this.peekCurrentUserContext()) && void 0 !== tt ? tt : ht
+               return null !== (rr = this.peekCurrentUserContext()) && void 0 !== rr ? rr : or
```

#### 1566. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27122` → after: `L26441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26441) · [Before (L27122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27122)

```diff
-               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (tt = this.userContexts.get(this.currentUserContextType)) && void 0 !== tt ? tt : null
+               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (rr = this.userContexts.get(this.currentUserContextType)) && void 0 !== rr ? rr : null
```

#### 1567. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27134` → after: `L26453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26453) · [Before (L27134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27134)

```diff
-               return null !== (ht = this.tryGetUserContext(tt)) && void 0 !== ht ? ht : await this.createUserContext(tt, pt, Lt)
+               return null !== (or = this.tryGetUserContext(rr)) && void 0 !== or ? or : await this.createUserContext(rr, Wr, mr)
```

#### 1568. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27138` → after: `L26457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26457) · [Before (L27138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27138)

```diff
-               return pt && !((0, et.d)(tt) ? pt.isPastHardExpiry() : pt.hasExpired()) ? pt : null
+               return Wr && !((0, gr.c)(rr) ? Wr.isPastHardExpiry() : Wr.hasExpired()) ? Wr : null
```

#### 1569. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27144-L27145` → after: `L26463-L26464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26463-L26464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26463-L26464) · [Before (L27144-L27145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27144-L27145)

```diff
-               if (pt === ih.LINK && tt === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${tt}`);
-               if ((0, et.d)(tt)) throw new Error(`${tt} logs in only through GameAccountLogin`);
+               if (Wr === Uo.LINK && rr === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${rr}`);
+               if ((0, gr.c)(rr)) throw new Error(`${rr} logs in only through GameAccountLogin`);
```

#### 1570. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27149` → after: `L26468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26468) · [Before (L27149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27149)

```diff
-                       return this.getOrCreateUserContext(Gt.d.ANONYMOUS, pt);
+                       return this.getOrCreateUserContext(Rr.c.ANONYMOUS, Wr);
```

#### 1571. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27154` → after: `L26473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26473) · [Before (L27154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27154)

```diff
-                 bt = tt === Gt.d.CRAZY_GAMES;
+                 Zr = rr === Rr.c.CRAZY_GAMES;
```

#### 1572. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27157` → after: `L26476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26476) · [Before (L27157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27157)

```diff
-                   case Gt.d.ANONYMOUS:
+                   case Rr.c.ANONYMOUS:
```

#### 1573. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27160` → after: `L26479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26479) · [Before (L27160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27160)

```diff
-                       trafficCodeWaitsForLogin: Tp.d && Yh.hadAccountCodeAtBoot
+                       trafficCodeWaitsForLogin: nW.e && Lo.hadAccountCodeAtBoot
```

#### 1574. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27162-L27164` → after: `L26481-L26483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26481-L26483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26481-L26483) · [Before (L27162-L27164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27162-L27164)

```diff
-                   case Gt.d.GOOGLE:
-                   case Gt.d.APPLE:
-                   case Gt.d.MICROSOFT: {
+                   case Rr.c.GOOGLE:
+                   case Rr.c.APPLE:
+                   case Rr.c.MICROSOFT: {
```

#### 1575. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27185` → after: `L26504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26504) · [Before (L27185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27185)

```diff
-                           return Lt ? "auth/popup-closed-by-user" === ht.code || "auth/cancelled-popup-request" === ht.code ? (bt = !1, Rt = ht.code, Ut = "sign_in_closed") : (Rt = (0, dp.v)(ht.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === ht.code ? Ut … [truncated]
+                           return mr ? "auth/popup-closed-by-user" === or.code || "auth/cancelled-popup-request" === or.code ? (Zr = !1, xr = or.code, dr = "sign_in_closed") : (xr = (0, OW.t)(or.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === or.code ? dr … [truncated]
```

#### 1576. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27200` → after: `L26519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26519) · [Before (L27200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27200)

```diff
-                     return await tL(tt, new Oh.e(Ut), bt, pt)
+                     return await rm(rr, new So.b(dr), Zr, Wr)
```

#### 1577. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27202` → after: `L26521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26521) · [Before (L27202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27202)

```diff
-                   case Gt.d.DISCORD: {
+                   case Rr.c.DISCORD: {
```

#### 1578. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27221` → after: `L26540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26540) · [Before (L27221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27221)

```diff
-                           if ((0, Vp.d)(tt)) throw new zh(Gt.d.DISCORD, Gt.e, {
+                           if ((0, HW.b)(rr)) throw new so(Rr.c.DISCORD, Rr.g, {
```

#### 1579. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27238-L27239` → after: `L26557-L26558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26557-L26558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26557-L26558) · [Before (L27238-L27239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27238-L27239)

```diff
-                           pt = (0, Vp.d)(bt);
-                         throw new zh(Gt.d.DISCORD, pt ? Gt.e : null !== (At = null === bt || void 0 === bt ? void 0 : bt.error) && void 0 !== At ? At : null === bt || void 0 === bt ? void 0 : bt.message, {
+                           Wr = (0, HW.b)(Zr);
+                         throw new so(Rr.c.DISCORD, Wr ? Rr.g : null !== (Vr = null === Zr || void 0 === Zr ? void 0 : Zr.error) && void 0 !== Vr ? Vr : null === Zr || void 0 === Zr ? void 0 : Zr.message, {
```

#### 1580. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27252` → after: `L26571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26571) · [Before (L27252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27252)

```diff
-                   case Gt.d.CRAZY_GAMES: {
+                   case Rr.c.CRAZY_GAMES: {
```

#### 1581. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27256` → after: `L26575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26575) · [Before (L27256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27256)

```diff
-                     if (null === ht) throw (0, ap.k)(null !== (bt = Pt.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== bt ? bt : "unknown", !tt);
+                     if (null === or) throw (0, YW.k)(null !== (Zr = br.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== Zr ? Zr : "unknown", !rr);
```

#### 1582. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27260-L27261` → after: `L26579-L26580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26579-L26580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26579-L26580) · [Before (L27260-L27261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27260-L27261)

```diff
-                       if (!tt) throw new zh(Gt.d.CRAZY_GAMES, "No CrazyGames token");
-                       return await RL(Gt.d.CRAZY_GAMES, "/index/crazy-games/context", {
+                       if (!rr) throw new so(Rr.c.CRAZY_GAMES, "No CrazyGames token");
+                       return await xm(Rr.c.CRAZY_GAMES, "/index/crazy-games/context", {
```

#### 1583. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27264` → after: `L26583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26583) · [Before (L27264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27264)

```diff
-                     }(Rt, Ut), kt = et.includes(Gt.d.ANONYMOUS), mt = Ut.availableUserContextTypes.includes(Gt.d.CRAZY_GAMES), Tt = Lt ? null === (0, Vt.i)() : await Vt.m;
+                     }(xr, dr), Xr = gr.includes(Rr.c.ANONYMOUS), nr = dr.availableUserContextTypes.includes(Rr.c.CRAZY_GAMES), Sr = mr ? null === (0, Tr.g)() : await Tr.m;
```

#### 1584. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27266` → after: `L26585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26585) · [Before (L27266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27266)

```diff
-                     if (Tt ? (console.log("CrazyGames user type: first time"), Ot = !0) : kt || mt ? (console.log("CrazyGames user type: automatic tie required"), Ot = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), Ot = await ht.doesUserWant … [truncated]
+                     if (Sr ? (console.log("CrazyGames user type: first time"), Er = !0) : Xr || nr ? (console.log("CrazyGames user type: automatic tie required"), Er = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), Er = await or.doesUserWant … [truncated]
```

#### 1585. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27271-L27272` → after: `L26590-L26591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26590-L26591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26590-L26591) · [Before (L27271-L27272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27271-L27272)

```diff
-                       if (!tt) throw new zh(Gt.d.CRAZY_GAMES, "No CrazyGames token");
-                       return await AL(Gt.d.CRAZY_GAMES, "/index/crazy-games/login", {
+                       if (!rr) throw new so(Rr.c.CRAZY_GAMES, "No CrazyGames token");
+                       return await Vm(Rr.c.CRAZY_GAMES, "/index/crazy-games/login", {
```

#### 1586. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27279` → after: `L26598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26598) · [Before (L27279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27279)

```diff
-                   case Gt.d.MSN: {
+                   case Rr.c.MSN: {
```

#### 1587. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27283-L27284` → after: `L26602-L26603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26602-L26603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26602-L26603) · [Before (L27283-L27284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27283-L27284)

```diff
-                     }, bt = (await RL(Gt.d.MSN, "/index/msn/context", Rt, Lt)).includes(Gt.d.ANONYMOUS);
-                     return await AL(Gt.d.MSN, "/index/msn/login", {
+                     }, Zr = (await xm(Rr.c.MSN, "/index/msn/context", xr, mr)).includes(Rr.c.ANONYMOUS);
+                     return await Vm(Rr.c.MSN, "/index/msn/login", {
```

#### 1588. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27291` → after: `L26610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26610) · [Before (L27291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27291)

```diff
-                     throw new Error(`Unknown user context type: ${tt}`)
+                     throw new Error(`Unknown user context type: ${rr}`)
```

#### 1589. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27296` → after: `L26615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26615) · [Before (L27296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27296)

```diff
-                 throw this.userContexts.delete(tt), new Error(`Failed to create ${tt} user context: ${pt.message}`, {
+                 throw this.userContexts.delete(rr), new Error(`Failed to create ${rr} user context: ${Wr.message}`, {
```

#### 1590. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27304` → after: `L26623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26623) · [Before (L27304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27304)

```diff
-             return uh ??= new mh((tt => Ph.runLoginJob(tt)), kp.appBridge, xp.d), uh
+             return co ??= new Xo((rr => bo.runLoginJob(rr)), gW.appBridge, JW.c), co
```

#### 1591. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27309-L27310` → after: `L26628-L26629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26628-L26629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26628-L26629) · [Before (L27309-L27310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27309-L27310)

```diff
-             const tt = qt.m.subscribe("userContextUpdated", (pt => {
-               null !== pt.type && (qt.m.unsubscribe(tt), console.log(`Boot login: ${pt.type}, set ${Math.round(performance.now())} ms after page start`))
+             const rr = Dr.l.subscribe("userContextUpdated", (Wr => {
+               null !== Wr.type && (Dr.l.unsubscribe(rr), console.log(`Boot login: ${Wr.type}, set ${Math.round(performance.now())} ms after page start`))
```

#### 1592. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27315-L27316` → after: `L26634-L26635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26634-L26635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26634-L26635) · [Before (L27315-L27316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27315-L27316)

```diff
-               if (null !== Jt || tt || (0, Ht.isMobileApp)() || (0, wt.isDiscordClient)() || !(0, st.j)()) return;
-               const pt = (0, Vt.k)((0, Vt.p)());
+               if (null !== Pr || rr || (0, ur.isMobileApp)() || (0, qr.isDiscordClient)() || !(0, Or.k)()) return;
+               const Wr = (0, Tr.j)((0, Tr.q)());
```

#### 1593. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27322` → after: `L26641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26641) · [Before (L27322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27322)

```diff
-                   token: dt.h.whenTurnstileLoaded().then((() => (0, st.x)() ? dt.h.getTurnstileToken(pt, "boot", ht.signal, Wt.d) : dt.h.getTurnstileToken(pt, "boot", ht.signal))).then((tt => (Lt.issuedAt = Date.now(), tt))),
+                   token: kr.m.whenTurnstileLoaded().then((() => (0, Or.q)() ? kr.m.getTurnstileToken(Wr, "boot", or.signal, hr.e) : kr.m.getTurnstileToken(Wr, "boot", or.signal))).then((rr => (mr.issuedAt = Date.now(), rr))),
```

#### 1594. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27327-L27328` → after: `L26646-L26647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26646-L26647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26646-L26647) · [Before (L27327-L27328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27327-L27328)

```diff
-                 Lt.timedOut = (0, dt.c)(tt)
-               })), (0, St.f)("a"), Jt = Lt
+                 mr.timedOut = (0, kr.g)(rr)
+               })), (0, ir.h)("a"), Pr = mr
```

#### 1595. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27336-L27338` → after: `L26655-L26657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26655-L26657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26655-L26657) · [Before (L27336-L27338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27336-L27338)

```diff
-             null !== (null !== (tt = await (null === bt || void 0 === bt ? void 0 : bt.getCurrentUser(Gt.d.GOOGLE))) && void 0 !== tt ? tt : null) && At.push(Gt.d.GOOGLE);
-             null !== (null !== (pt = await (null === bt || void 0 === bt ? void 0 : bt.getCurrentUser(Gt.d.APPLE))) && void 0 !== pt ? pt : null) && At.push(Gt.d.APPLE);
-             null !== (null !== (ht = await (null === bt || void 0 === bt ? void 0 : bt.getCurrentUser(Gt.d.MICROSOFT))) && void 0 !== ht ? ht : null) && At.push(Gt.d.MICROSOFT);
+             null !== (null !== (rr = await (null === Zr || void 0 === Zr ? void 0 : Zr.getCurrentUser(Rr.c.GOOGLE))) && void 0 !== rr ? rr : null) && Vr.push(Rr.c.GOOGLE);
+             null !== (null !== (Wr = await (null === Zr || void 0 === Zr ? void 0 : Zr.getCurrentUser(Rr.c.APPLE))) && void 0 !== Wr ? Wr : null) && Vr.push(Rr.c.APPLE);
+             null !== (null !== (or = await (null === Zr || void 0 === Zr ? void 0 : Zr.getCurrentUser(Rr.c.MICROSOFT))) && void 0 !== or ? or : null) && Vr.push(Rr.c.MICROSOFT);
```

#### 1596. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27341` → after: `L26660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26660) · [Before (L27341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27341)

```diff
-             null !== (null !== (Lt = await (null === Ut || void 0 === Ut ? void 0 : Ut.getCurrentUser().catch((tt => (console.error("Failed to get the current CrazyGames user:", tt), null))))) && void 0 !== Lt ? Lt : null) && At.push(Gt.d.CRAZY_GAMES);
+             null !== (null !== (mr = await (null === dr || void 0 === dr ? void 0 : dr.getCurrentUser().catch((rr => (console.error("Failed to get the current CrazyGames user:", rr), null))))) && void 0 !== mr ? mr : null) && Vr.push(Rr.c.CRAZY_GAMES);
```

#### 1597. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27345` → after: `L26664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26664) · [Before (L27345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27345)

```diff
-               }(et), At.push(Gt.d.DISCORD),
+               }(gr), Vr.push(Rr.c.DISCORD),
```

#### 1598. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27348` → after: `L26667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26667) · [Before (L27348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27348)

```diff
-                 qt.m.subscribe("userContextUpdated", (ht => {
+                 Dr.l.subscribe("userContextUpdated", (or => {
```

#### 1599. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27350` → after: `L26669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26669) · [Before (L27350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27350)

```diff
-                     null !== tt && qt.m.bm("discordContextUpdated", tt)
+                     null !== rr && Dr.l.Un("discordContextUpdated", rr)
```

#### 1600. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27357` → after: `L26676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26676) · [Before (L27357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27357)

```diff
-               (await Pt.bloxdSdkManager.discord()).hasCurrentUser() && At.push(Gt.d.DISCORD)
+               (await br.bloxdSdkManager.discord()).hasCurrentUser() && Vr.push(Rr.c.DISCORD)
```

#### 1601. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27360-L27361` → after: `L26679-L26680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26679-L26680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26679-L26680) · [Before (L27360-L27361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27360-L27361)

```diff
-             null !== (null !== (Rt = await (null === kt || void 0 === kt ? void 0 : kt.getSignedInUser())) && void 0 !== Rt ? Rt : null) && At.push(Gt.d.MSN);
-             Fh && (0 === At.length && await kp.appBridge.ready, Wp.b.markHomepageLoadEnd());
+             null !== (null !== (xr = await (null === Xr || void 0 === Xr ? void 0 : Xr.getSignedInUser())) && void 0 !== xr ? xr : null) && Vr.push(Rr.c.MSN);
+             to && (0 === Vr.length && await gW.appBridge.ready, kW.d.markHomepageLoadEnd());
```

#### 1602. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27367` → after: `L26686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26686) · [Before (L27367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27367)

```diff
-               console.error(`Failed to set initial user context to ${Gt}:`, mt)
+               console.error(`Failed to set initial user context to ${Rr}:`, nr)
```

#### 1603. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27373` → after: `L26692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26692) · [Before (L27373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27373)

```diff
-           const vh = qt.m.Fq("bloxdRequiresUpdate", (() => {
+           const Io = Dr.l.Cz("bloxdRequiresUpdate", (() => {
```

#### 1604. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27381` → after: `L26700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26700) · [Before (L27381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27381)

```diff
-               qt.m.Fq("updateBloxd", (() => {
+               Dr.l.Cz("updateBloxd", (() => {
```

#### 1605. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27389` → after: `L26708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26708) · [Before (L27389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27389)

```diff
-               [bt.H]: wt.subsiteUsed
+               [Zr.Y]: qr.subsiteUsed
```

#### 1606. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27401-L27402` → after: `L26720-L26721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26720-L26721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26720-L26721) · [Before (L27401-L27402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27401-L27402)

```diff
-                 const pt = lt.d.getItem(tt);
-                 return (0, lt.n)(pt) ? pt : bt[tt.replaceAll("_", "").replace("Secure-", "")]
+                 const Wr = fr.c.getItem(rr);
+                 return (0, fr.o)(Wr) ? Wr : Zr[rr.replaceAll("_", "").replace("Secure-", "")]
```

#### 1607. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27413` → after: `L26732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26732) · [Before (L27413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27413)

```diff
-             kt["3PSIDMCSP"] === bt["3PSIDMCSP"] && (kt["3PSIDMCSP"] = (0, Lt.e)((0, gt.e)(Ut.b))), (0, Vt.x)(kt["3PSIDMC"], {
+             Xr["3PSIDMCSP"] === Zr["3PSIDMCSP"] && (Xr["3PSIDMCSP"] = (0, mr.d)((0, Gr.l)(dr.b))), (0, Tr.A)(Xr["3PSIDMC"], {
```

#### 1608. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27415-L27416` → after: `L26734-L26735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26734-L26735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26734-L26735) · [Before (L27415-L27416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27415-L27416)

```diff
-             }), pt || Wp.b.markHomepageLoadEnd(), nh && (await yh, nh = !1), qt.m.unsubscribe(vh);
-             const Tt = await bp((() => zt.post(kt["3PSIDMC"], ((tt, ht) => (kt["3PSIDMC"] = tt, mL(`${nt.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === Nh ? {} : {
+             }), Wr || kW.d.markHomepageLoadEnd(), eo && (await Mo, eo = !1), Dr.l.unsubscribe(Io);
+             const Sr = await VW((() => sr.post(Xr["3PSIDMC"], ((rr, or) => (Xr["3PSIDMC"] = rr, nm(`${er.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === Jo ? {} : {
```

#### 1609. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27422` → after: `L26741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26741) · [Before (L27422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27422)

```diff
-                 kt["3PSIDMC"] = (0, Vt.y)()
+                 Xr["3PSIDMC"] = (0, Tr.E)()
```

#### 1610. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27446` → after: `L26765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26765) · [Before (L27446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27446)

```diff
-             return kt["3PSIDMCPP"] = it, (0, Et.i)(!0 === dt), new Mh(Gt.d.ANONYMOUS, null, Ot, rt, ft, kt, null, Kt, tt, ot, null !== Qt && void 0 !== Qt ? Qt : [], null !== Yt && void 0 !== Yt ? Yt : null, null !== Mt && void 0 !== Mt ? Mt : null, null !== Ct && void 0 !== Ct ? … [truncated]
+             return Xr["3PSIDMCPP"] = zr, (0, yr.h)(!0 === kr), new ao(Rr.c.ANONYMOUS, null, Er, Br, Nr, Xr, null, Ur, rr, pr, null !== Lr && void 0 !== Lr ? Lr : [], null !== lr && void 0 !== lr ? lr : null, null !== ar && void 0 !== ar ? ar : null, null !== Cr && void 0 !== Cr ? … [truncated]
```

#### 1611. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27457` → after: `L26776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26776) · [Before (L27457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27457)

```diff
-           class zh extends ap.f {
+           class so extends YW.c {
```

#### 1612. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27463` → after: `L26782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26782) · [Before (L27463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27463)

```diff
-               super(`Failed to log in with ${tt}: ${pt}`, null !== (ht = Lt.failure) && void 0 !== ht ? ht : "failed", pt, Lt.providerCode), this.told = Rt
+               super(`Failed to log in with ${rr}: ${Wr}`, null !== (or = mr.failure) && void 0 !== or ? or : "failed", Wr, mr.providerCode), this.told = xr
```

#### 1613. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27469-L27470` → after: `L26788-L26789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26788-L26789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26788-L26789) · [Before (L27469-L27470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27469-L27470)

```diff
-             if (Lt === ih.LINK && ht.type === Gt.d.ANONYMOUS && "linkedElsewhere" === (null === (Rt = (0, Hp.u)(pt)) || void 0 === Rt ? void 0 : Rt.errorCode)) throw new zh(tt, "its login is on another account", {
-               forceSignOut: !(0, et.d)(tt),
+             if (mr === Uo.LINK && or.type === Rr.c.ANONYMOUS && "linkedElsewhere" === (null === (xr = (0, qW.r)(Wr)) || void 0 === xr ? void 0 : xr.errorCode)) throw new so(rr, "its login is on another account", {
+               forceSignOut: !(0, gr.c)(rr),
```

#### 1614. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27480` → after: `L26799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26799) · [Before (L27480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27480)

```diff
-             const ht = Gt.f[tt];
+             const or = Rr.j[rr];
```

#### 1615. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27497` → after: `L26816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26816) · [Before (L27497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27497)

```diff
-             const At = (0, et.d)(tt);
+             const Vr = (0, gr.c)(rr);
```

#### 1616. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27499` → after: `L26818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26818) · [Before (L27499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27499)

```diff
-             const Ut = await bp((() => mL(`${nt.clientSideServerUrls.indexUrl}${Wh[tt]}`, (async () => ({
+             const dr = await VW((() => nm(`${er.clientSideServerUrls.indexUrl}${ho[rr]}`, (async () => ({
```

#### 1617. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27501` → after: `L26820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26820) · [Before (L27501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27501)

```diff
-                 throw bt = new(jt().AbortError)(tt instanceof Error ? tt : String(tt)), bt
+                 throw Zr = new(Ar().AbortError)(rr instanceof Error ? rr : String(rr)), Zr
```

#### 1618. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27508` → after: `L26827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26827) · [Before (L27508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27508)

```diff
-                 if (tt === Gt.d.GAME_CENTER && (0, Hp.o)(pt)) throw pt
+                 if (rr === Rr.c.GAME_CENTER && (0, qW.m)(Wr)) throw Wr
```

#### 1619. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27511` → after: `L26830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26830) · [Before (L27511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27511)

```diff
-               if (tt !== Gt.d.GAME_CENTER) throw dh[tt](), new ap.e(tt)
+               if (rr !== Rr.c.GAME_CENTER) throw ko[rr](), new YW.b(rr)
```

#### 1620. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27514-L27516` → after: `L26833-L26835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26833-L26835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26833-L26835) · [Before (L27514-L27516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27514-L27516)

```diff
-               if (ah(tt, pt, ht, Lt), At || pt === (null === (Rt = bt) || void 0 === Rt ? void 0 : Rt.originalError) || pt instanceof ap.f) throw pt;
-               return console.error(`Bad response from the server when trying to login with ${tt} Firebase:`, pt), {
-                 error: (0, Hp.s)(pt, `An error occurred on ${tt} login! Please report on discord what steps you took to get this error message.`)
+               if (yo(rr, Wr, or, mr), Vr || Wr === (null === (xr = Zr) || void 0 === xr ? void 0 : xr.originalError) || Wr instanceof YW.c) throw Wr;
+               return console.error(`Bad response from the server when trying to login with ${rr} Firebase:`, Wr), {
+                 error: (0, qW.q)(Wr, `An error occurred on ${rr} login! Please report on discord what steps you took to get this error message.`)
```

#### 1621. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27519` → after: `L26838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26838) · [Before (L27519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27519)

```diff
-             if (Ut.error && At) throw new Hp.f(`The index server refused the ${tt} credential: ${Ut.error}`);
+             if (dr.error && Vr) throw new qW.d(`The index server refused the ${rr} credential: ${dr.error}`);
```

#### 1622. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27549` → after: `L26868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26868) · [Before (L27549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27549)

```diff
-             console.log(`Successfully logged in with ${tt}:`, pt.accountId);
+             console.log(`Successfully logged in with ${rr}:`, Wr.accountId);
```

#### 1623. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27552-L27553` → after: `L26871-L26872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26871-L26872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26871-L26872) · [Before (L27552-L27553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27552-L27553)

```diff
-               authProvider: Gt.f[tt]
-             }, At, bt, Tt, Mt, kt, Ut, !0, Ot, null !== ft && void 0 !== ft ? ft : [], null !== Kt && void 0 !== Kt ? Kt : null, null !== It && void 0 !== It ? It : null, null !== Qt && void 0 !== Qt ? Qt : [], null !== Yt && void 0 !== Yt ? Yt : 0, null !== Bt && void 0 !== Bt ? … [truncated]
+               authProvider: Rr.j[rr]
+             }, Vr, Zr, Sr, ar, Xr, dr, !0, Er, null !== Nr && void 0 !== Nr ? Nr : [], null !== Ur && void 0 !== Ur ? Ur : null, null !== Kr && void 0 !== Kr ? Kr : null, null !== Lr && void 0 !== Lr ? Lr : [], null !== lr && void 0 !== lr ? lr : 0, null !== Qr && void 0 !== Qr ? … [truncated]
```

#### 1624. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27556` → after: `L26875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26875) · [Before (L27556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27556)

```diff
-             if (!tt) throw new zh(Gt.d.DISCORD, "No Discord token");
+             if (!rr) throw new so(Rr.c.DISCORD, "No Discord token");
```

#### 1625. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27580` → after: `L26899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26899) · [Before (L27580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27580)

```diff
-             } = await bp((() => mL(`${nt.clientSideServerUrls.indexUrl}/index/discord/login`, {
+             } = await VW((() => nm(`${er.clientSideServerUrls.indexUrl}/index/discord/login`, {
```

#### 1626. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27587-L27588` → after: `L26906-L26907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26906-L26907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26906-L26907) · [Before (L27587-L27588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27587-L27588)

```diff
-             }, At, wh()))).catch((tt => (ah(Gt.d.DISCORD, tt, pt, Lt), console.error("Bad response from the server when trying to login with Discord:", tt), Ut = tt instanceof bt.b && 401 === tt.httpCode, {
-               error: (0, Hp.s)(tt, (0, wt.isDiscordClient)() ? "auth:discordLoginFailedRetry" : "auth:gameAccountLoginFailed")
+             }, Vr, qo()))).catch((rr => (yo(Rr.c.DISCORD, rr, Wr, mr), console.error("Bad response from the server when trying to login with Discord:", rr), dr = rr instanceof Zr.e && 401 === rr.httpCode, {
+               error: (0, qW.q)(rr, (0, qr.isDiscordClient)() ? "auth:discordLoginFailedRetry" : "auth:gameAccountLoginFailed")
```

#### 1627. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27590` → after: `L26909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26909) · [Before (L27590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27590)

```diff
-             if (it) throw new zh(Gt.d.DISCORD, it, {
+             if (zr) throw new so(Rr.c.DISCORD, zr, {
```

#### 1628. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27595-L27597` → after: `L26914-L26916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26914-L26916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26914-L26916) · [Before (L27595-L27597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27595-L27597)

```diff
-             return (0, wt.isDiscordClient)() && (await ph(tt, rt), mp.b.holdWebGpuForAccountLoss(lt)), console.log("Successfully logged in with Discord!"), At["3PSIDMCPP"] = ft, (0, Th.d)(Kt, !0 === Bt), new Mh(Gt.d.DISCORD, {
-               authProvider: Gt.f.DISCORD
-             }, et, kt, Tt, At, Kt, Ot, !(0, wt.isDiscordClient)(), qt, null !== It && void 0 !== It ? It : [], null !== Qt && void 0 !== Qt ? Qt : null, null !== Mt && void 0 !== Mt ? Mt : null, null !== Ct && void 0 !== Ct ? Ct : [], null !== jt && void 0 !== jt ? jt : 0, null ! … [truncated]
+             return (0, qr.isDiscordClient)() && (await jW(rr, Br), XW.d.holdWebGpuForAccountLoss(fr)), console.log("Successfully logged in with Discord!"), Vr["3PSIDMCPP"] = Nr, (0, no.d)(Ur, !0 === Qr), new ao(Rr.c.DISCORD, {
+               authProvider: Rr.j.DISCORD
+             }, gr, Xr, Sr, Vr, Ur, Er, !(0, qr.isDiscordClient)(), Dr, null !== Kr && void 0 !== Kr ? Kr : [], null !== Lr && void 0 !== Lr ? Lr : null, null !== ar && void 0 !== ar ? ar : null, null !== Cr && void 0 !== Cr ? Cr : [], null !== Ar && void 0 !== Ar ? Ar : 0, null ! … [truncated]
```

#### 1629. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27602` → after: `L26921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26921) · [Before (L27602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27602)

```diff
-                 return new ap.f(String(null !== (ht = null === pt || void 0 === pt ? void 0 : pt.message) && void 0 !== ht ? ht : pt), "failed", void 0, (0, ap.i)(tt, pt), {
+                 return new YW.c(String(null !== (or = null === Wr || void 0 === Wr ? void 0 : Wr.message) && void 0 !== or ? or : Wr), "failed", void 0, (0, YW.j)(rr, Wr), {
```

#### 1630. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27613-L27614` → after: `L26932-L26933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26932-L26933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26932-L26933) · [Before (L27613-L27614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27613-L27614)

```diff
-                   const tt = (0, ap.F)(pt);
-                   throw new zh(Gt.d.CRAZY_GAMES, null !== tt ? pt.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
+                   const rr = (0, YW.E)(Wr);
+                   throw new so(Rr.c.CRAZY_GAMES, null !== rr ? Wr.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
```

#### 1631. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27617-L27618` → after: `L26936-L26937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26936-L26937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26936-L26937) · [Before (L27617-L27618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27617-L27618)

```diff
-                     failure: null !== tt && void 0 !== tt ? tt : "failed",
-                     providerCode: (0, ap.i)("prompt", pt)
+                     failure: null !== rr && void 0 !== rr ? rr : "failed",
+                     providerCode: (0, YW.j)("prompt", Wr)
```

#### 1632. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27626-L27627` → after: `L26945-L26946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26945-L26946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26945-L26946) · [Before (L27626-L27627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27626-L27627)

```diff
-             if (!Rt) throw new zh(Gt.d.CRAZY_GAMES, "No CrazyGames token", {
-               providerCode: (0, ap.i)(Lt, {
+             if (!xr) throw new so(Rr.c.CRAZY_GAMES, "No CrazyGames token", {
+               providerCode: (0, YW.j)(mr, {
```

#### 1633. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27638` → after: `L26957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26957) · [Before (L27638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27638)

```diff
-             if (!tt) throw new zh(Gt.d.MSN, "Not signed in to MSN Play");
+             if (!rr) throw new so(Rr.c.MSN, "Not signed in to MSN Play");
```

#### 1634. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27644` → after: `L26963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26963) · [Before (L27644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27644)

```diff
-               throw new zh(Gt.d.MSN, tt ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (Lt = null === Rt || void 0 === Rt ? void 0 : Rt.message) && void 0 !== Lt ? Lt : Rt), {
+               throw new so(Rr.c.MSN, rr ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (mr = null === xr || void 0 === xr ? void 0 : xr.message) && void 0 !== mr ? mr : xr), {
```

#### 1635. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27651` → after: `L26970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26970) · [Before (L27651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27651)

```diff
-             const Rt = Gt.f[tt],
+             const xr = Rr.j[rr],
```

#### 1636. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27656` → after: `L26975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26975) · [Before (L27656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27656)

```diff
-               } = await mL(`${nt.clientSideServerUrls.indexUrl}${pt}`, ht, {
+               } = await nm(`${er.clientSideServerUrls.indexUrl}${Wr}`, or, {
```

#### 1637. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27658-L27659` → after: `L26977-L26978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26977-L26978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26977-L26978) · [Before (L27658-L27659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27658-L27659)

```diff
-               }, At).catch((tt => (console.error(`Bad response from the server when trying to get ${Rt} context:`, tt), {
-                 error: `An error occurred when logging in with ${Rt}! Please report on discord what steps you took to get this error message.`
+               }, Vr).catch((rr => (console.error(`Bad response from the server when trying to get ${xr} context:`, rr), {
+                 error: `An error occurred when logging in with ${xr}! Please report on discord what steps you took to get this error message.`
```

#### 1638. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27668` → after: `L26987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L26987) · [Before (L27668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27668)

```diff
-             const At = Gt.f[tt],
+             const Vr = Rr.j[rr],
```

#### 1639. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27690` → after: `L27009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L27009) · [Before (L27690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27690)

```diff
-               } = await bp((() => mL(`${nt.clientSideServerUrls.indexUrl}${pt}`, ht, {
+               } = await VW((() => nm(`${er.clientSideServerUrls.indexUrl}${Wr}`, or, {
```

#### 1640. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27692-L27693` → after: `L27011-L27012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27011-L27012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L27011-L27012) · [Before (L27692-L27693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27692-L27693)

```diff
-               }, bt, wh()))).catch((pt => (ah(tt, pt, Lt, Rt), console.error(`Bad response from the server when trying to login with ${At}:`, pt), {
-                 error: (0, Hp.s)(pt, `An error occurred when logging in with ${At}! Please report on discord what steps you took to get this error message.`)
+               }, Zr, qo()))).catch((Wr => (yo(rr, Wr, mr, xr), console.error(`Bad response from the server when trying to login with ${Vr}:`, Wr), {
+                 error: (0, qW.q)(Wr, `An error occurred when logging in with ${Vr}! Please report on discord what steps you took to get this error message.`)
```

#### 1641. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27700` → after: `L27019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L27019) · [Before (L27700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27700)

```diff
-             return console.log(`Successfully logged in with ${At}!`), void 0 !== Ct && mp.b.holdWebGpuForAccountLoss(Ct), bt["3PSIDMCPP"] = Ot, (0, Th.d)(rt, !0 === Qt), new Mh(tt, {
+             return console.log(`Successfully logged in with ${Vr}!`), void 0 !== Cr && XW.d.holdWebGpuForAccountLoss(Cr), Zr["3PSIDMCPP"] = Er, (0, no.d)(Br, !0 === Lr), new ao(rr, {
```

#### 1642. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27702` → after: `L27021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L27021) · [Before (L27702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27702)

```diff
-             }, Ut, et, kt, bt, rt, Tt, !0, Kt, null !== qt && void 0 !== qt ? qt : [], null !== ot && void 0 !== ot ? ot : null, null !== Bt && void 0 !== Bt ? Bt : null, null !== Dt && void 0 !== Dt ? Dt : [], null !== Mt && void 0 !== Mt ? Mt : 0, null !== jt && void 0 !== jt ? … [truncated]
+             }, dr, gr, Xr, Zr, Br, Sr, !0, Ur, null !== Dr && void 0 !== Dr ? Dr : [], null !== pr && void 0 !== pr ? pr : null, null !== Qr && void 0 !== Qr ? Qr : null, null !== Fr && void 0 !== Fr ? Fr : [], null !== ar && void 0 !== ar ? ar : 0, null !== Ar && void 0 !== Ar ? … [truncated]
```

#### 1643. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27706` → after: `L27025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L27025) · [Before (L27706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27706)

```diff
-             return Ph.setCurrentUserContext(Gt.d.ANONYMOUS, tt, ih.LOGIN).catch(GL)
+             return bo.setCurrentUserContext(Rr.c.ANONYMOUS, rr, Uo.LOGIN).catch(Rm)
```

#### 1644. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27714` → after: `L27033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L27033) · [Before (L27714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27714)

```diff
-               if (!pt || !(0, et.d)(Lt)) try {
+               if (!Wr || !(0, gr.c)(mr)) try {
```

#### 1645. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27722` → after: `L27041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L27041) · [Before (L27722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27722)

```diff
-             console.error("Failed to set current user context to anonymous:", tt.message), yt.f.isReloading || qt.m.bm("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
+             console.error("Failed to set current user context to anonymous:", rr.message), Mr.h.isReloading || Dr.l.Un("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
```

#### 1646. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27737` → after: `L27056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L27056) · [Before (L27737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27737)

```diff
-               Tt = new Lp.c,
+               Sr = new oW.e,
```

#### 1647. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27750` → after: `L27069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L27069) · [Before (L27750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27750)

```diff
-                 if (Rt === eL.json) Ot = async () => (0, pp.f)(tt, await et(), Gt, Lt);
+                 if (xr === gm.json) Er = async () => (0, rW.g)(rr, await gr(), Rr, mr);
```

#### 1648. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27754-L27755` → after: `L27073-L27074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27073-L27074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L27073-L27074) · [Before (L27754-L27755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27754-L27755)

```diff
-                   } = await ht.e(168).then((() => ht(9037))), Lt = pt(await et()).toString("base64");
-                   Ot = () => (0, pp.e)(tt, Lt, Gt)
+                   } = await or.e(178).then((() => or(8932))), mr = Wr(await gr()).toString("base64");
+                   Er = () => (0, rW.d)(rr, mr, Rr)
```

#### 1649. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27765-L27767` → after: `L27084-L27086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27084-L27086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/main.js#L27084-L27086) · [Before (L27765-L27767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/main.js#L27765-L27767)

```diff
-                     yt.f.schedule();
-                     const tt = (0, Nt.w)(Zt.f.get().getCurrentLanguageCode(), "general:updatedReloading");
-                     return new bt.b(rt.status, tt, tt, null)
+                     Mr.h.schedule();
+                     const rr = (0, Jr.s)(vr.h.get().getCurrentLanguageCode(), "general:updatedReloading");
+                     return new Zr.e(Br.status, rr, rr, null)
```
