# Changed — Bundle Modifications Report (Part 011 / 127)

- **Updated at**: `2026-12-10T00:58 JST`
- **Part**: `11 / 127` (**416** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 010](part-010.md) · [Part 012 →](part-012.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/100.js` (pj3onf.6e808522 → 8wx45.6e265ffb · continued)

- **File**: `bundles/bloxd.io/chunks/js/100.js` (4896 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13)

#### 3166. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23942-L23949` → after: `L24315-L24322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24315-L24322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24315-L24322) · [Before (L23942-L23949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L23942-L23949)

```diff
-             const le = Xe[Qe.Hj].shift();
-             Qe.Hj !== le.id && console.error("serverResp.chunkId !== noaRequest.id", Qe.Hj, le.id);
-             0 === Xe[Qe.Hj].length && delete Xe[Qe.Hj];
-             const [Me, ae, ne] = (0, ie.j)(Qe.Hj);
-             if (Qe.sj) {
-               te.i.cancels++, De(ee, Qe.Hj);
-               const je = Re.h.tK;
-               return void ee.dK.KAe(Me * je, ae * je, ne * je)
+             const Lt = Vt[pt.tA].shift();
+             pt.tA !== Lt.id && console.error("serverResp.chunkId !== noaRequest.id", pt.tA, Lt.id);
+             0 === Vt[pt.tA].length && delete Vt[pt.tA];
+             const [Rt, At, Ut] = (0, Tt.h)(pt.tA);
+             if (pt.pA) {
+               jt.o.cancels++, tp(tt, pt.tA);
+               const ht = bt.e.Bm;
+               return void tt.Zm.YOt(Rt * ht, At * ht, Ut * ht)
```

#### 3167. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23951` → after: `L24324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24324) · [Before (L23951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L23951)

```diff
-             te.i.replies++, le.preloaded && Qe.bj && Oe.countReplaced();
+             jt.o.replies++, Lt.preloaded && pt.hA && Ht.countReplaced();
```

#### 3168. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23953` → after: `L24326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24326) · [Before (L23953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L23953)

```diff
-             if (Qe.bj) {
+             if (pt.hA) {
```

#### 3169. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23956` → after: `L24329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24329) · [Before (L23956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L23956)

```diff
-                 Me = (0, te.c)(ee, le.array, Qe)
+                 Rt = (0, jt.d)(tt, Lt.array, pt)
```

#### 3170. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23958` → after: `L24331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24331) · [Before (L23958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L23958)

```diff
-                 return void je(Qe.Hj, re)
+                 return void ht(pt.tA, et)
```

#### 3171. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23961` → after: `L24334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24334) · [Before (L23961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L23961)

```diff
-               Ye = (0, te.e)(ee, Qe.Hj, Me, Qe)
+               Gt = (0, jt.k)(tt, pt.tA, Rt, pt)
```

#### 3172. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23966` → after: `L24339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24339) · [Before (L23966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L23966)

```diff
-                 Ye = (0, te.d)(ee, le.id, le.array, Me, Qe)
+                 Gt = (0, jt.g)(tt, Lt.id, Lt.array, Rt, pt)
```

#### 3173. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23968-L23969` → after: `L24341-L24342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24341-L24342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24341-L24342) · [Before (L23968-L23969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L23968-L23969)

```diff
-                 if (!Me) return void je(Qe.Hj, re);
-                 throw De(ee, Qe.Hj), re
+                 if (!Rt) return void ht(pt.tA, et);
+                 throw tp(tt, pt.tA), et
```

#### 3174. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23972` → after: `L24345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24345) · [Before (L23972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L23972)

```diff
-             Ye && (eQ.delete(Qe.Hj), (0, fe.e)().chunkAdded(Me, ae, ne, Ye.wA, Ye.blockData))
+             Gt && (pp.delete(pt.tA), (0, ft.b)().chunkAdded(Rt, At, Ut, Gt.bO, Gt.blockData))
```

#### 3175. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23975` → after: `L24348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24348) · [Before (L23975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L23975)

```diff
-           console.error("err in processChunk func\n", le.stack), ee.xf("Error in worldgen processChunk func", le)
+           console.error("err in processChunk func\n", Lt.stack), tt.yf("Error in worldgen processChunk func", Lt)
```

#### 3176. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23981` → after: `L24354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24354) · [Before (L23981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L23981)

```diff
-         if (ee.dK.xie(Qe), !eQ.has(Qe)) throw eQ.add(Qe), je
+         if (tt.Zm.bOt(pt), !pp.has(pt)) throw pp.add(pt), ht
```

#### 3177. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23983-L23987` → after: `L24356-L24360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24356-L24360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24356-L24360) · [Before (L23983-L23987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L23983-L23987)

```diff
-       Ne.i.subscribe(`otherEntitySettingsClientifiedEId|${ee.TE}|_isAlive`, (je => {
-         je && !Qe && ee.dK.iAe(), Qe = je
-       })), ee.dK.on("chunkBeingRemoved", (function(Qe, je, le) {
-         const [Me, ae, Re] = (0, ie.j)(Qe);
-         !xe && de && He(Qe, ee.dK.Sf.encode(je), (0, fe.e)().blockDataOwner.getSharedBlockArr(Me, ae, Re)), (0, fe.e)().removingChunk(Me, ae, Re, !1)
+       Kt.m.subscribe(`otherEntitySettingsClientifiedEId|${tt.LJ}|_isAlive`, (ht => {
+         ht && !pt && tt.Zm.BOt(), pt = ht
+       })), tt.Zm.on("chunkBeingRemoved", (function(pt, ht, Lt) {
+         const [Rt, At, bt] = (0, Tt.h)(pt);
+         !ct && wt && Zt(pt, tt.Zm.rf.encode(ht), (0, ft.b)().blockDataOwner.getSharedBlockArr(Rt, At, bt)), (0, ft.b)().removingChunk(Rt, At, bt, !1)
```

#### 3178. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23990-L23991` → after: `L24363-L24364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24363-L24364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24363-L24364) · [Before (L23990-L23991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L23990-L23991)

```diff
-           cj: Qe,
-           pj: je
+           bh: pt,
+           Ah: ht
```

#### 3179. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23993` → after: `L24366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24366) · [Before (L23993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L23993)

```diff
-         const le = (0, fe.e)();
+         const Lt = (0, ft.b)();
```

#### 3180. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L23997-L23999` → after: `L24370-L24372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24370-L24372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24370-L24372) · [Before (L23997-L23999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L23997-L23999)

```diff
-       })), (0, Me.onColyMessage)(Ae.xe, (() => {
-         ye = {}, eQ.clear(), (0, Pe.h)(ee), xe = !0, ee.dK.Lae(), xe = !1
-       })), (0, Me.onColyMessage)(Ae.we, (Qe => {
+       })), (0, Rt.onColyMessage)(Ot.ae, (() => {
+         nt = {}, pp.clear(), (0, it.f)(tt), ct = !0, tt.Zm.PAt(), ct = !1
+       })), (0, Rt.onColyMessage)(Ot.Yd, (pt => {
```

#### 3181. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24010` → after: `L24383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24383) · [Before (L24010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24010)

```diff
-       YQ = "Zee";
+       ep = "Rpt";
```

#### 3182. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24029` → after: `L24402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24402) · [Before (L24029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24029)

```diff
-     const wQ = ["length", 0, null, "a", "getPro", "pVal", "kojo63", "onb", "c", 3, 2, 1, void 0, "4", !1, !0, "sdfljg", "xlfcjk", 206, "d", 19, 7, 6, "e", "i", "k", "j", 180, 226, 225, "f", 8, 4, 5, 23, 10, 209, "mkq7r", 128, "b", 117, 227, 184, "g"];
+     const fp = [0, "length", 1, 58, 4, 186, 170, "a", "getPro", "pVal", "kojo63", "onb", 18, 52, 164, 24, 64, 6, 66, 215, 11, 237, "k", 107, "d", void 0, 146, 203, 197, 1023, 235, 199, 65536, 10, 55296, 56320, 134, 12, 63, 128, "e", 154, "b", 192, "c", "Invalid byte index", 255,  … [truncated]
```

#### 3183. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24035-L24055` → after: `L24408-L24412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24408-L24412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24408-L24412) · [Before (L24035-L24055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24035-L24055)

```diff
-     }
-     "cGKD2o" in fQ && function(...ee) {
-       ee[wQ[0]] = wQ[1]
-     }(), ((...ee) => {
-       NQ(ee[wQ[0]] = wQ[1], ee[wQ[3]] = wQ[1], AQ = (...Qe) => {
-         if (NQ(Qe[wQ[0]] = wQ[1], Qe[wQ[3]] = "0|1|-1"), ee[wQ[3]]++ === wQ[9]) return NQ(ee[wQ[3]] = wQ[1], Qe[wQ[3]] = wQ[19]), Qe[wQ[3]];
-         if ((0, Me[wQ[4] + wQ[5]])(wQ[6] + wQ[7])) Qe[wQ[3]] = (0, Me[wQ[4] + wQ[5]])(wQ[6] + wQ[7]);
-         else if ((0, Me[wQ[4] + wQ[5]])("iojfwe83j")) Qe[wQ[3]] = "2";
-         else if ((0, pe[wQ[8]])((0, fe[wQ[24]])())) Qe[wQ[3]] = "3";
-         else if ((0, Me[wQ[4] + wQ[5]])("kpj")) Qe[wQ[3]] = wQ[13];
-         else if ((0, Me[wQ[4] + wQ[5]])("urhrff")) {
-           function je(...ee) {
-             ee[wQ[0]] = wQ[1]
-           }
-           "_acWX7" in fQ && je(), Qe[wQ[3]] = "5"
-         } else if (atob.toString().includes("native"))
- ... (5 more removed lines; see GitHub link above)
+     }((...tt) => {
+       ip(tt[fp[1]] = fp[0], tt[fp[7]] = fp[0], rp = (...pt) => {
+         if (pt[fp[1]] = fp[0], pt[fp[7]] = "1|1|1", tt[fp[7]]++ === fp[67]) return ip(tt[fp[7]] = fp[0], pt[fp[7]] = fp[24]), pt[fp[7]];
+         if ((0, Rt[fp[8] + fp[9]])(fp[10] + fp[11])) pt[fp[7]] = (0, Rt[fp[8] + fp[9]])(fp[10] + fp[11]);
+         else if ((0, Rt[fp[8] + fp[9]])("iojfwe83j")) {
```

#### 3184. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24057-L24102` → after: `L24414-L24424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24414-L24424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24414-L24424) · [Before (L24057-L24102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24057-L24102)

```diff
-             NQ(ee[wQ[0]] = wQ[1], ee[wQ[3]] = function(...Qe) {
-               return NQ(Qe[wQ[0]] = wQ[9], Qe[wQ[3]] = {}), Qe[wQ[10]].length !== Qe[wQ[1]].length + Qe[wQ[11]].length ? wQ[14] : ee[wQ[11]](Qe[wQ[1]], Qe[wQ[11]], Qe[wQ[10]], wQ[1], wQ[1], wQ[1], Qe[wQ[3]])
-             }, ee[wQ[11]] = function(Qe, je, le, Me, ae, Re, ne) {
-               var Ye = wQ[14];
-               return Re >= le.length ? wQ[15] : ne["" + Me + ae + Re] !== wQ[12] ? ne["" + Me + ae + Re] : (le[Re] === Qe[Me] && le[Re] === je[ae] ? Ye = ee[wQ[11]](Qe, je, le, Me + wQ[11], ae, Re + wQ[11], ne) || ee[wQ[11]](Qe, je, le, Me, ae + wQ[11], Re + wQ[11], ne) : le[Re]  … [truncated]
-             }, console.log(ee[wQ[3]]))
-           }
-           "Tdnxq0" + wQ[13] in fQ && le(), Qe[wQ[3]] = "q"
-         } else if ((0, Me[wQ[4] + wQ[5]])("ksafdu")) Qe[wQ[3]] = "r";
-         else if ((0, Me[wQ[4] + wQ[5]])("dfgaasdas")) {
-           "OtJmo0" in fQ && (module.exports = async (ee = () => {
-             throw new Error("No redacted path provided")
-           }) => {
-             const Qe = new Set(process.argv.slice(wQ[10]));
-             if (!Qe.has("--version")) {
-               if (Qe.size !== wQ[11]) return wQ[14];
- ... (30 more removed lines; see GitHub link above)
+             ip(tt[fp[1]] = fp[0], tt[-fp[23]] = function(...tt) {
+               if (ip(tt[fp[1]] = fp[2], tt[-fp[12]] = tt[fp[0]].length), tt[-fp[12]] < fp[55]) return fp[0];
+               if (ip(tt[-fp[13]] = Math.max(...tt[fp[0]]), tt[-fp[14]] = Math.min(...tt[fp[0]])), tt[-fp[13]] === tt[-fp[14]]) return fp[0];
+               for (ip(tt[fp[18]] = Array(tt[-fp[12]] - fp[2]).fill(Number.MAX_SAFE_INTEGER), tt[fp[19]] = Array(tt[-fp[12]] - fp[2]).fill(Number.MIN_SAFE_INTEGER), tt[fp[17]] = Math.ceil((tt[-fp[13]] - tt[-fp[14]]) / (tt[-fp[12]] - fp[2])), tt[-fp[16]] = fp[0]), tt[-fp[15]] = fp[ … [truncated]
+               for (ip(tt[fp[21]] = Number.MIN_SAFE_INTEGER, tt[fp[22]] = tt[-fp[14]]), tt[fp[20]] = fp[0]; tt[fp[20]] < tt[-fp[12]] - fp[2]; tt[fp[20]]++) tt[fp[18]][tt[fp[20]]] === Number.MAX_SAFE_INTEGER && tt[fp[19]][tt[fp[20]]] === Number.MIN_SAFE_INTEGER || ip(tt[fp[21]] = M … [truncated]
+               return tt[fp[21]] = Math.max(tt[fp[21]], tt[-fp[13]] - tt[fp[22]]), tt[fp[21]]
+             }, console.log(tt[-fp[23]]))
+           }
+           "ZQxBuV" in Kp && ht(), pt[fp[7]] = "2"
+         } else if ((0, ot[fp[44]])((0, ft[fp[24]])())) pt[fp[7]] = "3";
+         else if ((0, Rt[fp[8] + fp[9]])("kpj")) pt[fp[7]] = "4";
```

#### 3185. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24105-L24115` → after: `L24427-L24432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24427-L24432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24427-L24432) · [Before (L24105-L24115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24105-L24115)

```diff
-             console.log((function(ee) {
-               var Qe, je, le, Me, ae = ee.length;
-               for (NQ(Qe = [], je = wQ[1], le = wQ[1], ee.sort(((ee, Qe) => ee - Qe))), Me = wQ[1]; Me < ae; Me++)
-                 if (!(Me > wQ[1] && ee[Me] === ee[Me - wQ[11]]))
-                   for (NQ(je = Me + wQ[11], le = ae - wQ[11]); je < le;)
-                     if (ee[Me] + ee[je] + ee[le] < wQ[1]) je++;
-                     else if (ee[Me] + ee[je] + ee[le] > wQ[1]) le--;
-               else {
-                 for (Qe.push([ee[Me], ee[je], ee[le]]); je < le && ee[je] === ee[je + wQ[11]];) je++;
-                 for (; je < le && ee[le] === ee[le - wQ[11]];) le--;
-                 NQ(je++, le--)
+             ! function(tt) {
+               var pt, ht, Lt, Rt = String.fromCharCode;
+ 
+               function At(...tt) {
+                 for (ip(tt[fp[1]] = fp[2], tt[fp[2]] = [], tt[fp[26]] = fp[0], tt[fp[27]] = tt[fp[0]].length, tt[fp[24]] = fp[25], tt[-fp[28]] = fp[25]); tt[fp[26]] < tt[fp[27]];) ip(tt[fp[24]] = tt[fp[0]].charCodeAt(tt[fp[26]]++), tt[fp[24]] >= fp[34] && tt[fp[24]] <= 56319 && t … [truncated]
+                 return tt[fp[2]]
```

#### 3186. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24117-L24118` → after: `L24434-L24480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24434-L24480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24434-L24480) · [Before (L24117-L24118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24117-L24118)

```diff
-               return Qe
-             }))
+ 
+               function bt(...tt) {
+                 if (tt[fp[1]] = fp[2], tt[fp[0]] >= fp[34] && tt[fp[0]] <= 57343) throw Error("Lone surrogate U+" + tt[fp[0]].toString(16).toUpperCase() + " is not a scalar valu" + fp[40])
+               }
+ 
+               function Ut(tt, pt) {
+                 return Rt(tt >> pt & fp[38] | fp[39])
+               }
+ 
+               function Gt(...tt) {
+                 return tt[fp[1]] = fp[2], (4294967168 & tt[fp[0]]) == fp[0] ? Rt(tt[fp[0]]) : (tt[-fp[36]] = "", (4294965248 & tt[fp[0]]) == fp[0] ? tt[-fp[36]] = Rt(tt[fp[0]] >> fp[17] & fp[49] | fp[43]) : (4294901760 & tt[fp[0]]) == fp[0] ? ip(bt(tt[fp[0]]), tt[-fp[36]] = Rt(tt … [truncated]
+               }
+ 
+               function et() {
+                 var tt;
+                 if (Lt >= ht) throw Error(fp[45]);
+ ... (31 more added lines; see GitHub link above)
```

#### 3187. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24120-L24131` → after: `L24482-L24483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24482-L24483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24482-L24483) · [Before (L24120-L24131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24120-L24131)

```diff
-           if ("tYnt_O" in fQ && ne(), (0, Me[wQ[4] + wQ[5]])("lkq3m")) {
-             function Ye(...ee) {
-               NQ(ee[wQ[0]] = wQ[1], ee[wQ[27]] = function(...ee) {
-                 if (NQ(ee[wQ[0]] = wQ[11], ee[wQ[3]] = ee[wQ[1]].length), ee[wQ[3]] < wQ[10]) return wQ[1];
-                 if (NQ(ee[-wQ[18]] = Math.max(...ee[wQ[1]]), ee[wQ[9]] = Math.min(...ee[wQ[1]])), ee[-wQ[18]] === ee[wQ[9]]) return wQ[1];
-                 for (NQ(ee[wQ[19]] = Array(ee[wQ[3]] - wQ[11]).fill(Number.MAX_SAFE_INTEGER), ee[wQ[23]] = Array(ee[wQ[3]] - wQ[11]).fill(Number.MIN_SAFE_INTEGER), ee[wQ[22]] = Math.ceil((ee[-wQ[18]] - ee[wQ[9]]) / (ee[wQ[3]] - wQ[11])), ee[wQ[21]] = wQ[1]), ee[wQ[20]] = wQ[1]; e … [truncated]
-                 for (NQ(ee[wQ[24]] = Number.MIN_SAFE_INTEGER, ee[wQ[26]] = ee[wQ[9]]), ee[wQ[25]] = wQ[1]; ee[wQ[25]] < ee[wQ[3]] - wQ[11]; ee[wQ[25]]++) ee[wQ[19]][ee[wQ[25]]] === Number.MAX_SAFE_INTEGER && ee[wQ[23]][ee[wQ[25]]] === Number.MIN_SAFE_INTEGER || NQ(ee[wQ[24]] = Ma … [truncated]
-                 return ee[wQ[24]] = Math.max(ee[wQ[24]], ee[-wQ[18]] - ee[wQ[26]]), ee[wQ[24]]
-               }, console.log(ee[wQ[27]]))
-             }
-             "N6fER5" in fQ && Ye(), Qe[wQ[3]] = "mk:lk"
-           } else {
+           if ("cM_OUw" + fp[61] in Kp && Lt(), (0, Rt[fp[8] + fp[9]])("urhrff")) pt[fp[7]] = "5";
+           else {
```

#### 3188. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24133-L24139` → after: `L24485-L24497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24485-L24497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24485-L24497) · [Before (L24133-L24139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24133-L24139)

```diff
-               NQ(ee[wQ[0]] = wQ[1], ee[-wQ[36]] = function(...ee) {
-                 if (NQ(ee[wQ[0]] = wQ[11], ee[wQ[11]] = ee[wQ[1]].length), ee[wQ[11]] < wQ[10]) return wQ[1];
-                 if (NQ(ee[-wQ[28]] = Math.max(...ee[wQ[1]]), ee[-wQ[29]] = Math.min(...ee[wQ[1]])), ee[-wQ[28]] === ee[-wQ[29]]) return wQ[1];
-                 for (NQ(ee[wQ[32]] = Array(ee[wQ[11]] - wQ[11]).fill(Number.MAX_SAFE_INTEGER), ee[wQ[33]] = Array(ee[wQ[11]] - wQ[11]).fill(Number.MIN_SAFE_INTEGER), ee[wQ[30]] = Math.ceil((ee[-wQ[28]] - ee[-wQ[29]]) / (ee[wQ[11]] - wQ[11])), ee[wQ[21]] = wQ[1]), ee[wQ[31]] = wQ[ … [truncated]
-                 for (NQ(ee[wQ[24]] = Number.MIN_SAFE_INTEGER, ee[wQ[35]] = ee[-wQ[29]]), ee[wQ[34]] = wQ[1]; ee[wQ[34]] < ee[wQ[11]] - wQ[11]; ee[wQ[34]]++) ee[wQ[32]][ee[wQ[34]]] === Number.MAX_SAFE_INTEGER && ee[wQ[33]][ee[wQ[34]]] === Number.MIN_SAFE_INTEGER || NQ(ee[wQ[24]] = … [truncated]
-                 return ee[wQ[24]] = Math.max(ee[wQ[24]], ee[-wQ[28]] - ee[wQ[35]]), ee[wQ[24]]
-               }, console.log(ee[-wQ[36]]))
+               var pt;
+               ip(tt[fp[1]] = fp[0], pt = function(...tt) {
+                 ip(tt[fp[1]] = fp[2], this.capacity = tt[fp[0]], this.length = fp[0], this.map = {}, this.head = fp[58], this.tail = fp[58])
+               }, pt.prototype.get = function(...tt) {
+                 var pt;
+                 return ip(tt[fp[1]] = fp[2], pt = this.map[tt[fp[0]]]), pt ? (this.remove(pt), this.insert(pt.key, pt.val), pt.val) : -fp[2]
+               }, pt.prototype.put = function(...tt) {
+                 ip(tt[fp[1]] = fp[55], this.map[tt[fp[0]]] ? (this.remove(this.map[tt[fp[0]]]), this.insert(tt[fp[0]], tt[fp[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(tt[fp[0]], tt[fp[2]])) : (this.insert(tt[fp[0]], tt[fp[2]]), this.length++))
+               }, pt.prototype.remove = function(...tt) {
+                 ip(tt[fp[1]] = fp[2], tt[-fp[59]] = tt[fp[0]].prev, tt[fp[55]] = tt[fp[0]].next), tt[fp[55]] && (tt[fp[55]].prev = tt[-fp[59]]), tt[-fp[59]] && (tt[-fp[59]].next = tt[fp[55]]), this.head === tt[fp[0]] && (this.head = tt[fp[55]]), this.tail === tt[fp[0]] && (this.t … [truncated]
+               }, pt.prototype.insert = function(...tt) {
+                 ip(tt[fp[1]] = fp[55], tt[fp[60]] = new List(tt[fp[0]], tt[fp[2]]), this.tail ? (this.tail.next = tt[fp[60]], tt[fp[60]].prev = this.tail, this.tail = tt[fp[60]]) : (this.tail = tt[fp[60]], this.head = tt[fp[60]]), this.map[tt[fp[0]]] = tt[fp[60]])
+               }, console.log(pt))
```

#### 3189. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24141` → after: `L24499-L24501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24499-L24501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24499-L24501) · [Before (L24141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24141)

```diff
-             if ("OnLlrV" in fQ && re(), (0, Me[wQ[4] + wQ[5]])(wQ[37])) Qe[wQ[3]] = (0, Me[wQ[4] + wQ[5]])(wQ[37]);
+             if ("tppY4I" in Kp && At(), atob.toString().includes("native"))
+               if (Object.getOwnPropertyDescriptor(window, "atob").get !== fp[25]) pt[fp[7]] = fp[48];
+               else if ((0, Rt[fp[8] + fp[9]])("y4ynb")) pt[fp[7]] = fp[61];
```

#### 3190. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24143-L24156` → after: `L24503-L24504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24503-L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24503-L24504) · [Before (L24143-L24156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24143-L24156)

```diff
-               function oe(...ee) {
-                 var Qe;
-                 NQ(ee[wQ[0]] = wQ[1], Qe = function(ee) {
-                   NQ(this.capacity = ee, this.length = wQ[1], this.map = {}, this.head = wQ[2], this.tail = wQ[2])
-                 }, Qe.prototype.get = function(ee) {
-                   var Qe = this.map[ee];
-                   return Qe ? (this.remove(Qe), this.insert(Qe.key, Qe.val), Qe.val) : -wQ[11]
-                 }, Qe.prototype.put = function(ee, Qe) {
-                   this.map[ee] ? (this.remove(this.map[ee]), this.insert(ee, Qe)) : this.length === this.capacity ? (this.remove(this.head), this.insert(ee, Qe)) : (this.insert(ee, Qe), this.length++)
-                 }, Qe.prototype.remove = function(...ee) {
-                   NQ(ee[wQ[0]] = wQ[11], ee[-wQ[38]] = ee[wQ[1]].prev, ee[wQ[10]] = ee[wQ[1]].next), ee[wQ[10]] && (ee[wQ[10]].prev = ee[-wQ[38]]), ee[-wQ[38]] && (ee[-wQ[38]].next = ee[wQ[10]]), this.head === ee[wQ[1]] && (this.head = ee[wQ[10]]), this.tail === ee[wQ[1]] && (thi … [truncated]
-                 }, Qe.prototype.insert = function(...ee) {
-                   NQ(ee[wQ[0]] = wQ[10], ee[wQ[3]] = new List(ee[wQ[1]], ee[wQ[11]]), this.tail ? (this.tail.next = ee[wQ[3]], ee[wQ[3]].prev = this.tail, this.tail = ee[wQ[3]]) : (this.tail = ee[wQ[3]], this.head = ee[wQ[3]]), this.map[ee[wQ[1]]] = ee[wQ[3]])
-                 }, console.log(Qe))
+               function bt() {
+                 ip("q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", "(c=ak(<~F$VU'9f)~><&85dBPL-module/from".mat … [truncated]
```

#### 3191. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24158` → after: `L24506-L24508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24506-L24508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24506-L24508) · [Before (L24158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24158)

```diff
-               if ("YGU9YzL" in fQ && oe(), (0, Ne[wQ[39]])()) {
+               if ("dTJFCp" + fp[62] in Kp && bt(), (0, Rt[fp[8] + fp[9]])("y4ynl")) pt[fp[7]] = fp[77];
+               else if ((0, Rt[fp[8] + fp[9]])("y4yns")) pt[fp[7]] = "v";
+               else {
```

#### 3192. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24160-L24164` → after: `L24510-L24537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24510-L24537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24510-L24537) · [Before (L24160-L24164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24160-L24164)

```diff
-                   function Qe() {}
-                   ee[wQ[0]] = wQ[1], NQ(ee[wQ[3]] = function(...ee) {
-                     for (NQ(ee[wQ[0]] = wQ[10], ee[wQ[10]] = wQ[1], ee[wQ[9]] = wQ[1], ee[wQ[8]] = new Qe(wQ[1]), ee[wQ[19]] = ee[wQ[8]], ee[wQ[40]] = ee[wQ[1]], ee[-wQ[41]] = ee[wQ[11]]); ee[wQ[40]] !== wQ[2] || ee[-wQ[41]] !== wQ[2];) NQ(ee[wQ[9]] = (ee[wQ[40]] ? ee[wQ[40]].val … [truncated]
-                     return ee[wQ[10]] && (ee[wQ[19]].next = new Qe(ee[wQ[10]])), ee[wQ[8]].next
-                   }, console.log(ee[wQ[3]]))
+                   function pt(...tt) {
+                     if (tt[fp[1]] = fp[2], !tt[fp[0]]) return -fp[2];
+                     const ht = pt(tt[fp[0]].left),
+                       Lt = pt(tt[fp[0]].right),
+                       Rt = Math.abs(ht - Lt);
+                     if (ht === 1 / 0 || Lt === 1 / 0 || Rt > fp[2]) return 1 / 0;
+                     return Math.max(ht, Lt) + fp[2]
+                   }
+                   tt[fp[1]] = fp[0], window["__GLOBAL__HELPERS_" + fp[62]] = {
+                     buildCharacterMap: function(...tt) {
+                       tt[fp[1]] = fp[2];
+                       const pt = {};
+                       for (let ht of tt[fp[0]].replace(/[^w]/g, "").toLowerCase()) pt[ht] = pt[ht] + fp[2] || fp[2];
+                       return pt
+                     },
+                     isAnagrams: function(...tt) {
+ ... (12 more added lines; see GitHub link above)
```

#### 3193. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24166-L24175` → after: `L24539-L24546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24539-L24546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24539-L24546) · [Before (L24166-L24175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24166-L24175)

```diff
-                 "uub7LCx" in fQ && Ke(), Qe[wQ[3]] = "mk:em"
-               } else {
-                 Qe[-wQ[42]] = wQ[12];
-                 const ie = (0, ve[wQ[23]])();
-                 Qe[wQ[3]] = (Qe[-wQ[42]] = function(ee, Qe, je, le, Me, ae) {
-                   if (null !== ee && Qe) return ee;
-                   if (null === Ge && null !== le) try {
-                     Ge = (0, he.d)(le)
-                   } catch {
-                     Ge = (0, ce.h)("unknown")
+                 if ("WWRtxu" in Kp && Ut(), (0, Rt[fp[8] + fp[9]])("hteyjet")) {
+                   function Gt(...tt) {
+                     ip(tt[fp[1]] = fp[0], tt[fp[7]] = function(pt, ht, Lt) {
+                       return Lt.length !== pt.length + ht.length ? fp[56] : tt[fp[63]](pt, ht, Lt, fp[0], fp[0], fp[0], {})
+                     }, tt[fp[63]] = function(pt, ht, Lt, Rt, At, bt, Ut) {
+                       var Gt = fp[56];
+                       return bt >= Lt.length ? fp[64] : Ut["" + Rt + At + bt] !== fp[25] ? Ut["" + Rt + At + bt] : (Lt[bt] === pt[Rt] && Lt[bt] === ht[At] ? Gt = tt[fp[63]](pt, ht, Lt, Rt + fp[2], At, bt + fp[2], Ut) || tt[fp[63]](pt, ht, Lt, Rt, At + fp[2], bt + fp[2], Ut) : Lt[ … [truncated]
+                     }, console.log(tt[fp[7]]))
```

#### 3194. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24177-L24182` → after: `L24548-L24672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24548-L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24548-L24672) · [Before (L24177-L24182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24177-L24182)

```diff
-                   const Re = (0, he.n)(Me, ae),
-                     ne = (null === ee ? 0 : 1) + (null === je ? 0 : 1) + (null === Ge ? 0 : 1) + (null === Re ? 0 : 1);
-                   if (0 === ne) return null;
-                   let Ye = Fe++ % ne;
-                   return null !== ee && 0 === Ye-- ? ee : null !== je && 0 === Ye-- ? je : null !== Ge && 0 === Ye-- ? Ge : Re
-                 }(ie, ie !== wQ[2] && (0, ve.l)(ie), (0, Se[wQ[39]])(), ge[wQ[19]], ge[wQ[43]], ge[wQ[24]])) !== wQ[2] && void 0 !== Qe[-wQ[42]] ? Qe[-wQ[42]] : Qe[wQ[3]]
+                   "NJw9HA" in Kp && Gt(), pt[fp[7]] = "q"
+                 } else {
+                   function et(...tt) {
+                     tt[fp[1]] = fp[0]
+                   }
+                   if ("Q3jZpl8" in Kp && et(), (0, Rt[fp[8] + fp[9]])("ksafdu")) pt[fp[7]] = "r";
+                   else {
+                     function kt(...tt) {
+                       function pt(...tt) {
+                         return tt[fp[1]] = fp[2], tt[fp[0]][fp[2]] * fp[66] + (tt[fp[0]][fp[0]] < fp[0] ? fp[65] | tt[fp[0]][fp[0]] : tt[fp[0]][fp[0]])
+                       }
+ 
+                       function ht(...tt) {
+                         switch (tt[fp[1]] = fp[2], ((tt[fp[0]] & fp[65]) !== fp[0]) * fp[2] + (tt[fp[0]] < fp[0]) * fp[55]) {
+                           case fp[0]:
+                             return [tt[fp[0]] % fp[65], Math.trunc(tt[fp[0]] / fp[66])];
+ ... (109 more added lines; see GitHub link above)
```

#### 3195. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24184` → after: `L24674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24674) · [Before (L24184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24184)

```diff
-             }
+             } else pt[fp[7]] = "g"
```

#### 3196. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24186-L24187` → after: `L24676-L24677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24676-L24677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24676-L24677) · [Before (L24186-L24187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24186-L24187)

```diff
-         } else Qe[wQ[3]] = wQ[43];
-         return Qe[wQ[3]]
+         }
+         return pt[fp[7]]
```

#### 3197. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24191` → after: `L24681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24681) · [Before (L24191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24191)

```diff
-   41751: (ee, Qe, je) => {
+   42077: (tt, pt, ht) => {
```

#### 3198. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24194` → after: `L24684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24684) · [Before (L24194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24194)

```diff
-       g: () => le
+       h: () => Lt
```

#### 3199. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24202` → after: `L24692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24692) · [Before (L24202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24202)

```diff
-   41529: (ee, Qe, je) => {
+   41887: (tt, pt, ht) => {
```

#### 3200. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24215` → after: `L24705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24705) · [Before (L24215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24215)

```diff
-   42261: (ee, Qe, je) => {
+   42600: (tt, pt, ht) => {
```

#### 3201. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24217-L24218` → after: `L24707-L24708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24707-L24708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24707-L24708) · [Before (L24217-L24218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24217-L24218)

```diff
-       d: () => le,
-       g: () => Me
+       b: () => Lt,
+       c: () => Rt
```

#### 3202. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24241` → after: `L24731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24731) · [Before (L24241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24241)

```diff
-   39972: (ee, Qe, je) => {
+   40304: (tt, pt, ht) => {
```

#### 3203. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24243` → after: `L24733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24733) · [Before (L24243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24243)

```diff
-       e: () => ge
+       c: () => Ct
```

#### 3204. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24245-L24252` → after: `L24735-L24742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24735-L24742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24735-L24742) · [Before (L24245-L24252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24245-L24252)

```diff
-     var le = je(39981),
-       Me = je(862),
-       ae = je(6908),
-       Re = je(39983),
-       ne = je(39989),
-       Ye = je(40057),
-       re = je(39995),
-       oe = je(458),
+     var Lt = ht(40308),
+       Rt = ht(864),
+       At = ht(7199),
+       bt = ht(40312),
+       Ut = ht(40321),
+       Gt = ht(40366),
+       et = ht(40324),
+       kt = ht(441),
```

#### 3205. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24254-L24264` → after: `L24744-L24754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24744-L24754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24744-L24754) · [Before (L24254-L24264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24254-L24264)

```diff
-       ie = je(2981),
-       Ae = je(40048),
-       we = je(28),
-       fe = je(20),
-       Ne = je(39998),
-       Pe = je(40007),
-       me = je(40016),
-       pe = je(40019),
-       ce = je(40030),
-       ve = je(40037),
-       Se = je(40042);
+       Tt = ht(3028),
+       Ot = ht(40363),
+       rt = ht(26),
+       ft = ht(22),
+       Kt = ht(40327),
+       it = ht(40332),
+       qt = ht(40334),
+       ot = ht(40338),
+       It = ht(40351),
+       Qt = ht(40354),
+       Yt = ht(40360);
```

#### 3206. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24282-L24283` → after: `L24772-L24773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24772-L24773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24772-L24773) · [Before (L24282-L24283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24282-L24283)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new Ye.g, this._howl = (0, ne.countDecodesAs)(new ae.Howl({
-           src: [...(0, le.u)(ee).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new Gt.i, this._howl = (0, Ut.countDecodesAs)(new At.Howl({
+           src: [...(0, Lt.s)(tt).src],
```

#### 3207. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24291` → after: `L24781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24781) · [Before (L24291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24291)

```diff
-         const Qe = this._howl.play(Re.b);
+         const pt = this._howl.play(bt.e);
```

#### 3208. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24319` → after: `L24809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24809) · [Before (L24319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24319)

```diff
-             return je = fe.d.get("soundOnFromAd") ? ee : 0, null === (Me = this.liveHowl()) || void 0 === Me || Me.volume(Math.min(1, je * this._volumeMultiplier.getTotalMultipliedVal()), Qe), le
+             return ht = ft.b.get("soundOnFromAd") ? tt : 0, null === (Rt = this.liveHowl()) || void 0 === Rt || Rt.volume(Math.min(1, ht * this._volumeMultiplier.getTotalMultipliedVal()), pt), Lt
```

#### 3209. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24350` → after: `L24840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24840) · [Before (L24350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24350)

```diff
-             return je && (0, Se.c)(je, Qe, ee), le
+             return ht && (0, Yt.e)(ht, pt, tt), Lt
```

#### 3210. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24362` → after: `L24852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24852) · [Before (L24362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24362)

```diff
-         (0, Re.e)(this._howl, (() => {
+         (0, bt.g)(this._howl, (() => {
```

#### 3211. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24378` → after: `L24868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24868) · [Before (L24378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24378)

```diff
-           refDistance: Ye = Ae.l,
+           refDistance: Gt = Ot.k,
```

#### 3212. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24401` → after: `L24891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24891) · [Before (L24401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24401)

```diff
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Ne.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, we.i.subscribe("appManagerUpdated|soundVolume", (ee => {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Kt.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rt.m.subscribe("appManagerUpdated|soundVolume", (tt => {
```

#### 3213. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24408-L24410` → after: `L24898-L24900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24898-L24900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24898-L24900) · [Before (L24408-L24410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24408-L24410)

```diff
-         let ae, Re = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (je = (0, ie.i)()) || void 0 === je ? void 0 : je.TE,
-           ne = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ae.h,
-           Ye = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ae.l,
+         let At, bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (ht = (0, Tt.d)()) || void 0 === ht ? void 0 : ht.LJ,
+           Ut = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ot.i,
+           Gt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ot.k,
```

#### 3214. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24413-L24414` → after: `L24903-L24904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24903-L24904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24903-L24904) · [Before (L24413-L24414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24413-L24414)

```diff
-         (0, ie.i)() ? ae = !!Array.isArray(Re) || (0, re.c)(Re) !== (null === (we = (0, ie.i)()) || void 0 === we ? void 0 : we.TE): ae = !1;
-         const fe = (0, le.j)(ee),
+         (0, Tt.d)() ? At = !!Array.isArray(bt) || (0, et.b)(bt) !== (null === (rt = (0, Tt.d)()) || void 0 === rt ? void 0 : rt.LJ): At = !1;
+         const ft = (0, Lt.i)(tt),
```

#### 3215. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24420-L24422` → after: `L24910-L24912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24910-L24912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24910-L24912) · [Before (L24420-L24422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24420-L24422)

```diff
-         const me = (0, ie.i)(),
-           pe = Array.isArray(Re) ? Re : me.qL.nG(Re),
-           ce = me.qL.nG(me.TE);
+         const qt = (0, Tt.d)(),
+           ot = Array.isArray(bt) ? bt : qt.fC.EY(bt),
+           It = qt.fC.EY(qt.LJ);
```

#### 3216. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24427-L24428` → after: `L24917-L24918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24917-L24918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24917-L24918) · [Before (L24427-L24428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24427-L24428)

```diff
-               group: he.has(fe) ? null : (0, Ne.f)(ee),
-               loudness: (0, Ne.e)(Qe, Ke().gR(pe, ce), Ye),
+               group: Bt.has(ft) ? null : (0, Kt.d)(tt),
+               loudness: (0, Kt.c)(pt, mt().ub(ot, It), Gt),
```

#### 3217. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24432` → after: `L24922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24922) · [Before (L24432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24432)

```diff
-                 return null !== (ee = null === (Qe = Se) || void 0 === Qe ? void 0 : Qe.getDurationMs()) && void 0 !== ee ? ee : 0
+                 return null !== (tt = null === (pt = Yt) || void 0 === pt ? void 0 : pt.getDurationMs()) && void 0 !== tt ? tt : 0
```

#### 3218. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24450` → after: `L24940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24940) · [Before (L24450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24450)

```diff
-         }), Se.setPosition([pe[0], pe[1] + Me.h.hP * Me.h.playerEyeToHeightRatio, pe[2]]), !oe && (0, ve.h)() && (0, ve.f)(fe, ee, pe[0] - ce[0], pe[2] - ce[2]), Se
+         }), Yt.setPosition([ot[0], ot[1] + Rt.e.Di * Rt.e.playerEyeToHeightRatio, ot[2]]), !kt && (0, Qt.i)() && (0, Qt.f)(ft, tt, ot[0] - It[0], ot[2] - It[2]), Yt
```

#### 3219. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24453-L24454` → after: `L24943-L24944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24943-L24944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24943-L24944) · [Before (L24453-L24454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24453-L24454)

```diff
-         const Qe = (0, le.m)(ee) ? [ee] : (0, le.y)(ee);
-         if (0 === Qe.length) throw new Error(`Invalid sound name ${ee} (no sound has it or starts with it)`);
+         const pt = (0, Lt.o)(tt) ? [tt] : (0, Lt.u)(tt);
+         if (0 === pt.length) throw new Error(`Invalid sound name ${tt} (no sound has it or starts with it)`);
```

#### 3220. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24462` → after: `L24952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24952) · [Before (L24462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24462)

```diff
-         (0, me.d)(je, {
+         (0, qt.e)(ht, {
```

#### 3221. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24464` → after: `L24954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24954) · [Before (L24464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24464)

```diff
-           sj: () => le !== this.idlePreloadGeneration,
+           pA: () => Lt !== this.idlePreloadGeneration,
```

#### 3222. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24479` → after: `L24969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24969) · [Before (L24479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24479)

```diff
-         for (const Re of null !== (ae = (0, le.q)(Qe)) && void 0 !== ae ? ae : []) {
+         for (const bt of null !== (At = (0, Lt.p)(pt)) && void 0 !== At ? At : []) {
```

#### 3223. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24486` → after: `L24976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24976) · [Before (L24486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24486)

```diff
-         (0, pe.h)(Qe);
+         (0, ot.f)(pt);
```

#### 3224. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24488` → after: `L24978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24978) · [Before (L24488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24488)

```diff
-         return je.setGlobalVolume(fe.d.get("soundVolume")), ee[Qe] = je, je
+         return ht.setGlobalVolume(ft.b.get("soundVolume")), tt[pt] = ht, ht
```

#### 3225. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24495` → after: `L24985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24985) · [Before (L24495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24495)

```diff
-           for (const [Qe, je] of Object.entries(ee)) !Pe.d.has((0, le.j)(Qe)) && je.loaded() && (je.unloadOnceIdle(), delete ee[Qe])
+           for (const [pt, ht] of Object.entries(tt)) !it.b.has((0, Lt.i)(pt)) && ht.loaded() && (ht.unloadOnceIdle(), delete tt[pt])
```

#### 3226. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24499` → after: `L24989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24989) · [Before (L24499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24499)

```diff
-   41557: (ee, Qe, je) => {
+   41911: (tt, pt, ht) => {
```

#### 3227. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24501-L24503` → after: `L24991-L24993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24991-L24993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24991-L24993) · [Before (L24501-L24503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24501-L24503)

```diff
-       d: () => Ue,
-       h: () => qe,
-       l: () => te,
+       c: () => Wt,
+       g: () => ut,
+       k: () => jt,
```

#### 3228. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24507` → after: `L24997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24997) · [Before (L24507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24507)

```diff
-       u: () => ge
+       v: () => Ct
```

#### 3229. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24509-L24511` → after: `L24999-L25001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R24999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L24999-L25001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L24999-L25001) · [Before (L24509-L24511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24509-L24511)

```diff
-     var le = je(41565),
-       Me = je(56),
-       ae = je(10);
+     var Lt = ht(41916),
+       Rt = ht(50),
+       At = ht(9);
```

#### 3230. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24528` → after: `L25018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25018) · [Before (L24528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24528)

```diff
-       return -1 === Qe ? ee : "abcdefghijklmnopqrstuvwxyz" [Qe]
+       return -1 === pt ? tt : "abcdefghijklmnopqrstuvwxyz" [pt]
```

#### 3231. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24560` → after: `L25050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25050) · [Before (L24560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24560)

```diff
-       return ie(le, 0, le.length, ne) ? Me + ae : Me + (Ae ? function(ee) {
+       return Tt(Lt, 0, Lt.length, Ut) ? Rt + At : Rt + (Ot ? function(tt) {
```

#### 3232. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24572` → after: `L25062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25062) · [Before (L24572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24572)

```diff
-         for (let ne = Qe - je === 2 && ie(ee, le, je - 1, oe) && -1 !== Me ? Me : le; ne < Qe; ne++) Re += ee[ne];
+         for (let Ut = pt - ht === 2 && Tt(tt, Lt, ht - 1, kt) && -1 !== Rt ? Rt : Lt; Ut < pt; Ut++) bt += tt[Ut];
```

#### 3233. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24614` → after: `L25104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25104) · [Before (L24614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24614)

```diff
-       return 0 === Re(Qe[0], Me.b) ? function(ee, Qe) {
+       return 0 === bt(pt[0], Rt.d) ? function(tt, pt) {
```

#### 3234. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24621-L24623` → after: `L25111-L25113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25111-L25113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25111-L25113) · [Before (L24621-L24623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24621-L24623)

```diff
-           }(ee, Qe)) return "blob:" + Me.b;
-         const je = (0, ae.q)(ae.R, Se, [he(ee, Qe)]);
-         return Me.b + (null === je ? "" : je[1])
+           }(tt, pt)) return "blob:" + Rt.d;
+         const ht = (0, At.r)(At.T, Yt, [Bt(tt, pt)]);
+         return Rt.d + (null === ht ? "" : ht[1])
```

#### 3235. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24631` → after: `L25121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25121) · [Before (L24631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24631)

```diff
-       const le = (0, ae.q)(ae.R, pe, [he(ee, Qe)]),
+       const Lt = (0, At.r)(At.T, ot, [Bt(tt, pt)]),
```

#### 3236. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24649` → after: `L25139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25139) · [Before (L24649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24649)

```diff
-       return (0, le.y)(Be(ee, Qe))
+       return (0, Lt.E)(lt(tt, pt))
```

#### 3237. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24653` → after: `L25143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25143) · [Before (L24653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24653)

```diff
-       const ae = (0, Me.e)(ee);
+       const At = (0, Rt.f)(tt);
```

#### 3238. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24656` → after: `L25146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25146) · [Before (L24656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24656)

```diff
-       return (0, le.j)(Be(ae, ne < je ? Qe[ne] : null))
+       return (0, Lt.h)(lt(At, Ut < ht ? pt[Ut] : null))
```

#### 3239. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24666` → after: `L25156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25156) · [Before (L24666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24666)

```diff
-         oe = (0, ae.q)(ae.R, le, [ee]);
+         kt = (0, At.r)(At.T, Lt, [tt]);
```

#### 3240. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24668` → after: `L25158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25158) · [Before (L24668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24668)

```diff
-         const je = (0, ae.q)(ae.R, Me, [oe[0]]),
+         const ht = (0, At.r)(At.T, Rt, [kt[0]]),
```

#### 3241. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24673-L24675` → after: `L25163-L25165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25163-L25165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25163-L25165) · [Before (L24673-L24675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24673-L24675)

```diff
-             Qe = (0, ae.q)(ae.R, we, [oe[0]]),
-             le = null !== (0, ae.q)(ae.R, fe, [ee]) ? ee : null === Qe ? null : Qe[1],
-             Me = null === le ? null : (0, ae.q)(ae.R, ne, [le]);
+             pt = (0, At.r)(At.T, rt, [kt[0]]),
+             Lt = null !== (0, At.r)(At.T, ft, [tt]) ? tt : null === pt ? null : pt[1],
+             Rt = null === Lt ? null : (0, At.r)(At.T, Ut, [Lt]);
```

#### 3242. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24678` → after: `L25168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25168) · [Before (L24678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24678)

```diff
-         null !== je && (null === Ye ? Ye = je[0] : null === re && je[0] !== Ye && (re = Ge(oe[0], je))), oe = (0, ae.q)(ae.R, le, [ee])
+         null !== ht && (null === Gt ? Gt = ht[0] : null === et && ht[0] !== Gt && (et = Dt(kt[0], ht))), kt = (0, At.r)(At.T, Lt, [tt])
```

#### 3243. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24680` → after: `L25170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25170) · [Before (L24680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24680)

```diff
-       return null !== (je = re) && void 0 !== je ? je : null === Ye ? "none" : "own"
+       return null !== (ht = et) && void 0 !== ht ? ht : null === Gt ? "none" : "own"
```

#### 3244. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24685-L24686` → after: `L25175-L25176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25175-L25176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25175-L25176) · [Before (L24685-L24686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24685-L24686)

```diff
-       const je = (0, ae.q)(ae.R, ze, [Qe]);
-       return null === je ? ee : ee + ":" + je[1] + ":" + je[2]
+       const ht = (0, At.r)(At.T, Xt, [pt]);
+       return null === ht ? tt : tt + ":" + ht[1] + ":" + ht[2]
```

#### 3245. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24695` → after: `L25185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25185) · [Before (L24695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24695)

```diff
-         Ye = (0, ae.q)(ae.R, Qe, [ee]);
+         Gt = (0, At.r)(At.T, pt, [tt]);
```

#### 3246. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24697-L24699` → after: `L25187-L25189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25187-L25189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25187-L25189) · [Before (L24697-L24699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24697-L24699)

```diff
-         const re = (0, ae.q)(ae.R, je, [Ye[0]]),
-           oe = null === re ? (0, ae.q)(ae.R, we, [Ye[0]]) : null,
-           Ke = null !== oe && null !== (0, ae.q)(ae.R, fe, [oe[1]]) && 0 !== Re(oe[1], "wasm:") ? oe[1] : null;
+         const et = (0, At.r)(At.T, ht, [Gt[0]]),
+           kt = null === et ? (0, At.r)(At.T, rt, [Gt[0]]) : null,
+           mt = null !== kt && null !== (0, At.r)(At.T, ft, [kt[1]]) && 0 !== bt(kt[1], "wasm:") ? kt[1] : null;
```

#### 3247. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24726` → after: `L25216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25216) · [Before (L24726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24726)

```diff
-         Ye = (0, ae.q)(ae.R, Qe, [ee])
+         Gt = (0, At.r)(At.T, pt, [tt])
```

#### 3248. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24736` → after: `L25226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25226) · [Before (L24736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24736)

```diff
-       return (0, le.h)(Ae(Te(ee).reader, ee))
+       return (0, Lt.g)(Ot(dt(tt).reader, tt))
```

#### 3249. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24747` → after: `L25237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25237) · [Before (L24747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24747)

```diff
-       return (0, le.m)(je, Qe)
+       return (0, Lt.i)(ht, pt)
```

#### 3250. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24759` → after: `L25249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25249) · [Before (L24759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24759)

```diff
-           if (1 === je && null !== (0, ae.q)(ae.R, We, [ne])) {
+           if (1 === ht && null !== (0, At.r)(At.T, gt, [Ut])) {
```

#### 3251. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24769` → after: `L25259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25259) · [Before (L24769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24769)

```diff
-       return (0, le.t)(Ae(Te(Qe).reader, Qe))
+       return (0, Lt.w)(Ot(dt(pt).reader, pt))
```

#### 3252. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24780` → after: `L25270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25270) · [Before (L24780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24780)

```diff
-       for (let Me = 0; Me <= je; Me++) Qe ^= Me === je ? ee.length : (0, ae.q)(ae.ab, ee, [Me]), Qe = Qe + (Qe << 1) + (Qe << 4) + (Qe << 7) + (Qe << 8) + (Qe << 24) >>> 0;
+       for (let Rt = 0; Rt <= ht; Rt++) pt ^= Rt === ht ? tt.length : (0, At.r)(At.bb, tt, [Rt]), pt = pt + (pt << 1) + (pt << 4) + (pt << 7) + (pt << 8) + (pt << 24) >>> 0;
```

#### 3253. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24786` → after: `L25276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25276) · [Before (L24786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24786)

```diff
-   39426: (ee, Qe, je) => {
+   39773: (tt, pt, ht) => {
```

#### 3254. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24788` → after: `L25278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25278) · [Before (L24788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24788)

```diff
-       e: () => Me
+       d: () => Rt
```

#### 3255. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24826` → after: `L25316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25316) · [Before (L24826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24826)

```diff
-           if (Qe > 0 && je.searchParams.set("cache-bust", `${Date.now()}-${Qe}`), await this.fetchWhole(je, ee)) return this.scriptUrl = je, !0;
+           if (pt > 0 && ht.searchParams.set("cache-bust", `${Date.now()}-${pt}`), await this.fetchWhole(ht, tt)) return this.scriptUrl = ht, !0;
```

#### 3256. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24868` → after: `L25358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25358) · [Before (L24868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24868)

```diff
-   42221: (ee, Qe, je) => {
+   42556: (tt, pt, ht) => {
```

#### 3257. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24872-L24878` → after: `L25362-L25368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25362-L25368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25362-L25368) · [Before (L24872-L24878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24872-L24878)

```diff
-     var le = je(40907),
-       Me = je(41113),
-       ae = je(41784),
-       Re = je(41369),
-       ne = je(41087),
-       Ye = je(458);
-     const re = je.n(Ye)().ei(0, -1, 0),
+     var Lt = ht(41223),
+       Rt = ht(41398),
+       At = ht(42113),
+       bt = ht(41698),
+       Ut = ht(41376),
+       Gt = ht(441);
+     const et = ht.n(Gt)().AO(0, -1, 0),
```

#### 3258. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24882-L24883` → after: `L25372-L25373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25372-L25373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25372-L25373) · [Before (L24882-L24883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24882-L24883)

```diff
-         pMe: [0, 0, 0],
-         cMe: [0, 0, 0]
+         CRt: [0, 0, 0],
+         jRt: [0, 0, 0]
```

#### 3259. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24887-L24888` → after: `L25377-L25378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25377-L25378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25377-L25378) · [Before (L24887-L24888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24887-L24888)

```diff
-       const le = ee.b_(je, re, Qe, null, oe);
-       return le ? le.position[1] - ee.oA[1] - .01 * le.normal[1] : null
+       const Lt = tt.Att(ht, et, pt, null, kt);
+       return Lt ? Lt.position[1] - tt.tO[1] - .01 * Lt.normal[1] : null
```

#### 3260. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24894` → after: `L25384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25384) · [Before (L24894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24894)

```diff
-           const Me = ee.oA;
+           const Rt = tt.tO;
```

#### 3261. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24902` → after: `L25392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25392) · [Before (L24902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24902)

```diff
-                   const le = ee.SK.kA(ee.dK.wee(Qe._groundColumnX, je, Qe._groundColumnZ));
+                   const Lt = tt.qm.PO(tt.Zm.stt(pt._groundColumnX, ht, pt._groundColumnZ));
```

#### 3262. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24917` → after: `L25407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25407) · [Before (L24917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24917)

```diff
-       const Ye = ee.oA,
+       const Gt = tt.tO,
```

#### 3263. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24920` → after: `L25410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25410) · [Before (L24920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24920)

```diff
-       return je._groundColumnX = re, je._groundColumnZ = oe, je._groundOffsetY = Ye[1], je._groundTopChunk = ee.dK.RAe(re, Math.floor(le[1]) + Ye[1], oe), je._groundTopVersion = null !== (Me = null === (ae = je._groundTopChunk) || void 0 === ae ? void 0 : ae.mf) && void 0 !== Me  … [truncated]
+       return ht._groundColumnX = et, ht._groundColumnZ = kt, ht._groundOffsetY = Gt[1], ht._groundTopChunk = tt.Zm.iOt(et, Math.floor(Lt[1]) + Gt[1], kt), ht._groundTopVersion = null !== (Rt = null === (At = ht._groundTopChunk) || void 0 === At ? void 0 : At.kf) && void 0 !== Rt  … [truncated]
```

#### 3264. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24934` → after: `L25424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25424) · [Before (L24934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24934)

```diff
-       return null !== ee && !ee.mq && ee.mf === Qe
+       return null !== tt && !tt.mF && tt.kf === pt
```

#### 3265. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24944` → after: `L25434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25434) · [Before (L24944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24944)

```diff
-       const Me = ee.qL.Iee(le.oV);
+       const Rt = tt.fC.Ett(Lt.I5);
```

#### 3266. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24947` → after: `L25437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25437) · [Before (L24947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24947)

```diff
-         const je = ee.qL.ble(Qe.oV);
+         const ht = tt.fC.aLt(pt.I5);
```

#### 3267. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24950` → after: `L25440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25440) · [Before (L24950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24950)

```diff
-       if (null !== Re) ae = Re.yi.base[1], we(le);
+       if (null !== bt) At = bt.lT.base[1], rt(Lt);
```

#### 3268. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24952` → after: `L25442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25442) · [Before (L24952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24952)

```diff
-         const Re = ie(ee, je, le, Me.oQe);
+         const bt = Tt(tt, ht, Lt, Rt.ipt);
```

#### 3269. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24958` → after: `L25448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25448) · [Before (L24958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24958)

```diff
-       const Ye = .7 * le.size * (1 - (Me.pMe[1] - ae) / je);
+       const Gt = .7 * Lt.size * (1 - (Rt.CRt[1] - At) / ht);
```

#### 3270. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24964-L24965` → after: `L25454-L25455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25454-L25455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25454-L25455) · [Before (L24964-L24965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24964-L24965)

```diff
-       const ae = null !== (le = null === (Me = Qe.enabledCombinator) || void 0 === Me ? void 0 : Me.setBooleanType("placeToPutShadowExists", je)) && void 0 !== le ? le : je;
-       Qe._enabled !== ae && (Qe._enabled = ae, ee.sG(Qe._thinObjectId, ae))
+       const At = null !== (Lt = null === (Rt = pt.enabledCombinator) || void 0 === Rt ? void 0 : Rt.setBooleanType("placeToPutShadowExists", ht)) && void 0 !== Lt ? Lt : ht;
+       pt._enabled !== At && (pt._enabled = At, tt.RD(pt._thinObjectId, At))
```

#### 3271. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24972` → after: `L25462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25462) · [Before (L24972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24972)

```diff
-       const je = (0, ae.q)(ee.CK, "sK", (0, Re.g)({
+       const ht = (0, At.m)(tt.Wm, "Fm", (0, bt.h)({
```

#### 3272. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24978-L24979` → after: `L25468-L25469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25468-L25469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25468-L25469) · [Before (L24978-L24979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24978-L24979)

```diff
-         const Qe = (0, ne.s)("shadow_component_mat", ee.CK.KN);
-         (0, ne.nb)(Qe, {
+         const pt = (0, Ut.q)("shadow_component_mat", tt.Wm.bK);
+         (0, Ut.fb)(pt, {
```

#### 3273. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24987` → after: `L25477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25477) · [Before (L24987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24987)

```diff
-         }), je.material = Qe.mirror, (0, Me.m)(je.material)
+         }), ht.material = pt.mirror, (0, Rt.l)(ht.material)
```

#### 3274. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24989-L24990` → after: `L25479-L25480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25479-L25480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25479-L25480) · [Before (L24989-L24990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24989-L24990)

```diff
-       const Ye = ee.CK.XE;
-       return Ye.newObjectType("sK", je, {
+       const Gt = tt.Wm.QJ;
+       return Gt.newObjectType("Fm", ht, {
```

#### 3275. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L24996-L24997` → after: `L25486-L25487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25486-L25487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25486-L25487) · [Before (L24996-L24997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L24996-L24997)

```diff
-       }), je.rotationQuaternion.set(0, 0, 0, 1), ee.CK.YV(je, !0), je.QV(), {
-         name: "sK",
+       }), ht.rotationQuaternion.set(0, 0, 0, 1), tt.Wm.HJ(ht, !0), ht.WJ(), {
+         name: "Fm",
```

#### 3276. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25021-L25022` → after: `L25511-L25512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25511-L25512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25511-L25512) · [Before (L25021-L25022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25021-L25022)

```diff
-         cL: function(ee, Qe) {
-           Qe._thinObjectId = Ye.instantiate("sK"), Ye.setEntityId(Qe._thinObjectId, ee), Ye.setPickable(Qe._thinObjectId, !1)
+         rC: function(tt, pt) {
+           pt._thinObjectId = Gt.instantiate("Fm"), Gt.setEntityId(pt._thinObjectId, tt), Gt.setPickable(pt._thinObjectId, !1)
```

#### 3277. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25024` → after: `L25514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25514) · [Before (L25024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25024)

```diff
-         YH: function(ee, Qe) {
+         tV: function(tt, pt) {
```

#### 3278. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25029` → after: `L25519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25519) · [Before (L25029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25029)

```diff
-           const Re = null === (Me = null === (ae = ee.Uw) || void 0 === ae ? void 0 : ae.showsCircleShadows()) || void 0 === Me || Me;
+           const bt = null === (Rt = null === (At = tt.Dr) || void 0 === At ? void 0 : At.showsCircleShadows()) || void 0 === Rt || Rt;
```

#### 3279. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25037-L25038` → after: `L25527-L25528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25527-L25528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25527-L25528) · [Before (L25037-L25038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25037-L25038)

```diff
-             const Me = ee.qL.WMe(je.oV);
-             je.oV === ee.TE || Me && (null !== (ne = null === (re = Me.QRe) || void 0 === re ? void 0 : re.jRe) && void 0 !== ne ? ne : null === (oe = Me.mesh) || void 0 === oe ? void 0 : oe.isEnabled()) ? pe(ee, Ye, Qe, je) : me(Ye, je)
+             const Rt = tt.fC.NRt(ht.I5);
+             ht.I5 === tt.LJ || Rt && (null !== (Ut = null === (et = Rt.Ubt) || void 0 === et ? void 0 : et.Gbt) && void 0 !== Ut ? Ut : null === (kt = Rt.mesh) || void 0 === kt ? void 0 : kt.isEnabled()) ? ot(tt, Gt, pt, ht) : qt(Gt, ht)
```

#### 3280. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25041` → after: `L25531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25531) · [Before (L25041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25041)

```diff
-         sL: function(Qe, je) {
+         YC: function(pt, ht) {
```

#### 3281. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25045` → after: `L25535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25535) · [Before (L25045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25045)

```diff
-             const Me = ee.qL.Iee(Qe.oV).oQe;
+             const Rt = tt.fC.Ett(pt.I5).ipt;
```

#### 3282. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25052` → after: `L25542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25542) · [Before (L25052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25052)

```diff
-   41351: (ee, Qe, je) => {
+   41673: (tt, pt, ht) => {
```

#### 3283. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25054-L25055` → after: `L25544-L25545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25544-L25545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25544-L25545) · [Before (L25054-L25055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25054-L25055)

```diff
-       d: () => Me,
-       g: () => ne
+       c: () => Rt,
+       e: () => Ut
```

#### 3284. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25057` → after: `L25547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25547) · [Before (L25057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25057)

```diff
-     var le = je(40907);
+     var Lt = ht(41223);
```

#### 3285. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25116` → after: `L25606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25606) · [Before (L25116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25116)

```diff
-         return Me.matInverseToRef(ee, Qe) ? Qe : null
+         return Rt.matInverseToRef(tt, pt) ? pt : null
```

#### 3286. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25153` → after: `L25643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25643) · [Before (L25153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25153)

```diff
-       return le.Quaternion.RotationYawPitchRollToRef(ee.rotation.y, ee.rotation.x, ee.rotation.z, ae), le.Matrix.ComposeToRef(ee.JK, ae, ee.position, Re), Re.m
+       return Lt.Quaternion.RotationYawPitchRollToRef(tt.rotation.y, tt.rotation.x, tt.rotation.z, At), Lt.Matrix.ComposeToRef(tt.sm, At, tt.position, bt), bt.m
```

#### 3287. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25156` → after: `L25646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25646) · [Before (L25156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25156)

```diff
-   41158: (ee, Qe, je) => {
+   41432: (tt, pt, ht) => {
```

#### 3288. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25159-L25160` → after: `L25649-L25650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25649-L25650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25649-L25650) · [Before (L25159-L25160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25159-L25160)

```diff
-       f: () => Me,
-       j: () => Re
+       c: () => Rt,
+       e: () => bt
```

#### 3289. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25172` → after: `L25662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25662) · [Before (L25172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25172)

```diff
-       if ((null === je || void 0 === je ? void 0 : je.frameId) === Qe) return je.IK;
+       if ((null === ht || void 0 === ht ? void 0 : ht.frameId) === pt) return ht.Pm;
```

#### 3290. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25176` → after: `L25666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25666) · [Before (L25176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25176)

```diff
-         IK: le
+         Pm: Lt
```

#### 3291. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25180` → after: `L25670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25670) · [Before (L25180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25180)

```diff
-   41336: (ee, Qe, je) => {
+   41650: (tt, pt, ht) => {
```

#### 3292. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25183` → after: `L25673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25673) · [Before (L25183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25183)

```diff
-         CK: Qe
+         Wm: pt
```

#### 3293. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25185` → after: `L25675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25675) · [Before (L25185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25185)

```diff
-       return !!Qe.hf || Qe.zf()
+       return !!pt.ff || pt.Df()
```

#### 3294. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25189-L25192` → after: `L25679-L25682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25679-L25682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25679-L25682) · [Before (L25189-L25192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25189-L25192)

```diff
-       h: () => ne,
-       j: () => Ye,
-       n: () => re,
-       p: () => ae
+       f: () => Ut,
+       g: () => Gt,
+       i: () => et,
+       k: () => At
```

#### 3295. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25198-L25201` → after: `L25688-L25691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25688-L25691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25688-L25691) · [Before (L25198-L25201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25198-L25201)

```diff
-         DQe: Qe,
-         eje: je
-       } = ee, le = ee.ZQe;
-       if (ee.Cf || !Qe || !je || !(le >= 0) || le !== Math.floor(le)) return !1;
+         eht: pt,
+         kht: ht
+       } = tt, Lt = tt.Ght;
+       if (tt.df || !pt || !ht || !(Lt >= 0) || Lt !== Math.floor(Lt)) return !1;
```

#### 3296. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25228` → after: `L25718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25718) · [Before (L25228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25228)

```diff
-       const Ye = ee.LN;
+       const Gt = tt.XK;
```

#### 3297. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25244` → after: `L25734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25734) · [Before (L25244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25244)

```diff
-       return Qe.EQe ? function(ee) {
+       return pt.Aht ? function(tt) {
```

#### 3298. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25246` → after: `L25736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25736) · [Before (L25246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25246)

```diff
-       }(je) : le(ee) && Qe.ZQe >= 0 && !ae(Qe) ? Re(je) : je
+       }(ht) : Lt(tt) && pt.Ght >= 0 && !At(pt) ? bt(ht) : ht
```

#### 3299. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25250` → after: `L25740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25740) · [Before (L25250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25250)

```diff
-       return !Qe.EQe && le(ee) && ae(Qe)
+       return !pt.Aht && Lt(tt) && At(pt)
```

#### 3300. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25254-L25256` → after: `L25744-L25746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25744-L25746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25744-L25746) · [Before (L25254-L25256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25254-L25256)

```diff
-       const le = ee.xi.SK.Wf(Qe),
-         Me = ee._texURLtoTerrainID[Re(le.XQe[0])],
-         ae = Ye(ee.xi, le) ? void 0 === Me ? null : ee.Mf(Me) : je;
+       const Lt = tt.FT.qm.sf(pt),
+         Rt = tt._texURLtoTerrainID[bt(Lt.Lht[0])],
+         At = Gt(tt.FT, Lt) ? void 0 === Rt ? null : tt.Jr(Rt) : ht;
```

#### 3301. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25260` → after: `L25750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25750) · [Before (L25260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25260)

```diff
-   41717: (ee, Qe, je) => {
+   42038: (tt, pt, ht) => {
```

#### 3302. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25262-L25263` → after: `L25752-L25753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25752-L25753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25752-L25753) · [Before (L25262-L25263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25262-L25263)

```diff
-       c: () => ie,
-       e: () => Ke,
+       d: () => Tt,
+       h: () => mt,
```

#### 3303. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25265` → after: `L25755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25755) · [Before (L25265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25265)

```diff
-       l: () => oe
+       j: () => kt
```

#### 3304. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25267-L25271` → after: `L25757-L25761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25757-L25761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25757-L25761) · [Before (L25267-L25271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25267-L25271)

```diff
-     var le = je(40907),
-       Me = je(41696),
-       ae = je(41087),
-       Re = je(41158);
-     const ne = new le.Qf(0, Re.b, 0),
+     var Lt = ht(41223),
+       Rt = ht(42024),
+       At = ht(41376),
+       bt = ht(41432);
+     const Ut = new Lt.ar(0, bt.b, 0),
```

#### 3305. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25294` → after: `L25784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25784) · [Before (L25294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25294)

```diff
-       } = Me.g, ae = [je.call(ee, "vertex", Qe), je.call(ee, "fragment", Qe), le.call(ee, Qe), (0, Me.d)(ee).width];
+       } = Rt.e, At = [ht.call(tt, "vertex", pt), ht.call(tt, "fragment", pt), Lt.call(tt, pt), (0, Rt.c)(tt).width];
```

#### 3306. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25314` → after: `L25804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25804) · [Before (L25314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25314)

```diff
-       Me && (ee.unfreeze(), (0, ae.ib)(ee, !1)), (0, ae.R)(ee), Me && requestAnimationFrame((() => {
+       Rt && (tt.unfreeze(), (0, At.cb)(tt, !1)), (0, At.J)(tt), Rt && requestAnimationFrame((() => {
```

#### 3307. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25316` → after: `L25806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25806) · [Before (L25316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25316)

```diff
-           ee.freeze(), (0, ae.ib)(ee, !0)
+           tt.freeze(), (0, At.cb)(tt, !0)
```

#### 3308. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25321` → after: `L25811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25811) · [Before (L25321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25321)

```diff
-   41346: (ee, Qe, je) => {
+   41665: (tt, pt, ht) => {
```

#### 3309. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25324` → after: `L25814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25814) · [Before (L25324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25324)

```diff
-       h: () => ae
+       f: () => At
```

#### 3310. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25337` → after: `L25827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25827) · [Before (L25337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25337)

```diff
-   41032: (ee, Qe, je) => {
+   41323: (tt, pt, ht) => {
```

#### 3311. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25339-L25340` → after: `L25829-L25830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25829-L25830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25829-L25830) · [Before (L25339-L25340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25339-L25340)

```diff
-       e: () => le,
-       i: () => Me
+       b: () => Lt,
+       d: () => Rt
```

#### 3312. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25368` → after: `L25858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25858) · [Before (L25368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25368)

```diff
-   41303: (ee, Qe, je) => {
+   41615: (tt, pt, ht) => {
```

#### 3313. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25370` → after: `L25860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25860) · [Before (L25370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25370)

```diff
-       d: () => re,
+       e: () => et,
```

#### 3314. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25374-L25375` → after: `L25864-L25865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25864-L25865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25864-L25865) · [Before (L25374-L25375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25374-L25375)

```diff
-     var le = je(41299),
-       Me = je(41305);
+     var Lt = ht(41607),
+       Rt = ht(41621);
```

#### 3315. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25380-L25381` → after: `L25870-L25871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25870-L25871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25870-L25871) · [Before (L25380-L25381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25380-L25381)

```diff
-       je._noaFaceGroups = null !== Qe && void 0 !== Qe ? Qe : null, je._noaFaceEpoch = -1, je._noaFaceMask = -1, je._noaFaceCount = -1, je._noaFaceMaterial = null;
-       const le = ee.fT;
+       ht._noaFaceGroups = null !== pt && void 0 !== pt ? pt : null, ht._noaFaceEpoch = -1, ht._noaFaceMask = -1, ht._noaFaceCount = -1, ht._noaFaceMaterial = null;
+       const Lt = tt.FX;
```

#### 3316. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25398` → after: `L25888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25888) · [Before (L25398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25398)

```diff
-       for (let Re = 0; Re < le.f; Re++) {
+       for (let bt = 0; bt < Lt.d; bt++) {
```

#### 3317. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25407` → after: `L25897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25897) · [Before (L25407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25407)

```diff
-         this.tK = ee, this.engine = Qe, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
+         this.Bm = tt, this.engine = pt, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
```

#### 3318. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25417` → after: `L25907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25907) · [Before (L25417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25417)

```diff
-           oe = Re ? (0, Me.b)(je, re.getRenderWidth(), re.getRenderHeight()) : 0;
+           kt = bt ? (0, Rt.c)(ht, et.getRenderWidth(), et.getRenderHeight()) : 0;
```

#### 3319. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25422` → after: `L25912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25912) · [Before (L25422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25422)

```diff
-         } = this, Ae = this.tK / 2, we = Ae * Math.sqrt(3), fe = ee.data, Ne = ee.length;
+         } = this, Ot = this.Bm / 2, rt = Ot * Math.sqrt(3), ft = tt.data, Kt = tt.length;
```

#### 3320. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25429` → after: `L25919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25919) · [Before (L25429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25429)

```diff
-             const je = ee.fT,
+             const ht = tt.FX,
```

#### 3321. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25432` → after: `L25922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25922) · [Before (L25432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25432)

```diff
-             if (Re && ae && (0, le.u)(ee.material)) {
+             if (bt && At && (0, Lt.o)(tt.material)) {
```

#### 3322. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25441` → after: `L25931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25931) · [Before (L25441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25441)

```diff
-               re = (0, Me.l)(Qe, le, ae, Re, (0, Me.f)(fe, oe))
+               et = (0, Rt.k)(pt, Lt, At, bt, (0, Rt.e)(ft, kt))
```

#### 3323. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25446` → after: `L25936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25936) · [Before (L25446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25446)

```diff
-                 Me = Qe[le.f]; - 1 !== re && (Me = Ye(Qe, re, ie), je = ie[0]), ee._noaFaceCount = Me, ae.indexStart = 6 * je, ae.indexCount = 6 * Me, ae.setBoundingInfo(ee.wZ())
+                 Rt = pt[Lt.d]; - 1 !== et && (Rt = Gt(pt, et, Tt), ht = Tt[0]), tt._noaFaceCount = Rt, At.indexStart = 6 * ht, At.indexCount = 6 * Rt, At.setBoundingInfo(tt.I6())
```

#### 3324. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25455` → after: `L25945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25945) · [Before (L25455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25455)

```diff
-   42292: (ee, Qe, je) => {
+   42614: (tt, pt, ht) => {
```

#### 3325. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25458` → after: `L25948-L25950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25948-L25950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25948-L25950) · [Before (L25458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25458)

```diff
-       E: () => oe,
+       Bb: () => nt,
+       F: () => bt,
+       Fb: () => Zt,
```

#### 3326. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25460-L25463` → after: `L25952-L25953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25952-L25953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25952-L25953) · [Before (L25460-L25463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25460-L25463)

```diff
-       K: () => Je,
-       N: () => Ge,
-       Q: () => Ae,
-       R: () => ie,
+       M: () => et,
+       P: () => kt,
```

#### 3327. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25466` → after: `L25956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25956) · [Before (L25466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25466)

```diff
-       X: () => fe,
+       Y: () => Dt,
```

#### 3328. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25472-L25478` → after: `L25961-L25965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25961-L25965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25961-L25965) · [Before (L25472-L25478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25472-L25478)

```diff
-       eb: () => Ie,
-       g: () => me,
-       h: () => pe,
-       hb: () => ye,
-       j: () => ce,
-       lb: () => He,
-       m: () => Pe,
+       fb: () => Kt,
+       i: () => qt,
+       jb: () => rt,
+       l: () => ot,
+       mb: () => ft,
```

#### 3329. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25480-L25481` → after: `L25967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25967) · [Before (L25480-L25481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25480-L25481)

```diff
-       q: () => Ke,
-       r: () => ne,
+       pb: () => Ft,
```

#### 3330. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25486` → after: `L25976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25976) · [Before (L25486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25486)

```diff
-     var le = je(5064);
+     var Lt = ht(5275);
```

#### 3331. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25508` → after: `L25998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R25998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L25998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L25998) · [Before (L25508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25508)

```diff
-       return ee.bw.get((Qe / 9 | 0) - 1, (Qe / 3 | 0) % 3 - 1, Qe % 3 - 1)
+       return tt.ur.get((pt / 9 | 0) - 1, (pt / 3 | 0) % 3 - 1, pt % 3 - 1)
```

#### 3332. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25566` → after: `L26056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26056) · [Before (L25566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25566)

```diff
-         if (le = ee.size, le >= je) throw new Error(`More than ${je} distinct registry values`);
+         if (Lt = tt.size, Lt >= ht) throw new Error(`More than ${ht} distinct registry values`);
```

#### 3333. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25573` → after: `L26063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26063) · [Before (L25573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25573)

```diff
-       return `${typeof ee}:${String(ee)}`
+       return `${typeof tt}:${String(tt)}`
```

#### 3334. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25578` → after: `L26068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26068) · [Before (L25578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25578)

```diff
-         return Math.max(ee.XA.length, ee.Ff.length, ee.LJ.length, ee.qJ.length, ee.Tf.length, ee.Uf.length, ee.qf.length)
+         return Math.max(tt.FO.length, tt.qf.length, tt.Uy.length, tt.Iy.length, tt.Cf.length, tt.jf.length, tt.lf.length)
```

#### 3335. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25585-L25588` → after: `L26075-L26078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26075-L26078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26075-L26078) · [Before (L25585-L25588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25585-L25588)

```diff
-         const je = ee.Ff[we],
-           fe = ee.qJ[we],
-           Ne = `${Ae=ee.Tf[we],Ae?`[${Array.from(Ae).join()}]`:"none"}|${be(ee.Uf[we])}|${be(ee.qf[we])}`;
-         ie[we] = se(le, ee.XA[we], 16) | se(Me, je, 16) << 4 | (je ? Re : 0) | (ee.LJ[we] ? ne : 0) | (fe ? Ye : 0) | (fe && (fe.dJ || fe.bJ) ? re : 0) | (null !== Qe && void 0 !== Qe && Qe(we) ? oe : 0) | se(ae, Ne, 65536) << Ke >>> 0
+         const ht = tt.qf[rt],
+           ft = tt.Iy[rt],
+           Kt = `${Ot=tt.Cf[rt],Ot?`[${Array.from(Ot).join()}]`:"none"}|${Nt(tt.jf[rt])}|${Nt(tt.lf[rt])}`;
+         Tt[rt] = yt(Lt, tt.FO[rt], 16) | yt(Rt, ht, 16) << 4 | (ht ? bt : 0) | (tt.Uy[rt] ? Ut : 0) | (ft ? Gt : 0) | (ft && (ft.Wy || ft.Qy) ? et : 0) | (null !== pt && void 0 !== pt && pt(rt) ? kt : 0) | yt(At, Kt, 65536) << mt >>> 0
```

#### 3336. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25602` → after: `L26092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26092) · [Before (L25602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25602)

```diff
-       } = Qe, oe = null === (Me = ee.xi.CK) || void 0 === Me ? void 0 : Me.RN, Ke = [];
+       } = pt, kt = null === (Rt = tt.FT.Wm) || void 0 === Rt ? void 0 : Rt.pK, mt = [];
```

#### 3337. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25606` → after: `L26096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26096) · [Before (L25606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25606)

```diff
-           Me = null !== (Je = ee.bf.df(Re[Qe], Re[Qe + 1], Re[Qe + 2])) && void 0 !== Je ? Je : null;
+           Rt = null !== (Pt = tt.gf.Ff(bt[pt], bt[pt + 1], bt[pt + 2])) && void 0 !== Pt ? Pt : null;
```

#### 3338. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25611` → after: `L26101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26101) · [Before (L25611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25611)

```diff
-         Me.nN = !1, Me.mf += Re[Qe + ge];
+         Rt.hK = !1, Rt.kf += bt[pt + Ct];
```

#### 3339. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25613-L25614` → after: `L26103-L26104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26103-L26104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26103-L26104) · [Before (L25613-L25614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25613-L25614)

```diff
-         ae & ie && (Me.qw = !1), ae & Ae && (Me.yw = !1), ae & we && (Me.Fq = !0), ae & fe && (Me.Hf = !0, Me.Xf = !0);
-         for (let ee = 0; ee < 3; ee++) Me.yf[ee] += Re[Qe + Be + ee];
+         At & Tt && (Rt.Mr = !1), At & Ot && (Rt.Xr = !1), At & rt && (Rt.YF = !0), At & ft && (Rt.uf = !0, Rt.Zf = !0);
+         for (let tt = 0; tt < 3; tt++) Rt.Wf[tt] += bt[pt + lt + tt];
```

#### 3340. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25620` → after: `L26110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26110) · [Before (L25620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25620)

```diff
-           Qe && (re >>> je & 1 && (Qe.nN = !1), Ye >>> je & 1 && (Qe.Hf = !0, Qe.Xf = !0, Qe.pf = !0))
+           pt && (et >>> ht & 1 && (pt.hK = !1), Gt >>> ht & 1 && (pt.uf = !0, pt.Zf = !0, pt.mf = !0))
```

#### 3341. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25624` → after: `L26114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26114) · [Before (L25624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25624)

```diff
-           ce = Me.rw;
+           It = Rt.tr;
```

#### 3342. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25626` → after: `L26116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26116) · [Before (L25626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25626)

```diff
-         ae & Ne && (oe ? (Me.Hf = !0, Me.pf = !0) : Me.Df = !1), Me.Hf && (Me.pf = !0)
+         At & Kt && (kt ? (Rt.uf = !0, Rt.mf = !0) : Rt.Vf = !1), Rt.uf && (Rt.mf = !0)
```

#### 3343. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25628` → after: `L26118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26118) · [Before (L25628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25628)

```diff
-       const We = ee.xi.jN;
+       const gt = tt.FT.Ef;
```

#### 3344. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25637-L25638` → after: `L26127-L26128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26127-L26128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26127-L26128) · [Before (L25637-L25638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25637-L25638)

```diff
-           case Pe:
-             We.xJ(ee, Ye[le + 1] >>> 16, je, Me, ae);
+           case it:
+             gt.vy(tt, Gt[Lt + 1] >>> 16, ht, Rt, At);
```

#### 3345. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25640-L25641` → after: `L26130-L26131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26130-L26131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26130-L26131) · [Before (L25640-L25641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25640-L25641)

```diff
-           case me:
-             ee.QJ.add(je, Me, ae);
+           case qt:
+             tt.uF.add(ht, Rt, At);
```

#### 3346. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25643-L25644` → after: `L26133-L26134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26133-L26134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26133-L26134) · [Before (L25643-L25644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25643-L25644)

```diff
-           case pe:
-             ee.QJ.remove(je, Me, ae)
+           case ot:
+             tt.uF.remove(ht, Rt, At)
```

#### 3347. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25651-L25652` → after: `L26141-L26142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26141-L26142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26141-L26142) · [Before (L25651-L25652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25651-L25652)

```diff
-           Me = je === Se ? Qe : he(Qe, je);
-         Me && ee.sf(Me, !0)
+           Rt = ht === Yt ? pt : Bt(pt, ht);
+         Rt && tt.Pf(Rt, !0)
```

#### 3348. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25656` → after: `L26146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26146) · [Before (L25656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25656)

```diff
-   41251: (ee, Qe, je) => {
+   41546: (tt, pt, ht) => {
```

#### 3349. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25658-L25659` → after: `L26148-L26149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26148-L26149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26148-L26149) · [Before (L25658-L25659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25658-L25659)

```diff
-       e: () => ae,
-       i: () => Me
+       c: () => At,
+       g: () => Rt
```

#### 3350. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25664` → after: `L26154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26154) · [Before (L25664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25664)

```diff
-       return 6 === (null === ee || void 0 === ee ? void 0 : ee.length) ? ee : le
+       return 6 === (null === tt || void 0 === tt ? void 0 : tt.length) ? tt : Lt
```

#### 3351. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25679` → after: `L26169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26169) · [Before (L25679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25679)

```diff
-   41120: (ee, Qe, je) => {
+   41406: (tt, pt, ht) => {
```

#### 3352. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25682` → after: `L26172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26172) · [Before (L25682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25682)

```diff
-       h: () => re
+       i: () => et
```

#### 3353. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25710` → after: `L26200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26200) · [Before (L25710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25710)

```diff
-   41322: (ee, Qe, je) => {
+   41635: (tt, pt, ht) => {
```

#### 3354. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25712-L25713` → after: `L26202-L26203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26202-L26203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26202-L26203) · [Before (L25712-L25713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25712-L25713)

```diff
-       d: () => Re,
-       e: () => ae
+       e: () => bt,
+       i: () => At
```

#### 3355. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25715-L25716` → after: `L26205-L26206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26205-L26206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26205-L26206) · [Before (L25715-L25716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25715-L25716)

```diff
-     var le = je(5080),
-       Me = je(41313);
+     var Lt = ht(5297),
+       Rt = ht(41628);
```

#### 3356. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25728` → after: `L26218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26218) · [Before (L25728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25728)

```diff
-         const Ye = (0, le.k)(ee, Qe, je),
+         const Gt = (0, Lt.g)(tt, pt, ht),
```

#### 3357. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25757` → after: `L26247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26247) · [Before (L25757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25757)

```diff
-         this.records.delete((0, le.k)(ee, Qe, je)) && this.recordChanged(ee, Qe, je)
+         this.records.delete((0, Lt.g)(tt, pt, ht)) && this.recordChanged(tt, pt, ht)
```

#### 3358. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25760-L25761` → after: `L26250-L26251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26250-L26251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26250-L26251) · [Before (L25760-L25761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25760-L25761)

```diff
-         if (!Number.isFinite(ee) || !Number.isFinite(Qe) || !Number.isFinite(je) || le % Me.f !== 0) return !1;
-         const Ye = le / Me.f,
+         if (!Number.isFinite(tt) || !Number.isFinite(pt) || !Number.isFinite(ht) || Lt % Rt.g !== 0) return !1;
+         const Gt = Lt / Rt.g,
```

#### 3359. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25775` → after: `L26265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26265) · [Before (L25775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25775)

```diff
-           const ee = Me.f,
+           const tt = Rt.g,
```

#### 3360. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25793` → after: `L26283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26283) · [Before (L25793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25793)

```diff
-               if (this.opaque[ae.wee(ne, ee, Qe)]) return !1;
+               if (this.opaque[At.stt(Ut, tt, pt)]) return !1;
```

#### 3361. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25812` → after: `L26302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26302) · [Before (L25812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25812)

```diff
-         const Ye = Me.f;
+         const Gt = Rt.g;
```

#### 3362. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25847` → after: `L26337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26337) · [Before (L25847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25847)

```diff
-         const ae = Me.f,
+         const At = Rt.g,
```

#### 3363. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25893` → after: `L26383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26383) · [Before (L25893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25893)

```diff
-                 this.ringRecords[ge] = this.records.get((0, le.k)(ee - 1 + Me, Qe - 1 + ae, je - 1 + Re)), this.ringAir[3 * ge] = this.ringAir[3 * ge + 1] = this.ringAir[3 * ge + 2] = NaN, this.ringChunks[ge] = this.air ? this.air.chunkAt(ee - 1 + Me, Qe - 1 + ae, je - 1 + Re) :  … [truncated]
+                 this.ringRecords[Ct] = this.records.get((0, Lt.g)(tt - 1 + Rt, pt - 1 + At, ht - 1 + bt)), this.ringAir[3 * Ct] = this.ringAir[3 * Ct + 1] = this.ringAir[3 * Ct + 2] = NaN, this.ringChunks[Ct] = this.air ? this.air.chunkAt(tt - 1 + Rt, pt - 1 + At, ht - 1 + bt) :  … [truncated]
```

#### 3364. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25913` → after: `L26403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26403) · [Before (L25913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25913)

```diff
-           ee >= 0 && ae >= 0 && Re >= 0 && ee < Ye && ae < re && Re < oe && (this.ringRecords[(ee * re + ae) * oe + Re] = this.records.get((0, le.k)(Ke[Ae], Ke[Ae + 1], Ke[Ae + 2])), this.around(ee - 1, ae - 1, Re - 1))
+           tt >= 0 && At >= 0 && bt >= 0 && tt < Gt && At < et && bt < kt && (this.ringRecords[(tt * et + At) * kt + bt] = this.records.get((0, Lt.g)(mt[Ot], mt[Ot + 1], mt[Ot + 2])), this.around(tt - 1, At - 1, bt - 1))
```

#### 3365. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25964` → after: `L26454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26454) · [Before (L25964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25964)

```diff
-         return Me < Qe && ae < je && Re < le ? (Me * je + ae) * le + Re : -1
+         return Rt < pt && At < ht && bt < Lt ? (Rt * ht + At) * Lt + bt : -1
```

#### 3366. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25986` → after: `L26476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26476) · [Before (L25986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25986)

```diff
-         const we = Me.f,
+         const rt = Rt.g,
```

#### 3367. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L25994` → after: `L26484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26484) · [Before (L25994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L25994)

```diff
-             for (let Qe = 0; Qe < we; Qe++, ae++) me[ae] = Ae ? Ae[(0, Me.r)(oe, ee, Qe)] : pe
+             for (let pt = 0; pt < rt; pt++, At++) qt[At] = Ot ? Ot[(0, Rt.q)(kt, tt, pt)] : ot
```

#### 3368. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26002` → after: `L26492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26492) · [Before (L26002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26002)

```diff
-         const ee = Me.f,
+         const tt = Rt.g,
```

#### 3369. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26025` → after: `L26515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26515) · [Before (L26025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26025)

```diff
-         const ee = Me.f;
+         const tt = Rt.g;
```

#### 3370. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26029` → after: `L26519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26519) · [Before (L26029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26029)

```diff
-         const ee = Me.f,
+         const tt = Rt.g,
```

#### 3371. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26045-L26047` → after: `L26535-L26537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26535-L26537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26535-L26537) · [Before (L26045-L26047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26045-L26047)

```diff
-             Ne = Qe > 0 ? ae - 1 - Ye : Ye,
-             ve = je > 0 ? Re - 1 - re : re,
-             Se = le > 0 ? ne - 1 - oe : oe,
+             Kt = pt > 0 ? At - 1 - Gt : Gt,
+             Qt = ht > 0 ? bt - 1 - et : et,
+             Yt = Lt > 0 ? Ut - 1 - kt : kt,
```

#### 3372. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26069` → after: `L26559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26559) · [Before (L26069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26069)

```diff
-                 if (Ce + Qe + ee <= 1) je = Ce + Qe + ee === 0 ? Ke[ae] & Pe ? pe : 63 : Ce > 0 ? ce(ge[ae - te], Ke[ae - te], Le, !0, ie) : Qe > 0 ? ce(ge[ae - Be], Ke[ae - Be], Te, !0, ie) : ce(ge[ae - ze], Ke[ae - ze], Ue, !0, ie);
+                 if (Ft + pt + tt <= 1) ht = Ft + pt + tt === 0 ? mt[At] & it ? ot : 63 : Ft > 0 ? It(Ct[At - jt], mt[At - jt], st, !0, Tt) : pt > 0 ? It(Ct[At - lt], mt[At - lt], dt, !0, Tt) : It(Ct[At - Xt], mt[At - Xt], Wt, !0, Tt);
```

#### 3373. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26075` → after: `L26565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26565) · [Before (L26075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26075)

```diff
-                       je = ee & me || Qe & Pe ? pe : ee & ie[Qe * Me.h + Le] ? qe : 0
+                       ht = tt & qt || pt & it ? ot : tt & Tt[pt * Rt.j + st] ? ut : 0
```

#### 3374. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26082` → after: `L26572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26572) · [Before (L26082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26082)

```diff
-                       je |= ee & me || Qe & Pe ? pe : ee & ie[Qe * Me.h + Te] ? Je : 0
+                       ht |= tt & qt || pt & it ? ot : tt & Tt[pt * Rt.j + dt] ? Pt : 0
```

#### 3375. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26089` → after: `L26579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26579) · [Before (L26089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26089)

```diff
-                       je |= ee & me || Qe & Pe ? pe : ee & ie[Qe * Me.h + Ue] ? We : 0
+                       ht |= tt & qt || pt & it ? ot : tt & Tt[pt * Rt.j + Wt] ? gt : 0
```

#### 3376. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26104` → after: `L26594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26594) · [Before (L26104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26104)

```diff
-         const Re = Me.f,
+         const bt = Rt.g,
```

#### 3377. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26112-L26114` → after: `L26602-L26604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26602-L26604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26602-L26604) · [Before (L26112-L26114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26112-L26114)

```diff
-           Ne = Math.min(ae, Ae > 0 ? ne - 1 - oe : oe),
-           Pe = we > 0 ? Ye - 1 - Ke : Ke,
-           me = fe > 0 ? re - 1 - ie : ie,
+           Kt = Math.min(At, Ot > 0 ? Ut - 1 - kt : kt),
+           it = rt > 0 ? Gt - 1 - mt : mt,
+           qt = ft > 0 ? et - 1 - Tt : Tt,
```

#### 3378. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26116` → after: `L26606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26606) · [Before (L26116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26116)

```diff
-         return pe[0] = Math.floor((Ae > 0 ? oe + Qe : oe - Ne) / Re), pe[1] = Math.floor((Ae > 0 ? oe + Ne : oe - Qe) / Re), pe[2] = Math.floor((we > 0 ? Ke + je : Ke - Pe) / Re), pe[3] = Math.floor((we > 0 ? Ke + Pe : Ke - je) / Re), pe[4] = Math.floor((fe > 0 ? ie + le : ie - m … [truncated]
+         return ot[0] = Math.floor((Ot > 0 ? kt + pt : kt - Kt) / bt), ot[1] = Math.floor((Ot > 0 ? kt + Kt : kt - pt) / bt), ot[2] = Math.floor((rt > 0 ? mt + ht : mt - it) / bt), ot[3] = Math.floor((rt > 0 ? mt + it : mt - ht) / bt), ot[4] = Math.floor((ft > 0 ? Tt + Lt : Tt - q … [truncated]
```

#### 3379. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26124` → after: `L26614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26614) · [Before (L26124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26124)

```diff
-         const Re = Me.f,
+         const bt = Rt.g,
```

#### 3380. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26146-L26148` → after: `L26636-L26638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26636-L26638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26636-L26638) · [Before (L26146-L26148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26146-L26148)

```diff
-                         const Re = 1 & Qe ? we - le : le - we,
-                           ne = 2 & Qe ? fe - Me : Me - fe,
-                           Ye = 4 & Qe ? Ne - ae : ae - Ne;
+                         const bt = 1 & pt ? rt - Lt : Lt - rt,
+                           Ut = 2 & pt ? ft - Rt : Rt - ft,
+                           Gt = 4 & pt ? Kt - At : At - Kt;
```

#### 3381. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26189` → after: `L26679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26679) · [Before (L26189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26189)

```diff
-         return 0 === ee ? (this.size[1] + 2) * Qe : 1 === ee ? Qe : 1
+         return 0 === tt ? (this.size[1] + 2) * pt : 1 === tt ? pt : 1
```

#### 3382. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26200-L26201` → after: `L26690-L26691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26690-L26691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26690-L26691) · [Before (L26200-L26201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26200-L26201)

```diff
-       const le = ee + Me.f - 1;
-       return (je > 0 ? le - Qe : Qe - ee) < 0 ? -1 : Math.max(0, je > 0 ? ee - Qe : Qe - le)
+       const Lt = tt + Rt.g - 1;
+       return (ht > 0 ? Lt - pt : pt - tt) < 0 ? -1 : Math.max(0, ht > 0 ? tt - pt : pt - Lt)
```

#### 3383. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26217` → after: `L26707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26707) · [Before (L26217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26217)

```diff
-       return 0 === ee ? 0 : ee & me || Qe & Pe ? pe : le || ee & ae[Qe * Me.h + je] ? 1 << (1 ^ je) : 0
+       return 0 === tt ? 0 : tt & qt || pt & it ? ot : Lt || tt & At[pt * Rt.j + ht] ? 1 << (1 ^ ht) : 0
```

#### 3384. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26223` → after: `L26713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26713) · [Before (L26223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26223)

```diff
-       if (0 === Se.length && (ve = new Uint8Array((Me.e + 1) * Me.h), Se = new Uint8Array(Me.e + 1)), !Se[ee]) {
+       if (0 === Yt.length && (Qt = new Uint8Array((Rt.e + 1) * Rt.j), Yt = new Uint8Array(Rt.e + 1)), !Yt[tt]) {
```

#### 3385. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26225` → after: `L26715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26715) · [Before (L26225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26225)

```diff
-         for (let Qe = 0; Qe < Me.h; Qe++) ve[ee * Me.h + Qe] = (0, Me.u)(ee, Qe)
+         for (let pt = 0; pt < Rt.j; pt++) Qt[tt * Rt.j + pt] = (0, Rt.s)(tt, pt)
```

#### 3386. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26229` → after: `L26719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26719) · [Before (L26229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26229)

```diff
-   41313: (ee, Qe, je) => {
+   41628: (tt, pt, ht) => {
```

#### 3387. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26232-L26238` → after: `L26722-L26728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26722-L26728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26722-L26728) · [Before (L26232-L26238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26232-L26238)

```diff
-       f: () => Re,
-       h: () => le,
-       i: () => ie,
-       m: () => ve,
-       o: () => Ne,
-       r: () => Ke,
-       u: () => oe
+       g: () => bt,
+       j: () => Lt,
+       k: () => Tt,
+       n: () => Qt,
+       p: () => Kt,
+       q: () => mt,
+       s: () => kt
```

#### 3388. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26312` → after: `L26802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26802) · [Before (L26312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26312)

```diff
-           const Me = null === ae ? Ae : ae[le];
+           const Rt = null === At ? Ot : At[Lt];
```

#### 3389. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26334` → after: `L26824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26824) · [Before (L26334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26334)

```diff
-       return Qe ? Ye.fill(Me) : fe(ee, je, le, ae, Ye, Re) ? Ye : null
+       return pt ? Gt.fill(Rt) : ft(tt, ht, Lt, At, Gt, bt) ? Gt : null
```

#### 3390. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26428` → after: `L26918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26918) · [Before (L26428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26428)

```diff
-   42286: (ee, Qe, je) => {
+   42611: (tt, pt, ht) => {
```

#### 3391. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26432` → after: `L26922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26922) · [Before (L26432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26432)

```diff
-     var le = je(5066),
+     var Lt = ht(5280),
```

#### 3392. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26434` → after: `L26924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26924) · [Before (L26434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26434)

```diff
-       ae = je(41573);
+       At = ht(41927);
```

#### 3393. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26440` → after: `L26930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26930) · [Before (L26440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26440)

```diff
-         return 32 === ee && Qe.isBloxdWasmReady() ? new Re(ee, Qe, Qe.getBloxdWasm().PQ.TA(), je) : Re.js(ee)
+         return 32 === tt && pt.isBloxdWasmReady() ? new bt(tt, pt, pt.getBloxdWasm().oh.YO(), ht) : bt.js(tt)
```

#### 3394. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26443` → after: `L26933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26933) · [Before (L26443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26443)

```diff
-         this.size = ee, this.wasm = Qe, this.cK = le, this.volume = void 0, this.dK = void 0, this.held = new Map, this.unsubscribe = [], this.volume = ee * ee * ee, this.dK = je, Qe && this.unsubscribe.push(Qe.onBloxdWasmMemoryGrown((ee => {
+         this.size = tt, this.wasm = pt, this.Km = Lt, this.volume = void 0, this.Zm = void 0, this.held = new Map, this.unsubscribe = [], this.volume = tt * tt * tt, this.Zm = ht, pt && this.unsubscribe.push(pt.onBloxdWasmMemoryGrown((tt => {
```

#### 3395. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26450` → after: `L26940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26940) · [Before (L26450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26450)

```diff
-         return this.dK
+         return this.Zm
```

#### 3396. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26452-L26453` → after: `L26942-L26943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26942-L26943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26942-L26943) · [Before (L26452-L26453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26452-L26453)

```diff
-       wAe() {
-         return this.dK ? null : this.newArray()
+       MOt() {
+         return this.Zm ? null : this.newArray()
```

#### 3397. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26456` → after: `L26946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26946) · [Before (L26456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26456)

```diff
-         if (ee && (this.held.has(ee) || !this.dK)) return ee;
+         if (tt && (this.held.has(tt) || !this.Zm)) return tt;
```

#### 3398. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26458` → after: `L26948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26948) · [Before (L26458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26458)

```diff
-           const je = Qe.fA(!ee);
+           const ht = pt.UO(!tt);
```

#### 3399. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26461` → after: `L26951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26951) · [Before (L26461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26461)

```diff
-             ptr: Qe.VA(je)
+             ptr: pt.ZO(ht)
```

#### 3400. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26464` → after: `L26954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26954) · [Before (L26464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26464)

```diff
-         if (!Qe) return null !== ee && void 0 !== ee ? ee : this.newArray();
+         if (!pt) return null !== tt && void 0 !== tt ? tt : this.newArray();
```

#### 3401. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26472-L26473` → after: `L26962-L26963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26962-L26963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26962-L26963) · [Before (L26472-L26473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26472-L26473)

```diff
-         return Qe && this.dK ? {
-           dK: this.dK,
+         return pt && this.Zm ? {
+           Zm: this.Zm,
```

#### 3402. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26478` → after: `L26968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26968) · [Before (L26478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26478)

```diff
-         if (!this.dK) return null;
+         if (!this.Zm) return null;
```

#### 3403. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26486` → after: `L26976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26976) · [Before (L26486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26486)

```diff
-           le.JA(ee, Qe, je, Me.slot)
+           Lt.MO(tt, pt, ht, Rt.slot)
```

#### 3404. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26492` → after: `L26982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26982) · [Before (L26492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26492)

```diff
-           ee.hA(Qe.slot)
+           tt.fO(pt.slot)
```

#### 3405. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26497-L26498` → after: `L26987-L26988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26987-L26988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26987-L26988) · [Before (L26497-L26498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26497-L26498)

```diff
-           je = Qe && this.call("encoding a chunk", (ee => ee.cA(Qe.slot)));
-         return null !== je && void 0 !== je ? je : ae.encode(ee.data)
+           ht = pt && this.call("encoding a chunk", (tt => tt.TO(pt.slot)));
+         return null !== ht && void 0 !== ht ? ht : At.encode(tt.data)
```

#### 3406. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26505-L26506` → after: `L26995-L26996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R26995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L26995-L26996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L26995-L26996) · [Before (L26505-L26506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26505-L26506)

```diff
-         const je = null !== (ee = null === (Qe = this.dK) || void 0 === Qe ? void 0 : Qe.FA()) && void 0 !== ee ? ee : 0;
-         if (je !== this.held.size) throw new Error(`The chunk store holds ${je} slots for ${this.held.size} arrays`)
+         const ht = null !== (tt = null === (pt = this.Zm) || void 0 === pt ? void 0 : pt.KO()) && void 0 !== tt ? tt : 0;
+         if (ht !== this.held.size) throw new Error(`The chunk store holds ${ht} slots for ${this.held.size} arrays`)
```

#### 3407. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26512` → after: `L27002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27002) · [Before (L26512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26512)

```diff
-         if (!this.dK) return null;
+         if (!this.Zm) return null;
```

#### 3408. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26514` → after: `L27004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27004) · [Before (L26514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26514)

```diff
-           return Qe(this.dK)
+           return pt(this.Zm)
```

#### 3409. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26518` → after: `L27008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27008) · [Before (L26518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26518)

```diff
-           return this.cK(new Error(`The wasm chunk store failed ${ee} (${Qe}), so chunks are plain arrays from now on`)), null
+           return this.Km(new Error(`The wasm chunk store failed ${tt} (${pt}), so chunks are plain arrays from now on`)), null
```

#### 3410. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26527-L26528` → after: `L27017-L27018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27017-L27018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27017-L27018) · [Before (L26527-L26528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26527-L26528)

```diff
-         if (!this.dK) return;
-         this.dK = null;
+         if (!this.Zm) return;
+         this.Zm = null;
```

#### 3411. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26538` → after: `L27028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27028) · [Before (L26538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26538)

```diff
-   41327: (ee, Qe, je) => {
+   41644: (tt, pt, ht) => {
```

#### 3412. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26546` → after: `L27036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27036) · [Before (L26546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26546)

```diff
-   42235: (ee, Qe, je) => {
+   42575: (tt, pt, ht) => {
```

#### 3413. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26548-L26550` → after: `L27038-L27040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27038-L27040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27038-L27040) · [Before (L26548-L26550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26548-L26550)

```diff
-       d: () => we,
-       e: () => Ae,
-       h: () => ie
+       b: () => rt,
+       f: () => Ot,
+       j: () => Tt
```

#### 3414. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26552-L26555` → after: `L27042-L27045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27042-L27045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27042-L27045) · [Before (L26552-L26555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26552-L26555)

```diff
-     var le = je(41344),
-       Me = je(5091),
-       ae = je(41193),
-       Re = je(5088);
+     var Lt = ht(41659),
+       Rt = ht(5308),
+       At = ht(41487),
+       bt = ht(5304);
```

#### 3415. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26561` → after: `L27051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27051) · [Before (L26561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26561)

```diff
-         levels: (0, Me.A)(),
+         levels: (0, Rt.v)(),
```

#### 3416. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26580-L26581` → after: `L27070-L27071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27070-L27071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27070-L27071) · [Before (L26580-L26581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26580-L26581)

```diff
-       const Me = (0, Re.j)();
-       Qe.version === Me && Qe.x === je[0] && Qe.y === je[1] && Qe.z === je[2] || (Qe.levels.set((0, le.h)(ee, je)), Qe.x = je[0], Qe.y = je[1], Qe.z = je[2], Qe.version = Me)
+       const Rt = (0, bt.o)();
+       pt.version === Rt && pt.x === ht[0] && pt.y === ht[1] && pt.z === ht[2] || (pt.levels.set((0, Lt.j)(tt, ht)), pt.x = ht[0], pt.y = ht[1], pt.z = ht[2], pt.version = Rt)
```

#### 3417. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26586` → after: `L27076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27076) · [Before (L26586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26586)

```diff
-       return je.frame !== (0, ae.o)() && Ke(ee, je, ee.qL.nG(Qe)), je.levels
+       return ht.frame !== (0, At.o)() && mt(tt, ht, tt.fC.EY(pt)), ht.levels
```

#### 3418. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26593-L26594` → after: `L27083-L27084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27083-L27084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27083-L27084) · [Before (L26593-L26594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26593-L26594)

```diff
-         const Me = ee.qL.nG(Qe),
-           ae = null === (le = ee.qL.WMe(Qe)) || void 0 === le ? void 0 : le.offset;
+         const Rt = tt.fC.EY(pt),
+           At = null === (Lt = tt.fC.NRt(pt)) || void 0 === Lt ? void 0 : Lt.offset;
```

#### 3419. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26604` → after: `L27094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27094) · [Before (L26604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26604)

```diff
-   41344: (ee, Qe, je) => {
+   41659: (tt, pt, ht) => {
```

#### 3420. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26606-L26611` → after: `L27096-L27101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27096-L27101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27096-L27101) · [Before (L26606-L26611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26606-L26611)

```diff
-       b: () => Ye,
-       f: () => te,
-       h: () => Fe,
-       l: () => Be,
-       m: () => re,
-       p: () => ze
+       e: () => Gt,
+       i: () => jt,
+       j: () => Mt,
+       n: () => lt,
+       r: () => et,
+       s: () => Xt
```

#### 3421. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26613` → after: `L27103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27103) · [Before (L26613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26613)

```diff
-     var le = je(458),
+     var Lt = ht(441),
```

#### 3422. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26615-L26618` → after: `L27105-L27108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27105-L27108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27105-L27108) · [Before (L26615-L26618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26615-L26618)

```diff
-       ae = je(5091),
-       Re = je(40907),
-       ne = je(41175);
-     const Ye = (0, ae.A)().fill(1);
+       At = ht(5308),
+       bt = ht(41223),
+       Ut = ht(41463);
+     const Gt = (0, At.v)().fill(1);
```

#### 3423. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26623-L26630` → after: `L27113-L27120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27113-L27120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27113-L27120) · [Before (L26623-L26630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26623-L26630)

```diff
-     const oe = (0, ae.B)(),
-       Ke = (0, ae.B)(),
-       ie = (0, ae.B)(),
-       Ae = (0, ae.B)(),
-       we = (0, ae.B)(),
-       fe = (0, ae.B)(),
-       Ne = (0, ae.B)(),
-       Pe = (0, ae.B)(),
+     const kt = (0, At.x)(),
+       mt = (0, At.x)(),
+       Tt = (0, At.x)(),
+       Ot = (0, At.x)(),
+       rt = (0, At.x)(),
+       ft = (0, At.x)(),
+       Kt = (0, At.x)(),
+       it = (0, At.x)(),
```

#### 3424. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26634` → after: `L27124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27124) · [Before (L26634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26634)

```diff
-       ve = (0, ae.A)();
+       Qt = (0, At.v)();
```

#### 3425. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26637-L26641` → after: `L27127-L27131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27127-L27131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27127-L27131) · [Before (L26637-L26641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26637-L26641)

```diff
-       const Re = ee.RAe(Qe, je, le);
-       if (!Re || !Re.Ww) return Me[0] = 0, Me[1] = 0, Me[2] = 0, Me[3] = 15, Me;
-       const ne = ee.BK,
-         Ye = ee.QAe(Qe) * ne * ne + ee.QAe(je) * ne + ee.QAe(le);
-       return (0, ae.K)(Re.Ww, Re.Iw, Ye, Me), Me
+       const bt = tt.iOt(pt, ht, Lt);
+       if (!bt || !bt.jr) return Rt[0] = 0, Rt[1] = 0, Rt[2] = 0, Rt[3] = 15, Rt;
+       const Ut = tt.Dm,
+         Gt = tt.TOt(pt) * Ut * Ut + tt.TOt(ht) * Ut + tt.TOt(Lt);
+       return (0, At.H)(bt.jr, bt.sr, Gt, Rt), Rt
```

#### 3426. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26649` → after: `L27139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27139) · [Before (L26649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26649)

```diff
-       return ee <= 0 ? Qe : Qe <= 0 ? ee : ee + (Qe - ee) * je
+       return tt <= 0 ? pt : pt <= 0 ? tt : tt + (pt - tt) * ht
```

#### 3427. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26654` → after: `L27144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27144) · [Before (L26654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26654)

```diff
-         dK: je
+         Zm: ht
```

#### 3428. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26690` → after: `L27180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27180) · [Before (L26690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26690)

```diff
-         dK: ae
+         Zm: At
```

#### 3429. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26696` → after: `L27186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27186) · [Before (L26696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26696)

```diff
-             CK: Re
+             Wm: bt
```

#### 3430. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26702-L26703` → after: `L27192-L27193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27192-L27193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27192-L27193) · [Before (L26702-L26703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26702-L26703)

```diff
-           let ie = null !== (le = Re.skyLightColourOverride) && void 0 !== le ? le : Re.skyLightColour,
-             Ae = null !== (ae = Re.ambientLightColourOverride) && void 0 !== ae ? ae : Re.ambientLightColour;
+           let Tt = null !== (Lt = bt.skyLightColourOverride) && void 0 !== Lt ? Lt : bt.skyLightColour,
+             Ot = null !== (At = bt.ambientLightColourOverride) && void 0 !== At ? At : bt.ambientLightColour;
```

#### 3431. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26705-L26708` → after: `L27195-L27198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27195-L27198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27195-L27198) · [Before (L26705-L26708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26705-L26708)

```diff
-           const we = Math.max(Ye, re, oe) * ne.d;
-           Ye = Math.max(Ye, we), re = Math.max(re, we), oe = Math.max(oe, we), Ye = (0, ne.wb)(Ye), re = (0, ne.wb)(re), oe = (0, ne.wb)(oe);
-           const fe = (0, ne.wb)(Ke);
-           Me().lerp(je, Ae, ie, fe), Ye = (0, ne.n)(Ye, Ae[0]), re = (0, ne.n)(re, Ae[1]), oe = (0, ne.n)(oe, Ae[2]), je[0] = Math.max(Ye, je[0]), je[1] = Math.max(re, je[1]), je[2] = Math.max(oe, je[2])
+           const rt = Math.max(Gt, et, kt) * Ut.h;
+           Gt = Math.max(Gt, rt), et = Math.max(et, rt), kt = Math.max(kt, rt), Gt = (0, Ut.vb)(Gt), et = (0, Ut.vb)(et), kt = (0, Ut.vb)(kt);
+           const ft = (0, Ut.vb)(mt);
+           Rt().lerp(ht, Ot, Tt, ft), Gt = (0, Ut.r)(Gt, Ot[0]), et = (0, Ut.r)(et, Ot[1]), kt = (0, Ut.r)(kt, Ot[2]), ht[0] = Math.max(Gt, ht[0]), ht[1] = Math.max(et, ht[1]), ht[2] = Math.max(kt, ht[2])
```

#### 3432. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26714` → after: `L27204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27204) · [Before (L26714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26714)

```diff
-       if (ee.CK.RN) {
+       if (tt.Wm.pK) {
```

#### 3433. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26737-L26738` → after: `L27227-L27228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27227-L27228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27227-L27228) · [Before (L26737-L26738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26737-L26738)

```diff
-         Re = ee.eZ.aLightLevels;
-       Re && (0, ne.Y)(Re.x, Re.y, Re.z, Re.w, Qe) && Re.fle(je, le, Me, ae)
+         bt = tt.R6.aLightLevels;
+       bt && (0, Ut.$)(bt.x, bt.y, bt.z, bt.w, pt) && bt.MLt(ht, Lt, Rt, At)
```

#### 3434. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26741` → after: `L27231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27231) · [Before (L26741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26741)

```diff
-   41186: (ee, Qe, je) => {
+   41478: (tt, pt, ht) => {
```

#### 3435. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26743-L26746` → after: `L27233-L27236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27233-L27236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27233-L27236) · [Before (L26743-L26746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26743-L26746)

```diff
-       e: () => Me,
-       h: () => Ye,
-       i: () => Re,
-       k: () => ne
+       c: () => Rt,
+       g: () => Gt,
+       j: () => bt,
+       m: () => Ut
```

#### 3436. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26748` → after: `L27238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27238) · [Before (L26748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26748)

```diff
-     var le = je(41087);
+     var Lt = ht(41376);
```

#### 3437. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26765` → after: `L27255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27255) · [Before (L26765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26765)

```diff
-       for (const Qe of ae) Qe.isFrozen && (Qe.checkReadyOnlyOnce = !1, (0, le.ib)(Qe, !1), ee.push(Qe)), (0, le.R)(Qe);
+       for (const pt of At) pt.isFrozen && (pt.checkReadyOnlyOnce = !1, (0, Lt.cb)(pt, !1), tt.push(pt)), (0, Lt.J)(pt);
```

#### 3438. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26768` → after: `L27258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27258) · [Before (L26768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26768)

```diff
-           for (const Qe of ee) ae.has(Qe) && (Qe.checkReadyOnlyOnce = !0, (0, le.ib)(Qe, !0))
+           for (const pt of tt) At.has(pt) && (pt.checkReadyOnlyOnce = !0, (0, Lt.cb)(pt, !0))
```

#### 3439. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26773` → after: `L27263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27263) · [Before (L26773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26773)

```diff
-   41175: (ee, Qe, je) => {
+   41463: (tt, pt, ht) => {
```

#### 3440. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26778-L26779` → after: `L27268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27268) · [Before (L26778-L26779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26778-L26779)

```diff
-       G: () => te,
-       H: () => Ge,
+       F: () => Bt,
```

#### 3441. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26782` → after: `L27271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27271) · [Before (L26782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26782)

```diff
-       M: () => He,
+       O: () => Mt,
```

#### 3442. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26786-L26787` → after: `L27275-L27277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27275-L27277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27275-L27277) · [Before (L26786-L26787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26786-L26787)

```diff
-       Y: () => ne,
-       b: () => Ie,
+       X: () => ut,
+       Z: () => dt,
+       ab: () => Xt,
```

#### 3443. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26793-L26796` → after: `L27282-L27284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27282-L27284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27282-L27284) · [Before (L26793-L26796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26793-L26796)

```diff
-       i: () => We,
-       ib: () => se,
-       kb: () => ye,
-       l: () => ge,
+       hb: () => Nt,
+       k: () => Ft,
+       lb: () => yt,
```

#### 3444. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26798` → after: `L27286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27286) · [Before (L26798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26798)

```diff
-       n: () => ie,
+       o: () => Ct,
```

#### 3445. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26801-L26803` → after: `L27289-L27293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27289-L27293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27289-L27293) · [Before (L26801-L26803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26801-L26803)

```diff
-       sb: () => ae,
-       t: () => Se,
-       wb: () => Ye,
+       qb: () => Ht,
+       r: () => Tt,
+       rb: () => At,
+       u: () => Vt,
+       vb: () => Gt,
```

#### 3446. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26806` → after: `L27296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27296) · [Before (L26806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26806)

```diff
-     var le = je(41069);
+     var Lt = ht(41342);
```

#### 3447. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26809` → after: `L27299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27299) · [Before (L26809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26809)

```diff
-       return "vertex" === Qe ? (0, le.zb)(ee, je) : (0, le.J)(ee, je)
+       return "vertex" === pt ? (0, Lt.Jb)(tt, ht) : (0, Lt.L)(tt, ht)
```

#### 3448. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26813` → after: `L27303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27303) · [Before (L26813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26813)

```diff
-       if (!Number.isFinite(ee)) throw new Error(`Cannot emit ${ee} as a shader float literal`);
+       if (!Number.isFinite(tt)) throw new Error(`Cannot emit ${tt} as a shader float literal`);
```

#### 3449. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26815` → after: `L27305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27305) · [Before (L26815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26815)

```diff
-       return /[.e]/.test(Qe) ? Qe : `${Qe}.0`
+       return /[.e]/.test(pt) ? pt : `${pt}.0`
```

#### 3450. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26829` → after: `L27319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27319) · [Before (L26829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26829)

```diff
-       return `{\n        ${(0,le.w)(ee,Qe,"base",`${je} / (3.0 - 2.0 * ${je})`)}\n        ${(0,le.w)(ee,Qe,"dark","1.0 - base")}\n        ${je} = 1.0 - dark * dark * dark;\n    }`
+       return `{\n        ${(0,Lt.s)(tt,pt,"base",`${ht} / (3.0 - 2.0 * ${ht})`)}\n        ${(0,Lt.s)(tt,pt,"dark","1.0 - base")}\n        ${ht} = 1.0 - dark * dark * dark;\n    }`
```

#### 3451. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26836` → after: `L27326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27326) · [Before (L26836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26836)

```diff
-       return `max(${Qe}, ${(0,le.k)(ee,"vec3",`(${je}) * ${Me}`)})`
+       return `max(${pt}, ${(0,Lt.h)(tt,"vec3",`(${ht}) * ${Rt}`)})`
```

#### 3452. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26844-L26845` → after: `L27334-L27335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27334-L27335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27334-L27335) · [Before (L26844-L26845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26844-L26845)

```diff
-       const je = (0, le.pb)(ee, "uAmbientLightColour");
-       return `${je} + (${Qe}) * (1.0 - ${je})`
+       const ht = (0, Lt.xb)(tt, "uAmbientLightColour");
+       return `${ht} + (${pt}) * (1.0 - ${ht})`
```

#### 3453. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26853` → after: `L27343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27343) · [Before (L26853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26853)

```diff
-       return ce(ee, `heldLight = ${Ae(ee,"heldLight")};\n                ${Qe} = max(${Qe}, heldLight);`)
+       return It(tt, `heldLight = ${Ot(tt,"heldLight")};\n                ${pt} = max(${pt}, heldLight);`)
```

#### 3454. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26857` → after: `L27347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27347) · [Before (L26857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26857)

```diff
-       return ce(ee, `${je} = heldLight;\n                heldLight = ${Ae(ee,"heldLight")};\n                ${Qe} = max(${Qe}, heldLight);`)
+       return It(tt, `${ht} = heldLight;\n                heldLight = ${Ot(tt,"heldLight")};\n                ${pt} = max(${pt}, heldLight);`)
```

#### 3455. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26861-L26865` → after: `L27351-L27355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27351-L27355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27351-L27355) · [Before (L26861-L26865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26861-L26865)

```diff
-       const je = (0, le.pb)(ee, "uHeldLightColour"),
-         Me = (0, le.pb)(ee, "uHeldLightPos"),
-         Re = (0, le.J)(ee, "vPositionW"),
-         ne = (0, le.y)(ee);
-       return `{\n        ${(0,le.w)(ee,"float","maxComponent",`max(${je}.r, max(${je}.g, ${je}.b))`)}\n        if (maxComponent > 0.0) {\n            ${(0,le.w)(ee,"float","coneCos",`${Me}.w`)}\n            ${(0,le.w)(ee,"float","rangeOverride",`${je}.a`)}\n\n            ${(0,le. … [truncated]
+       const ht = (0, Lt.xb)(tt, "uHeldLightColour"),
+         Rt = (0, Lt.xb)(tt, "uHeldLightPos"),
+         bt = (0, Lt.L)(tt, "vPositionW"),
+         Ut = (0, Lt.x)(tt);
+       return `{\n        ${(0,Lt.s)(tt,"float","maxComponent",`max(${ht}.r, max(${ht}.g, ${ht}.b))`)}\n        if (maxComponent > 0.0) {\n            ${(0,Lt.s)(tt,"float","coneCos",`${Rt}.w`)}\n            ${(0,Lt.s)(tt,"float","rangeOverride",`${ht}.a`)}\n\n            ${(0,Lt. … [truncated]
```

#### 3456. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26869` → after: `L27359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27359) · [Before (L26869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26869)

```diff
-       return (0, le.T)(ee) ? "!var finalDiffuse: vec3f=clamp\\(" : "!vec3 finalDiffuse=clamp\\("
+       return (0, Lt.V)(tt) ? "!var finalDiffuse: vec3f=clamp\\(" : "!vec3 finalDiffuse=clamp\\("
```

#### 3457. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26873` → after: `L27363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27363) · [Before (L26873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26873)

```diff
-       return (0, le.T)(ee) ? "var finalDiffuse: vec3f=clamp(" : "vec3 finalDiffuse=clamp("
+       return (0, Lt.V)(tt) ? "var finalDiffuse: vec3f=clamp(" : "vec3 finalDiffuse=clamp("
```

#### 3458. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26886` → after: `L27376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27376) · [Before (L26886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26886)

```diff
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    ${(0,le.rb)(ee,"vTerrainLambert","float","mediump")}\n    #endif\n`
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    ${(0,Lt.Bb)(tt,"vTerrainLambert","float","mediump")}\n    #endif\n`
```

#### 3459. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26890-L26892` → after: `L27380-L27382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27380-L27382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27380-L27382) · [Before (L26890-L26892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26890-L26892)

```diff
-       const je = (0, le.zb)(ee, "vNormalW"),
-         Me = (0, le.pb)(ee, "uDirLights");
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n        ${(0,le.zb)(ee,"vTerrainLambert")} = ${Qe>0?Array.from({length:Qe},((ee,Qe)=>`
+       const ht = (0, Lt.Jb)(tt, "vNormalW"),
+         Rt = (0, Lt.xb)(tt, "uDirLights");
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n        ${(0,Lt.Jb)(tt,"vTerrainLambert")} = ${pt>0?Array.from({length:pt},((tt,pt)=>`
```

#### 3460. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26911-L26914` → after: `L27401-L27404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27401-L27404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27401-L27404) · [Before (L26911-L26914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26911-L26914)

```diff
-       const Qe = (0, le.zb)(ee, "vTerrainLambert"),
-         je = `abs(${(0,le.pb)(ee,"uUnshadedLayers")} - ${(0,le.k)(ee,"vec4","atlasIdxIn")})`,
-         Me = (0, le.k)(ee, "vec4", "0.5");
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    #ifdef BLOXD_TERRAIN_UNSHADED\n        ${Qe} = 1.0;\n    #else\n    #ifdef BLOXD_PLUGIN_ATLAS_TEXTURE\n        if (${(0,le.A)(ee,`any(lessThan(${je}, ${Me}))`,`any(${je} < ${Me})`)}) {\n            ${Qe} = 1.0;\n        }\ … [truncated]
+       const pt = (0, Lt.Jb)(tt, "vTerrainLambert"),
+         ht = `abs(${(0,Lt.xb)(tt,"uUnshadedLayers")} - ${(0,Lt.h)(tt,"vec4","atlasIdxIn")})`,
+         Rt = (0, Lt.h)(tt, "vec4", "0.5");
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    #ifdef BLOXD_TERRAIN_UNSHADED\n        ${pt} = 1.0;\n    #else\n    #ifdef BLOXD_PLUGIN_ATLAS_TEXTURE\n        if (${(0,Lt.A)(tt,`any(lessThan(${ht}, ${Rt}))`,`any(${ht} < ${Rt})`)}) {\n            ${pt} = 1.0;\n        }\ … [truncated]
```

#### 3461. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26918` → after: `L27408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27408) · [Before (L26918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26918)

```diff
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    diffuseBase += ${(0,le.k)(ee,"vec3",(0,le.J)(ee,"vTerrainLambert"))};\n    #endif\n`
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    diffuseBase += ${(0,Lt.h)(tt,"vec3",(0,Lt.L)(tt,"vTerrainLambert"))};\n    #endif\n`
```

#### 3462. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26922-L26924` → after: `L27412-L27414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27412-L27414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27412-L27414) · [Before (L26922-L26924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26922-L26924)

```diff
-       const Qe = (0, le.e)(ee, "aPackedLightLevels", "float", "highp"),
-         je = (0, le.rb)(ee, "vLightLevels", "vec4", "mediump");
-       return (0, le.T)(ee) ? `\n    #ifdef BLOXD_LIGHT_WORD\n    attribute aPackedLightLevels: u32;\n    #endif\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_LIGHT_WORD\n    ${Qe}\n    #endif\n    ${je}\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${Qe}\n    ${je}\n    #end … [truncated]
+       const pt = (0, Lt.d)(tt, "aPackedLightLevels", "float", "highp"),
+         ht = (0, Lt.Bb)(tt, "vLightLevels", "vec4", "mediump");
+       return (0, Lt.V)(tt) ? `\n    #ifdef BLOXD_LIGHT_WORD\n    attribute aPackedLightLevels: u32;\n    #endif\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_LIGHT_WORD\n    ${pt}\n    #endif\n    ${ht}\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${pt}\n    ${ht}\n    #end … [truncated]
```

#### 3463. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26930-L26931` → after: `L27420-L27421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27420-L27421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27420-L27421) · [Before (L26930-L26931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26930-L26931)

```diff
-             const Me = 1 === je ? Qe : `floor(${Qe} / ${ae(je)})`;
-             return `${(0,le.Z)(ee,Me,"16.0")} / 15.0`
+             const Rt = 1 === ht ? pt : `floor(${pt} / ${At(ht)})`;
+             return `${(0,Lt.X)(tt,Rt,"16.0")} / 15.0`
```

#### 3464. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26933` → after: `L27423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27423) · [Before (L26933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26933)

```diff
-           return `{\n        ${(0,le.w)(ee,"vec4","lightLevels",(0,le.k)(ee,"vec4",je(1),je(16),je(256),`floor(${Qe} / 4096.0) / 15.0`))}\n\n        ${(0,le.w)(ee,"float","maxComponent","max(lightLevels.r, max(lightLevels.g, lightLevels.b))")}\n        ${(0,le.w)(ee,"vec3","block … [truncated]
+           return `{\n        ${(0,Lt.s)(tt,"vec4","lightLevels",(0,Lt.h)(tt,"vec4",ht(1),ht(16),ht(256),`floor(${pt} / 4096.0) / 15.0`))}\n\n        ${(0,Lt.s)(tt,"float","maxComponent","max(lightLevels.r, max(lightLevels.g, lightLevels.b))")}\n        ${(0,Lt.s)(tt,"vec3","block … [truncated]
```

#### 3465. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26935-L26936` → after: `L27425-L27426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27425-L27426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27425-L27426) · [Before (L26935-L26936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26935-L26936)

```diff
-         je = (0, le.vb)(ee, "aPackedLightLevels");
-       return (0, le.T)(ee) ? `\n    #ifdef BLOXD_LIGHTING\n    #ifdef BLOXD_LIGHT_WORD\n    ${Qe(`f32(${je} & 0xffffu)`)}\n    #else\n    ${Qe(je)}\n    #endif\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${Qe(je)}\n    #endif\n`
+         ht = (0, Lt.Ib)(tt, "aPackedLightLevels");
+       return (0, Lt.V)(tt) ? `\n    #ifdef BLOXD_LIGHTING\n    #ifdef BLOXD_LIGHT_WORD\n    ${pt(`f32(${ht} & 0xffffu)`)}\n    #else\n    ${pt(ht)}\n    #endif\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${pt(ht)}\n    #endif\n`
```

#### 3466. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26940` → after: `L27430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27430) · [Before (L26940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26940)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,le.rb)(ee,"vLightLevels","vec4","mediump")}\n    #endif\n`
+       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,Lt.Bb)(tt,"vLightLevels","vec4","mediump")}\n    #endif\n`
```

#### 3467. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26944` → after: `L27434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27434) · [Before (L26944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26944)

```diff
-       return (0, le._)(ee, "color", Qe)
+       return (0, Lt.$)(tt, "color", pt)
```

#### 3468. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26948` → after: `L27438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27438) · [Before (L26948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26948)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${(0,le.w)(ee,"vec4","lightLevels",(0,le.J)(ee,"vLightLevels"))}\n        ${re(ee,"vec4","lightLevels")}\n        ${(0,le.w)(ee,"vec3","blockLightContrib",Ae(ee,"lightLevels.rgb"))}\n        ${(0,le.w)(ee,"vec3","skyLightC … [truncated]
+       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${(0,Lt.s)(tt,"vec4","lightLevels",(0,Lt.L)(tt,"vLightLevels"))}\n        ${et(tt,"vec4","lightLevels")}\n        ${(0,Lt.s)(tt,"vec3","blockLightContrib",Ot(tt,"lightLevels.rgb"))}\n        ${(0,Lt.s)(tt,"vec3","skyLightC … [truncated]
```

#### 3469. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26952` → after: `L27442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27442) · [Before (L26952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26952)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    {\n        ${(0,le.w)(ee,"vec3","lightResult",`${(0,le.J)(ee,"vLightAndOpacity")}.xyz`)}\n        ${me(ee,"lightResult")}\n        ${Ue(ee,"lightResult")}\n    }\n    #endif\n    #endif\n`
+       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    {\n        ${(0,Lt.s)(tt,"vec3","lightResult",`${(0,Lt.L)(tt,"vLightAndOpacity")}.xyz`)}\n        ${qt(tt,"lightResult")}\n        ${Wt(tt,"lightResult")}\n    }\n    #endif\n    #endif\n`
```

#### 3470. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26958` → after: `L27448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27448) · [Before (L26958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26958)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,le.w)(ee,"vec4",We,(0,le.J)(ee,"vLightLevels"))}\n    ${re(ee,"vec4",We)}\n    ${(0,le.w)(ee,"vec3",Ce,(0,le.k)(ee,"vec3","0.0"))}\n    {\n        ${(0,le.w)(ee,"vec3","blockLightContrib",Ae(ee,`${We}.rgb`))}\n        ${(0,le.w) … [truncated]
+       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,Lt.s)(tt,"vec4",gt,(0,Lt.L)(tt,"vLightLevels"))}\n    ${et(tt,"vec4",gt)}\n    ${(0,Lt.s)(tt,"vec3",Ft,(0,Lt.h)(tt,"vec3","0.0"))}\n    {\n        ${(0,Lt.s)(tt,"vec3","blockLightContrib",Ot(tt,`${gt}.rgb`))}\n        ${(0,Lt.s) … [truncated]
```

#### 3471. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26963` → after: `L27453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27453) · [Before (L26963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26963)

```diff
-       return `${(0,le.w)(ee,"float","maxComponent",`max(${Qe}.r, max(${Qe}.g, ${Qe}.b))`)}\n        ${(0,le.w)(ee,"vec4","lightLevels",(0,le.k)(ee,"vec4",Ke(ee,`${Qe}.rgb`,"maxComponent"),`${Qe}.w`))}\n        ${re(ee,"vec4","lightLevels")}`
+       return `${(0,Lt.s)(tt,"float","maxComponent",`max(${pt}.r, max(${pt}.g, ${pt}.b))`)}\n        ${(0,Lt.s)(tt,"vec4","lightLevels",(0,Lt.h)(tt,"vec4",mt(tt,`${pt}.rgb`,"maxComponent"),`${pt}.w`))}\n        ${et(tt,"vec4","lightLevels")}`
```

#### 3472. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26967` → after: `L27457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27457) · [Before (L26967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26967)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${He(ee,Qe)}\n        ${(0,le.zb)(ee,Ie)} = lightLevels;\n    }\n    #endif\n`
+       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${Zt(tt,pt)}\n        ${(0,Lt.Jb)(tt,vt)} = lightLevels;\n    }\n    #endif\n`
```

#### 3473. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26971` → after: `L27461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27461) · [Before (L26971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26971)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    ${(0,le.w)(ee,"vec4",We,(0,le.J)(ee,Ie))}\n    ${(0,le.w)(ee,"vec3",Ce,(0,le.k)(ee,"vec3","0.0"))}\n    {\n        ${(0,le.w)(ee,"vec3","lightResult",`${(0,le.J)(ee,"vLightAndOpacity")}.xyz`)}\n        ${pe(e … [truncated]
+       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    ${(0,Lt.s)(tt,"vec4",gt,(0,Lt.L)(tt,vt))}\n    ${(0,Lt.s)(tt,"vec3",Ft,(0,Lt.h)(tt,"vec3","0.0"))}\n    {\n        ${(0,Lt.s)(tt,"vec3","lightResult",`${(0,Lt.L)(tt,"vLightAndOpacity")}.xyz`)}\n        ${ot(t … [truncated]
```

#### 3474. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26975` → after: `L27465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27465) · [Before (L26975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26975)

```diff
-       return `\n    #ifndef V_LIGHT_AND_OPACITY\n        #define V_LIGHT_AND_OPACITY\n        ${(0,le.rb)(ee,"vLightAndOpacity","vec4","mediump")}\n    #endif\n`
+       return `\n    #ifndef V_LIGHT_AND_OPACITY\n        #define V_LIGHT_AND_OPACITY\n        ${(0,Lt.Bb)(tt,"vLightAndOpacity","vec4","mediump")}\n    #endif\n`
```

#### 3475. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26981` → after: `L27471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27471) · [Before (L26981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26981)

```diff
-       return `\n    #ifdef V_TINT_AND_OPACITY\n        #define BLOXD_OPACITY ${je}.a\n    #else\n        ${de(ee)}\n        #define BLOXD_OPACITY ${le}.w\n    #endif\n`
+       return `\n    #ifdef V_TINT_AND_OPACITY\n        #define BLOXD_OPACITY ${ht}.a\n    #else\n        ${wt(tt)}\n        #define BLOXD_OPACITY ${Lt}.w\n    #endif\n`
```

#### 3476. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26985` → after: `L27475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27475) · [Before (L26985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26985)

```diff
-       return `\n    #ifndef V_TINT_AND_OPACITY\n        #define V_TINT_AND_OPACITY\n        ${(0,le.rb)(ee,"vTintAndOpacity","vec4","lowp")}\n    #endif\n`
+       return `\n    #ifndef V_TINT_AND_OPACITY\n        #define V_TINT_AND_OPACITY\n        ${(0,Lt.Bb)(tt,"vTintAndOpacity","vec4","lowp")}\n    #endif\n`
```

#### 3477. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26989-L26990` → after: `L27479-L27480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27479-L27480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27479-L27480) · [Before (L26989-L26990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26989-L26990)

```diff
-       const Qe = `\n            ${(0,le.w)(ee,"vec2","pos",`floor(${(0,le.Z)(ee,"position","4.0")})`)}\n            if (pos.y < 0.5) {\n                     if (pos.x < 0.5) { return  1.0 / 16.0; } \n                else if (pos.x < 1.5) { return  9.0 / 16.0; } \n                 … [truncated]
-       return `\n    #ifndef BAYER_DITHER_FN\n        #define BAYER_DITHER_FN\n        ${(0,le.s)(ee,"float","bayerDither",[{name:"position",type:"vec2"}],Qe)}\n    #endif\n`
+       const pt = `\n            ${(0,Lt.s)(tt,"vec2","pos",`floor(${(0,Lt.X)(tt,"position","4.0")})`)}\n            if (pos.y < 0.5) {\n                     if (pos.x < 0.5) { return  1.0 / 16.0; } \n                else if (pos.x < 1.5) { return  9.0 / 16.0; } \n                 … [truncated]
+       return `\n    #ifndef BAYER_DITHER_FN\n        #define BAYER_DITHER_FN\n        ${(0,Lt.o)(tt,"float","bayerDither",[{name:"position",type:"vec2"}],pt)}\n    #endif\n`
```

#### 3478. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26993` → after: `L27483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27483) · [Before (L26993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26993)

```diff
-   41193: (ee, Qe, je) => {
+   41487: (tt, pt, ht) => {
```

#### 3479. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L26996-L26998` → after: `L27486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27486) · [Before (L26996-L26998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L26996-L26998)

```diff
-       F: () => ve,
-       H: () => Se,
-       b: () => ne,
+       D: () => Yt,
```

#### 3480. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27000` → after: `L27488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27488) · [Before (L27000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27000)

```diff
-       h: () => Pe,
+       g: () => Rt,
```

#### 3481. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27002` → after: `L27490-L27491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27490-L27491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27490-L27491) · [Before (L27002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27002)

```diff
-       l: () => fe,
+       k: () => mt,
+       n: () => ft,
```

#### 3482. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27004-L27006` → after: `L27493-L27496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27493-L27496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27493-L27496) · [Before (L27004-L27006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27004-L27006)

```diff
-       q: () => pe,
-       u: () => Ae,
-       y: () => oe
+       p: () => ot,
+       t: () => Ot,
+       w: () => kt,
+       z: () => Tt
```

#### 3483. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27008` → after: `L27498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27498) · [Before (L27008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27008)

```diff
-     var le = je(41199);
+     var Lt = ht(41495);
```

#### 3484. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27027` → after: `L27517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27517) · [Before (L27027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27027)

```diff
-         const Qe = ee.useUbo ? ee : ee.currentEffect;
+         const pt = tt.useUbo ? tt : tt.currentEffect;
```

#### 3485. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27058` → after: `L27548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27548) · [Before (L27058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27058)

```diff
-         Qe < 0 ? console.warn(`Terrain unshades 4 atlas layers at most: layer ${ee}'s faces stay shaded`) : (this.values[Qe] = ee, this.version++)
+         pt < 0 ? console.warn(`Terrain unshades 4 atlas layers at most: layer ${tt}'s faces stay shaded`) : (this.values[pt] = tt, this.version++)
```

#### 3486. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27080` → after: `L27570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27570) · [Before (L27080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27080)

```diff
-       for (let je = 0; je < ee.lightCount * le.b; je += le.b) Qe += ee.lights[je + le.g.kind] === le.e.directional ? 1 : 0;
+       for (let ht = 0; ht < tt.lightCount * Lt.b; ht += Lt.b) pt += tt.lights[ht + Lt.e.kind] === Lt.d.directional ? 1 : 0;
```

#### 3487. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27088` → after: `L27578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27578) · [Before (L27088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27088)

```diff
-       } = ee, ae = le.g;
+       } = tt, At = Lt.e;
```

#### 3488. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27091` → after: `L27581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27581) · [Before (L27091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27091)

```diff
-         if (Me[ne + ae.kind] !== le.e.directional) continue;
+         if (Rt[Ut + At.kind] !== Lt.d.directional) continue;
```

#### 3489. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27096` → after: `L27586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27586) · [Before (L27096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27096)

```diff
-           oe = re > 0 ? -1 / re : 0;
+           kt = et > 0 ? -1 / et : 0;
```

#### 3490. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27111` → after: `L27601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27601) · [Before (L27111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27111)

```diff
-         this.CK = ee, this.dedup = new ae
+         this.Wm = tt, this.dedup = new At
```

#### 3491. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27114` → after: `L27604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27604) · [Before (L27114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27114)

```diff
-         this.CK.RN && this.dedup.shouldWrite(ee) && function(ee, Qe) {
+         this.Wm.pK && this.dedup.shouldWrite(tt) && function(tt, pt) {
```

#### 3492. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27117` → after: `L27607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27607) · [Before (L27117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27117)

```diff
-         }(ee, this.CK)
+         }(tt, this.Wm)
```

#### 3493. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27124` → after: `L27614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27614) · [Before (L27124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27124)

```diff
-       return Qe || (Qe = new Re(new Float32Array(17)), me.set(ee, Qe)), Qe.due() && (ve(ee, Qe.values), Qe.values[16] = ee.RN ? 1 : 0, Qe.settle()), Qe.version
+       return pt || (pt = new bt(new Float32Array(17)), qt.set(tt, pt)), pt.due() && (Qt(tt, pt.values), pt.values[16] = tt.pK ? 1 : 0, pt.settle()), pt.version
```

#### 3494. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27129` → after: `L27619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27619) · [Before (L27129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27129)

```diff
-       Qe[0] = ee.voe[0], Qe[1] = ee.voe[1], Qe[2] = ee.voe[2], Qe[3] = ee.yKe, Qe[4] = ee.Soe[0], Qe[5] = ee.Soe[1], Qe[6] = ee.Soe[2], Qe[7] = ee.WKe, Se(ee, Qe, 8, Qe, 12)
+       pt[0] = tt.xkt[0], pt[1] = tt.xkt[1], pt[2] = tt.xkt[2], pt[3] = tt.UTt, pt[4] = tt.Hkt[0], pt[5] = tt.Hkt[1], pt[6] = tt.Hkt[2], pt[7] = tt.ATt, Yt(tt, pt, 8, pt, 12)
```

#### 3495. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27134-L27135` → after: `L27624-L27625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27624-L27625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27624-L27625) · [Before (L27134-L27135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27134-L27135)

```diff
-       const ne = null !== (ae = ee.skyLightColourOverride) && void 0 !== ae ? ae : ee.skyLightColour,
-         Ye = null !== (Re = ee.ambientLightColourOverride) && void 0 !== Re ? Re : ee.ambientLightColour,
+       const Ut = null !== (At = tt.skyLightColourOverride) && void 0 !== At ? At : tt.skyLightColour,
+         Gt = null !== (bt = tt.ambientLightColourOverride) && void 0 !== bt ? bt : tt.ambientLightColour,
```

#### 3496. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27143` → after: `L27633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27633) · [Before (L27143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27143)

```diff
-   41061: (ee, Qe, je) => {
+   41340: (tt, pt, ht) => {
```

#### 3497. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27146` → after: `L27636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27636) · [Before (L27146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27146)

```diff
-         [`BLOXD_PLUGIN_${ee}`]: !0
+         [`BLOXD_PLUGIN_${tt}`]: !0
```

#### 3498. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27153` → after: `L27643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27643) · [Before (L27153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27153)

```diff
-   41160: (ee, Qe, je) => {
+   41439: (tt, pt, ht) => {
```

#### 3499. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27155` → after: `L27645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27645) · [Before (L27155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27155)

```diff
-       d: () => Ye
+       b: () => Gt
```

#### 3500. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27157` → after: `L27647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27647) · [Before (L27157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27157)

```diff
-     var le = je(41069);
+     var Lt = ht(41342);
```

#### 3501. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27180` → after: `L27670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27670) · [Before (L27180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27180)

```diff
-           if (void 0 === Qe) throw new Error(`Cannot size uniform of type "${ee}" - add it to UNIFORM_COMPONENTS`);
+           if (void 0 === pt) throw new Error(`Cannot size uniform of type "${tt}" - add it to UNIFORM_COMPONENTS`);
```

#### 3502. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27183-L27184` → after: `L27673-L27674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27673-L27674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27673-L27674) · [Before (L27183-L27184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27183-L27184)

```diff
-         if (ee.arraySize && je > 4 && 16 !== je) throw new Error(`Uniform "${ee.name}" cannot be an array of "${ee.type}"`);
-         const ne = (0, le.T)(Qe) ? function(ee) {
+         if (tt.arraySize && ht > 4 && 16 !== ht) throw new Error(`Uniform "${tt.name}" cannot be an array of "${tt.type}"`);
+         const Ut = (0, Lt.V)(pt) ? function(tt) {
```

#### 3503. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27186` → after: `L27676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27676) · [Before (L27186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27186)

```diff
-           if (!ae.has(Qe)) throw new Error(`Uniform type "${ee}" has no WGSL form - MaterialPluginManager would emit "${Qe}f"`);
+           if (!At.has(pt)) throw new Error(`Uniform type "${tt}" has no WGSL form - MaterialPluginManager would emit "${pt}f"`);
```

#### 3504. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27199` → after: `L27689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27689) · [Before (L27199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27199)

```diff
-       if ((0, le.T)(je)) return {
+       if ((0, Lt.V)(ht)) return {
```

#### 3505. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27204-L27205` → after: `L27694-L27695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27694-L27695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27694-L27695) · [Before (L27204-L27205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27204-L27205)

```diff
-           const Qe = ee.arraySize ? `[${ee.arraySize}]` : "";
-           return `uniform ${ee.type} ${ee.name}${Qe};`
+           const pt = tt.arraySize ? `[${tt.arraySize}]` : "";
+           return `uniform ${tt.type} ${tt.name}${pt};`
```

#### 3506. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27210` → after: `L27700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27700) · [Before (L27210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27210)

```diff
-         if (Qe) throw new Error(`Fragment uniform "${Qe.name}" must not be highp`)
+         if (pt) throw new Error(`Fragment uniform "${pt.name}" must not be highp`)
```

#### 3507. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27225` → after: `L27715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27715) · [Before (L27225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27225)

```diff
-   41113: (ee, Qe, je) => {
+   41398: (tt, pt, ht) => {
```

#### 3508. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27232` → after: `L27720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27720) · [Before (L27232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27232)

```diff
-       J: () => qe,
+       L: () => Yt,
```

#### 3509. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27234-L27236` → after: `L27722-L27723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27722-L27723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27722-L27723) · [Before (L27234-L27236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27234-L27236)

```diff
-       P: () => ze,
-       S: () => Le,
-       T: () => Je,
+       N: () => ut,
+       R: () => It,
```

#### 3510. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27238-L27239` → after: `L27725-L27729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27725-L27729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27725-L27729) · [Before (L27238-L27239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27238-L27239)

```diff
-       d: () => Te,
-       e: () => ie,
+       W: () => st,
+       Z: () => Pt,
+       b: () => dt,
+       bb: () => Ct,
+       f: () => Tt,
```

#### 3511. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27241` → after: `L27731-L27732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27731-L27732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27731-L27732) · [Before (L27241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27241)

```diff
-       j: () => Pe,
+       k: () => it,
+       l: () => Wt,
```

#### 3512. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27243` → after: `L27734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27734) · [Before (L27243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27243)

```diff
-       p: () => Be,
+       q: () => rt,
```

#### 3513. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27247` → after: `L27737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27737) · [Before (L27247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27247)

```diff
-       x: () => Ae
+       z: () => Ot
```

#### 3514. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27249-L27260` → after: `L27739-L27750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27739-L27750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27739-L27750) · [Before (L27249-L27260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27249-L27260)

```diff
-     var le = je(41040),
-       Me = je(40907),
-       ae = je(41077),
-       Re = je(41120),
-       ne = je(41087),
-       Ye = je(41099),
-       re = je(41094),
-       oe = je(41092),
-       Ke = je(41128);
- 
-     function ie(ee) {
-       const Qe = (0, ne.fb)(ee);
+     var Lt = ht(41327),
+       Rt = ht(41223),
+       At = ht(41356),
+       bt = ht(41406),
+       Ut = ht(41376),
+       Gt = ht(41388),
+       et = ht(41384),
+       kt = ht(41378),
+       mt = ht(41412);
+ 
+     function Tt(tt) {
+       const pt = (0, Ut.$)(tt);
```

#### 3515. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27262` → after: `L27752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27752) · [Before (L27262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27262)

```diff
-       const je = new ne.n(ee.name);
+       const ht = new Ut.k(tt.name);
```

#### 3516. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27271-L27272` → after: `L27761-L27762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27761-L27762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27761-L27762) · [Before (L27271-L27272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27271-L27272)

```diff
-         if (je) throw new Error(`${Qe.name} has textures adopt does not take`);
-         (0, ne.lb)(ee, "diffuseTexture", Qe.diffuseTexture ? Ae(Qe.diffuseTexture) : null), (0, ne.lb)(ee, "opacityTexture", Qe.opacityTexture ? Ae(Qe.opacityTexture) : null), (0, ne.lb)(ee, "emissiveTexture", Qe.emissiveTexture ? Ae(Qe.emissiveTexture) : null),
+         if (ht) throw new Error(`${pt.name} has textures adopt does not take`);
+         (0, Ut.db)(tt, "diffuseTexture", pt.diffuseTexture ? Ot(pt.diffuseTexture) : null), (0, Ut.db)(tt, "opacityTexture", pt.opacityTexture ? Ot(pt.opacityTexture) : null), (0, Ut.db)(tt, "emissiveTexture", pt.emissiveTexture ? Ot(pt.emissiveTexture) : null),
```

#### 3517. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27276-L27277` → after: `L27766-L27767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27766-L27767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27766-L27767) · [Before (L27276-L27277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27276-L27277)

```diff
-             const Me = le.getClassName() === oe.b.className,
-               Re = Me ? oe.b : (0, ae.h)(le.name),
+             const Rt = Lt.getClassName() === kt.d.className,
+               bt = Rt ? kt.d : (0, At.h)(Lt.name),
```

#### 3518. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27279` → after: `L27769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27769) · [Before (L27279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27279)

```diff
-             if (!Re || Me && ne) throw new Error(`${Qe.name}'s plugin ${le.name} has no model feature`);
+             if (!bt || Rt && Ut) throw new Error(`${pt.name}'s plugin ${Lt.name} has no model feature`);
```

#### 3519. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27294` → after: `L27784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27784) · [Before (L27294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27294)

```diff
-       const le = (0, Ye.cb)(ee);
+       const Lt = (0, Gt._)(tt);
```

#### 3520. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27297` → after: `L27787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27787) · [Before (L27297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27297)

```diff
-         ae = null !== (Qe = Me.url) && void 0 !== Qe ? Qe : "",
+         At = null !== (pt = Rt.url) && void 0 !== pt ? pt : "",
```

#### 3521. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27302` → after: `L27792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27792) · [Before (L27302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27302)

```diff
-           data: ArrayBuffer.isView(Re) ? Re : null
+           data: ArrayBuffer.isView(bt) ? bt : null
```

#### 3522. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27307` → after: `L27797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27797) · [Before (L27307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27307)

```diff
-         re = new Ye.k(ee.isCube ? "cube" : ee.is2DArray ? "2d-array" : "2d", ne, {
+         et = new Gt.h(tt.isCube ? "cube" : tt.is2DArray ? "2d-array" : "2d", Ut, {
```

#### 3523. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27312` → after: `L27802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27802) · [Before (L27312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27312)

```diff
-           invertY: null !== (je = ee.invertY) && void 0 !== je ? je : null
+           invertY: null !== (ht = tt.invertY) && void 0 !== ht ? ht : null
```

#### 3524. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27314` → after: `L27804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27804) · [Before (L27314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27314)

```diff
-       return re.hasAlpha = ee.hasAlpha, re.level = ee.level, re.uvSet = ee.coordinatesIndex, re.getAlphaFromRGB = ee.getAlphaFromRGB, re.optimizeUVAllocation = ee.optimizeUVAllocation, re.invertZ = ee.invertZ, re.matrix.set(he(ee)), (0, Ye.J)(re, ee), re
+       return et.hasAlpha = tt.hasAlpha, et.level = tt.level, et.uvSet = tt.coordinatesIndex, et.getAlphaFromRGB = tt.getAlphaFromRGB, et.optimizeUVAllocation = tt.optimizeUVAllocation, et.invertZ = tt.invertZ, et.matrix.set(Bt(tt)), (0, Gt.F)(et, tt), et
```

#### 3525. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27320` → after: `L27810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27810) · [Before (L27320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27320)

```diff
-       return null !== (Qe = (0, Ye._)(ee)) && void 0 !== Qe ? Qe : Ne(ee)
+       return null !== (pt = (0, Gt.W)(tt)) && void 0 !== pt ? pt : Kt(tt)
```

#### 3526. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27328` → after: `L27818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27818) · [Before (L27328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27328)

```diff
-       return (0, re.e)(ee).canvas(ee, Qe, je)
+       return (0, et.d)(tt).canvas(tt, pt, ht)
```

#### 3527. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27350` → after: `L27840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27840) · [Before (L27350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27350)

```diff
-       ee.released || ((0, Re.h)(ee.source.canvas), null === (le = ee.mirror) || void 0 === le || le.update(Qe, je), (0, Ye.o)(ee, Qe, je))
+       tt.released || ((0, bt.i)(tt.source.canvas), null === (Lt = tt.mirror) || void 0 === Lt || Lt.update(pt, ht), (0, Gt.j)(tt, pt, ht))
```

#### 3528. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27367-L27368` → after: `L27857-L27858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27857-L27858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27857-L27858) · [Before (L27367-L27368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27367-L27368)

```diff
-       null === je || void 0 === je || je.Dw().updateTextureSamplingMode(Qe, je, !1);
-       const le = (0, Ye.cb)(ee);
+       null === ht || void 0 === ht || ht.Vr().updateTextureSamplingMode(pt, ht, !1);
+       const Lt = (0, Gt._)(tt);
```

#### 3529. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27378` → after: `L27868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27868) · [Before (L27378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27378)

```diff
-       return Qe._cachedTextureMatrix = void 0, Qe._rowGenerationMatrix = void 0, Qe._cachedUOffset = Number.NaN, Qe.yE = () => null, Qe.getTextureMatrix().m
+       return pt._cachedTextureMatrix = void 0, pt._rowGenerationMatrix = void 0, pt._cachedUOffset = Number.NaN, pt.bJ = () => null, pt.getTextureMatrix().m
```

#### 3530. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27381` → after: `L27871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27871) · [Before (L27381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27381)

```diff
-       Fe = [Me.Qf.Zero(), Me.Qf.Zero(), Me.Qf.Zero()];
+       Mt = [Rt.ar.Zero(), Rt.ar.Zero(), Rt.ar.Zero()];
```

#### 3531. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27399-L27400` → after: `L27889-L27890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27889-L27890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27889-L27890) · [Before (L27399-L27400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27399-L27400)

```diff
-         ]) Me.Qf.TransformCoordinatesFromFloatsToRef(Ae * ae - Ye * ae, we * Re - re * Re, -.5, Ge, fe), fe.x += Ye * ae + je, fe.y += re * Re + le, fe.z += .5;
-       Ke.Zre(oe), ie.Zre(oe), ee.set([Ke.x, Ke.y, Ke.z, 0, ie.x, ie.y, ie.z, 0, oe.x, oe.y, oe.z, 0, 0, 0, 0, 1])
+         ]) Rt.ar.TransformCoordinatesFromFloatsToRef(Ot * At - Gt * At, rt * bt - et * bt, -.5, Dt, ft), ft.x += Gt * At + ht, ft.y += et * bt + Lt, ft.z += .5;
+       mt.Ikt(kt), Tt.Ikt(kt), tt.set([mt.x, mt.y, mt.z, 0, Tt.x, Tt.y, Tt.z, 0, kt.x, kt.y, kt.z, 0, 0, 0, 0, 1])
```

#### 3532. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27404` → after: `L27894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27894) · [Before (L27404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27404)

```diff
-       const je = (0, ne.fb)(ee),
+       const ht = (0, Ut.$)(tt),
```

#### 3533. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27408` → after: `L27898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27898) · [Before (L27408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27408)

```diff
-         const ee = (0, Ye.I)(le.matrix);
+         const tt = (0, Gt.D)(Lt.matrix);
```

#### 3534. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27410` → after: `L27900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27900) · [Before (L27410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27410)

```diff
-         if (le.optimizeUVAllocation = !1, Me && (Me.optimizeUVAllocation = !1), ee)(0, ne.bb)(je), null === Me || void 0 === Me || null === (ae = Me.yE()) || void 0 === ae || ae.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(Me)))
+         if (Lt.optimizeUVAllocation = !1, Rt && (Rt.optimizeUVAllocation = !1), tt)(0, Ut.Z)(ht), null === Rt || void 0 === Rt || null === (At = Rt.bJ()) || void 0 === At || At.markAllMaterialsAsDirty(1, (tt => tt.hasTexture(Rt)))
```

#### 3535. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27418-L27419` → after: `L27908-L27909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27908-L27909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27908-L27909) · [Before (L27418-L27419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27418-L27419)

```diff
-       (0, ne.C)(ee, Qe), Qe.sE.addOnce((() => {
-         (0, ne.$)(ee)
+       (0, Ut.w)(tt, pt), pt.iJ.addOnce((() => {
+         (0, Ut.W)(tt)
```

#### 3536. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27436` → after: `L27926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27926) · [Before (L27436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27436)

```diff
-           ee[Qe] = null !== (Me = null === je || void 0 === je ? void 0 : je.mirror) && void 0 !== Me ? Me : null;
+           tt[pt] = null !== (Rt = null === ht || void 0 === ht ? void 0 : ht.mirror) && void 0 !== Rt ? Rt : null;
```

#### 3537. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27445` → after: `L27935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27935) · [Before (L27445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27445)

```diff
-         le = !je || je instanceof Ye.k ? Qe : {
+         Lt = !ht || ht instanceof Gt.h ? pt : {
```

#### 3538. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27447` → after: `L27937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27937) · [Before (L27447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27447)

```diff
-           diffuseTexture: (0, Ye.v)(ee.yE(), je)
+           diffuseTexture: (0, Gt.r)(tt.bJ(), ht)
```

#### 3539. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27449-L27450` → after: `L27939-L27940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27939-L27940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27939-L27940) · [Before (L27449-L27450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27449-L27450)

```diff
-         Me = (0, ne.fb)(ee);
-       if (Me)(0, ne.nb)(Me, le);
+         Rt = (0, Ut.$)(tt);
+       if (Rt)(0, Ut.fb)(Rt, Lt);
```

#### 3540. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27463` → after: `L27953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27953) · [Before (L27463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27463)

```diff
-       ee.freeze(), (0, ne.ib)(ee, !0)
+       tt.freeze(), (0, Ut.cb)(tt, !0)
```

#### 3541. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27467` → after: `L27957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27957) · [Before (L27467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27467)

```diff
-       ee.unfreeze(), (0, ne.ib)(ee, !1)
+       tt.unfreeze(), (0, Ut.cb)(tt, !1)
```

#### 3542. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27472` → after: `L27962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27962) · [Before (L27472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27472)

```diff
-       const le = null !== (je = (0, Ke.d)(ee)) && void 0 !== je ? je : new Ke.b(ee),
+       const Lt = null !== (ht = (0, mt.d)(tt)) && void 0 !== ht ? ht : new mt.c(tt),
```

#### 3543. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27482` → after: `L27972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27972) · [Before (L27482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27482)

```diff
-   41287: (ee, Qe, je) => {
+   41586: (tt, pt, ht) => {
```

#### 3544. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27484` → after: `L27974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27974) · [Before (L27484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27484)

```diff
-       return ee instanceof Float32Array ? ee : new Float32Array(ee)
+       return tt instanceof Float32Array ? tt : new Float32Array(tt)
```

#### 3545. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27488` → after: `L27978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27978) · [Before (L27488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27488)

```diff
-       return ee instanceof Uint16Array ? ee : new Uint16Array(ee)
+       return tt instanceof Uint16Array ? tt : new Uint16Array(tt)
```

#### 3546. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27493` → after: `L27983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27983) · [Before (L27493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27493)

```diff
-         Ww: Qe
+         jr: pt
```

#### 3547. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27497` → after: `L27987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27987) · [Before (L27497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27497)

```diff
-         Ww: Me(Qe)
+         jr: Rt(pt)
```

#### 3548. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27501-L27503` → after: `L27991-L27993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27991-L27993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27991-L27993) · [Before (L27501-L27503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27501-L27503)

```diff
-       d: () => le,
-       h: () => ae,
-       j: () => Me
+       e: () => Lt,
+       f: () => At,
+       h: () => Rt
```

#### 3549. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27506` → after: `L27996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27996) · [Before (L27506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27506)

```diff
-   41890: (ee, Qe, je) => {
+   42243: (tt, pt, ht) => {
```

#### 3550. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27509` → after: `L27999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R27999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L27999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L27999) · [Before (L27509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27509)

```diff
-       f: () => we
+       h: () => rt
```

#### 3551. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27511-L27516` → after: `L28001-L28006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28001-L28006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28001-L28006) · [Before (L27511-L27516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27511-L27516)

```diff
-     var le = je(40907),
-       Me = je(41218),
-       ae = je(41222),
-       Re = je(41032),
-       ne = je(41245);
-     const Ye = new Me.k,
+     var Lt = ht(41223),
+       Rt = ht(41515),
+       At = ht(41517),
+       bt = ht(41323),
+       Ut = ht(41543);
+     const Gt = new Rt.i,
```

#### 3552. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27521` → after: `L28011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28011) · [Before (L27521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27521)

```diff
-       return ee.AN && ee.isEnabled() && !ee.uMe
+       return tt.GK && tt.isEnabled() && !tt.hAt
```

#### 3553. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27528-L27529` → after: `L28018-L28019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28018-L28019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28018-L28019) · [Before (L27528-L27529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27528-L27529)

```diff
-       } = ee.model, Ye = null === (Me = ne.parts[je]) || void 0 === Me ? void 0 : Me.geometry, re = Ye && (0, ae.i)(Ye), oe = ne.parts[je].tN;
-       if (null === Ye || void 0 === Ye || !Ye.live || !re || (null === (Re = Qe.material) || void 0 === Re ? void 0 : Re.fillMode) > 2) throw new Error(`${Qe.name} is a handle without live parts in a triangle fill mode, which a pick needs`);
+       } = tt.model, Gt = null === (Rt = Ut.parts[ht]) || void 0 === Rt ? void 0 : Rt.geometry, et = Gt && (0, At.k)(Gt), kt = Ut.parts[ht].CK;
+       if (null === Gt || void 0 === Gt || !Gt.live || !et || (null === (bt = pt.material) || void 0 === bt ? void 0 : bt.fillMode) > 2) throw new Error(`${pt.name} is a handle without live parts in a triangle fill mode, which a pick needs`);
```

#### 3554. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27533` → after: `L28023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28023) · [Before (L27533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27533)

```diff
-         le.tN[2 * ae] = oe[4 * ae], le.tN[2 * ae + 1] = oe[4 * ae] + oe[4 * ae + 1], le.boxes.set(null !== (Ke = null === (ie = Qe.partBoxes) || void 0 === ie ? void 0 : ie.subarray(6 * ae, 6 * ae + 6)) && void 0 !== Ke ? Ke : [...Ye.boundsMin, ...Ye.boundsMax], 6 * ae)
+         Lt.CK[2 * At] = kt[4 * At], Lt.CK[2 * At + 1] = kt[4 * At] + kt[4 * At + 1], Lt.boxes.set(null !== (mt = null === (Tt = pt.partBoxes) || void 0 === Tt ? void 0 : Tt.subarray(6 * At, 6 * At + 6)) && void 0 !== mt ? mt : [...Gt.boundsMin, ...Gt.boundsMax], 6 * At)
```

#### 3555. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27539` → after: `L28029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28029) · [Before (L27539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27539)

```diff
-       if (!ee.hf) return ee.KN.pickWithRay(Qe, Ke);
+       if (!tt.ff) return tt.bK.pickWithRay(pt, mt);
```

#### 3556. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27544` → after: `L28034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28034) · [Before (L27544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27544)

```diff
-       (0, ae.e)(Qe, re);
+       (0, At.d)(pt, et);
```

#### 3557. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27547` → after: `L28037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28037) · [Before (L27547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27547)

```diff
-         distance: 0,
+         LO: 0,
```

#### 3558. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27554-L27555` → after: `L28044-L28045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28044-L28045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28044-L28045) · [Before (L27554-L27555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27554-L27555)

```diff
-         if (!je.pickable(ae) || !Ke(we) || null === (Ae = we.metadata) || void 0 === Ae || !Ae[ne.h] || we.metadata[ne.n]) continue;
-         const fe = je.pickRow(ae, re, Qe.epsilon, Me, ie(ee, we, ae, Ye), oe); - 1 !== fe && (!Re.hit || fe < Re.distance || fe === Re.distance && we.uniqueId < Re.pickedMesh.uniqueId) && (Re = {
+         if (!ht.pickable(At) || !mt(rt) || null === (Ot = rt.metadata) || void 0 === Ot || !Ot[Ut.i] || rt.metadata[Ut.q]) continue;
+         const ft = ht.pickRow(At, et, pt.epsilon, Rt, Tt(tt, rt, At, Gt), kt); - 1 !== ft && (!bt.hit || ft < bt.LO || ft === bt.LO && rt.uniqueId < bt.pickedMesh.uniqueId) && (bt = {
```

#### 3559. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27557-L27558` → after: `L28047-L28048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28047-L28048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28047-L28048) · [Before (L27557-L27558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27557-L27558)

```diff
-           distance: fe,
-           pickedPoint: new le.Qf(oe[0], oe[1], oe[2]),
+           LO: ft,
+           pickedPoint: new Lt.ar(kt[0], kt[1], kt[2]),
```

#### 3560. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27570-L27572` → after: `L28060-L28062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28060-L28062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28060-L28062) · [Before (L27570-L27572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27570-L27572)

```diff
-         Ye = le.Qf.TransformCoordinatesFromFloatsToRef(ae, ne, -1, Me, new le.Qf),
-         re = le.Qf.TransformCoordinatesFromFloatsToRef(ae, ne, 1 - 1e-8, Me, new le.Qf);
-       return new Re.i(Ye, re.Zre(Ye).normalize())
+         Gt = Lt.ar.TransformCoordinatesFromFloatsToRef(At, Ut, -1, Rt, new Lt.ar),
+         et = Lt.ar.TransformCoordinatesFromFloatsToRef(At, Ut, 1 - 1e-8, Rt, new Lt.ar);
+       return new bt.d(Gt, et.Ikt(Gt).normalize())
```

#### 3561. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27575` → after: `L28065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28065) · [Before (L27575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27575)

```diff
-   41363: (ee, Qe, je) => {
+   41686: (tt, pt, ht) => {
```

#### 3562. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27579` → after: `L28069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28069) · [Before (L27579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27579)

```diff
-     var le = je(41212);
+     var Lt = ht(41508);
```

#### 3563. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27582` → after: `L28072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28072) · [Before (L27582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27582)

```diff
-       (0, le.o)(ee, Qe, je, Me), ae && ee.JK.set(ae[0], ae[1], ae[2]), Re && ee.rotation.set(Re[0], Re[1], Re[2])
+       (0, Lt.n)(tt, pt, ht, Rt), At && tt.sm.set(At[0], At[1], At[2]), bt && tt.rotation.set(bt[0], bt[1], bt[2])
```

#### 3564. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27585` → after: `L28075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28075) · [Before (L27585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27585)

```diff
-   41367: (ee, Qe, je) => {
+   41689: (tt, pt, ht) => {
```

#### 3565. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27589-L27590` → after: `L28078-L28080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28078-L28080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28078-L28080) · [Before (L27589-L27590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27589-L27590)

```diff
-       i: () => ie,
-       k: () => Ke,
+       g: () => Gt,
+       h: () => Tt,
+       l: () => mt,
```

#### 3566. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27592` → after: `L28082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28082) · [Before (L27592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27592)

```diff
-       r: () => oe
+       q: () => kt
```

#### 3567. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27594-L27597` → after: `L28084-L28087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28084-L28087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28084-L28087) · [Before (L27594-L27597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27594-L27597)

```diff
-     var le = je(41199),
-       Me = je(41369),
-       ae = je(41087);
-     var Re = je(41113);
+     var Lt = ht(41495),
+       Rt = ht(41698),
+       At = ht(41376);
+     var bt = ht(41398);
```

#### 3568. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27601` → after: `L28091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28091) · [Before (L27601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27601)

```diff
-         xi: Qe
+         FT: pt
```

#### 3569. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27605-L27607` → after: `L28095-L28097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28095-L28097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28095-L28097) · [Before (L27605-L27607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27605-L27607)

```diff
-         LQe: ae
-       } = ee.model.zQe, Re = je.rQe();
-       le[0] = Re[0], le[1] = Re[1], le[2] = Re[2], 0 !== je.Xee ? (Me[0] = je.pitch + je.FN[0] + je.cameraRotationOffset[0], Me[1] = je.heading + je.FN[1] + je.cameraRotationOffset[1], Me[2] = je.GK + je.FN[2] + je.cameraRotationOffset[2]) : (Me[0] = je.pitch + je.FN[0], Me[1] =  … [truncated]
+         Zpt: At
+       } = tt.model.vpt, bt = ht.Kpt();
+       Lt[0] = bt[0], Lt[1] = bt[1], Lt[2] = bt[2], 0 !== ht.Jtt ? (Rt[0] = ht.pitch + ht.DK[0] + ht.cameraRotationOffset[0], Rt[1] = ht.heading + ht.DK[1] + ht.cameraRotationOffset[1], Rt[2] = ht.Im + ht.DK[2] + ht.cameraRotationOffset[2]) : (Rt[0] = ht.pitch + ht.DK[0], Rt[1] =  … [truncated]
```

#### 3570. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27616` → after: `L28106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28106) · [Before (L27616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27616)

```diff
-       Me.fogMode = 3, Me.fogStart = Qe, Me.fogEnd = je, Me.fogColour.set(le), ee.woe.setBabylonFog(ee, Qe, je, le)
+       Rt.fogMode = 3, Rt.fogStart = pt, Rt.fogEnd = ht, Rt.fogColour.set(Lt), tt.Fkt.setBabylonFog(tt, pt, ht, Lt)
```

#### 3571. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27624` → after: `L28114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28114) · [Before (L27624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27624)

```diff
-         ae = le.g;
+         At = Lt.e;
```

#### 3572. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27627` → after: `L28117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28117) · [Before (L27627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27627)

```diff
-         Me.lights[ee + ae.kind] = le.e.directional, Me.lights[ee + ae.vector] = je[Re][0], Me.lights[ee + ae.vector + 1] = je[Re][1], Me.lights[ee + ae.vector + 2] = je[Re][2], Me.lights.fill(re[Re], ee + ae.diffuse, ee + ae.specular + 3), Me.lights[ee + ae.range] = Number.MAX_VA … [truncated]
+         Rt.lights[tt + At.kind] = Lt.d.directional, Rt.lights[tt + At.vector] = ht[bt][0], Rt.lights[tt + At.vector + 1] = ht[bt][1], Rt.lights[tt + At.vector + 2] = ht[bt][2], Rt.lights.fill(et[bt], tt + At.diffuse, tt + At.specular + 3), Rt.lights[tt + At.range] = Number.MAX_VA … [truncated]
```

#### 3573. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27633` → after: `L28123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28123) · [Before (L27633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27633)

```diff
-       ee.TKe = Qe(ee, "camScreen", (0, Me.k)({
+       tt.pTt = pt(tt, "camScreen", (0, Rt.j)({
```

#### 3574. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27636-L27637` → after: `L28126-L28127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28126-L28127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28126-L28127) · [Before (L27636-L27637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27636-L27637)

```diff
-       })), ee.TKe.ef = !0, ee.TKe.position.set(0, 0, ee.model.zQe.near + 1 / 512), ee.TKe.parent = ee.camera, ee.fN(ee.TKe);
-       const je = (0, ae.s)("camera_screen_mat", ee.KN);
+       })), tt.pTt.zr = !0, tt.pTt.position.set(0, 0, tt.model.vpt.near + 1 / 512), tt.pTt.parent = tt.camera, tt.kK(tt.pTt);
+       const ht = (0, At.q)("camera_screen_mat", tt.bK);
```

#### 3575. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27639` → after: `L28129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28129) · [Before (L27639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27639)

```diff
-       ee.UKe = je.mirror, (le = ee.UKe).uniqueId = Number.MAX_SAFE_INTEGER, (0, ae.fb)(le).uniqueId = Number.MAX_SAFE_INTEGER, (0, ae.nb)(je, {
+       tt.hTt = ht.mirror, (Lt = tt.hTt).uniqueId = Number.MAX_SAFE_INTEGER, (0, At.$)(Lt).uniqueId = Number.MAX_SAFE_INTEGER, (0, At.fb)(ht, {
```

#### 3576. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27644` → after: `L28134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28134) · [Before (L27644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27644)

```diff
-       }), ee.TKe.sG(!1), (0, Re.m)(ee.UKe), ee.TKe.material = ee.UKe
+       }), tt.pTt.RD(!1), (0, bt.l)(tt.hTt), tt.pTt.material = tt.hTt
```

#### 3577. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27647` → after: `L28137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28137) · [Before (L27647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27647)

```diff
-   41212: (ee, Qe, je) => {
+   41508: (tt, pt, ht) => {
```

#### 3578. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27649` → after: `L28139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28139) · [Before (L27649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27649)

```diff
-       b: () => Ne,
+       c: () => Kt,
```

#### 3579. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27651` → after: `L28141-L28142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28141-L28142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28141-L28142) · [Before (L27651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27651)

```diff
-       f: () => Pe,
+       e: () => it,
+       h: () => Yt,
```

#### 3580. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27654-L27655` → after: `L28145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28145) · [Before (L27654-L27655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27654-L27655)

```diff
-       o: () => me,
-       r: () => pe
+       p: () => ot
```

#### 3581. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L27657-L27661` → after: `L28147-L28151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R28147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L28147-L28151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L28147-L28151) · [Before (L27657-L27661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L27657-L27661)

```diff
-     var le = je(40907),
-       Me = je(41208),
-       ae = je(41233),
-       Re = je(41218),
-       ne = je(41240);
+     var Lt = ht(41223),
+       Rt = ht(41501),
+       At = ht(41531),
+       bt = ht(41515),
+       Ut = ht(41538);
```
