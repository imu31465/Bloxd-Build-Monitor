# Changed — Bundle Modifications Report (Part 004 / 127)

- **Updated at**: `2026-12-10T00:58 JST`
- **Part**: `4 / 127` (**392** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 003](part-003.md) · [Part 005 →](part-005.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/100.js` (pj3onf.6e808522 → 8wx45.6e265ffb · continued)

- **File**: `bundles/bloxd.io/chunks/js/100.js` (4896 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13)

#### 482. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3501-L3502` → after: `L4025-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4025-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4025-L4026) · [Before (L3501-L3502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3501-L3502)

```diff
-         var je = ee.bf.df(Qe[0], Qe[1], Qe[2]);
-         je && (Re++, Ye.push(je.pN), je.qw && Me++, je.yw && ae++, 26 === je.bq && ne++)
+         var ht = tt.gf.Ff(pt[0], pt[1], pt[2]);
+         ht && (bt++, Gt.push(ht.fK), ht.Mr && Rt++, ht.Xr && At++, 26 === ht.lF && Ut++)
```

#### 483. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3513` → after: `L4037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4037) · [Before (L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3513)

```diff
-     pe.prototype.dw = function(ee, Qe) {
+     ot.prototype.Pr = function(tt, pt) {
```

#### 484. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3515-L3518` → after: `L4039-L4042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4039-L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4039-L4042) · [Before (L3515-L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3515-L3518)

```diff
-         le = this.MAe.get(je);
-       return void 0 !== le ? le : null
-     }, pe.prototype.cK = function() {
-       console.log("World report - playerChunkLoaded: ", this.GMe), Ze(this, "  known:     ", this.vN.mK, !0), Ze(this, "  to request:", this.eae.mK, 0), Ze(this, "  to remove: ", this.uf.mK, 0), Ze(this, "  invalid:   ", this.Zf.mK, 0), Ze(this, "  creating:  ", this.Qae.mK, 0),  … [truncated]
+         Lt = this.fOt.get(ht);
+       return void 0 !== Lt ? Lt : null
+     }, ot.prototype.Km = function() {
+       console.log("World report - playerChunkLoaded: ", this.dRt), Jt(this, "  known:     ", this.iK.rm, !0), Jt(this, "  to request:", this.AAt.rm, 0), Jt(this, "  to remove: ", this.xf.rm, 0), Jt(this, "  invalid:   ", this.Hf.rm, 0), Jt(this, "  creating:  ", this.UAt.rm, 0),  … [truncated]
```

#### 485. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3520` → after: `L4044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4044) · [Before (L3520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3520)

```diff
-     var De = (0, ae.n)(0, "world ticks:", 1),
+     var tp = (0, At.i)(0, "world ticks:", 1),
```

#### 486. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3523` → after: `L4047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4047) · [Before (L3523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3523)

```diff
-   40474: (ee, Qe, je) => {
+   40809: (tt, pt, ht) => {
```

#### 487. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3526` → after: `L4050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4050) · [Before (L3526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3526)

```diff
-       e: () => Ge
+       d: () => Dt
```

#### 488. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3528-L3541` → after: `L4052-L4065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4052-L4065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4052-L4065) · [Before (L3528-L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3528-L3541)

```diff
-     je(37051);
-     var le = je(69),
-       Me = je(1765),
-       ae = je(2379),
-       Re = je(2434),
-       ne = je(20),
-       Ye = je(3888),
-       re = je(40483),
-       oe = je(40486),
-       Ke = je(37037),
-       ie = je(37047),
-       Ae = je(37056),
-       we = je(37054);
-     var fe = je(1515);
+     ht(37393);
+     var Lt = ht(64),
+       Rt = ht(1760),
+       At = ht(2391),
+       bt = ht(2444),
+       Ut = ht(22),
+       Gt = ht(3941),
+       et = ht(40813),
+       kt = ht(40822),
+       mt = ht(37375),
+       Tt = ht(37387),
+       Ot = ht(37403),
+       rt = ht(37401);
+     var ft = ht(1504);
```

#### 489. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3550` → after: `L4074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4074) · [Before (L3550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3550)

```diff
-       } = (0, ne.n)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), pe = (0, Ye.k)("gunshotOrigin"), ce = (0, le.useRef)(null), ve = (0, le.useRef)(!1), [Se, he] = (0, le.useState)(Pe);
+       } = (0, Ut.l)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), ot = (0, Gt.j)("gunshotOrigin"), It = (0, Lt.useRef)(null), Qt = (0, Lt.useRef)(!1), [Yt, Bt] = (0, Lt.useState)(it);
```

#### 490. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3554` → after: `L4078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4078) · [Before (L3554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3554)

```diff
-       const Fe = (0, Re.m)("heldItemAim"),
+       const Mt = (0, bt.i)("heldItemAim"),
```

#### 491. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3556-L3557` → after: `L4080-L4081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4080-L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4080-L4081) · [Before (L3556-L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3556-L3557)

```diff
-         te = (0, Ye.k)("_spectatorHud"),
-         ze = null !== (ee = null === te || void 0 === te ? void 0 : te.watchingId) && void 0 !== ee ? ee : null,
+         jt = (0, Gt.j)("_spectatorHud"),
+         Xt = null !== (tt = null === jt || void 0 === jt ? void 0 : jt.watchingId) && void 0 !== tt ? tt : null,
```

#### 492. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3565` → after: `L4089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4089) · [Before (L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3565)

```diff
-             settings: null !== je && void 0 !== je ? je : Qe,
+             settings: null !== ht && void 0 !== ht ? ht : pt,
```

#### 493. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3575` → after: `L4099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4099) · [Before (L3575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3575)

```diff
-         We = null === qe ? ge : qe.settings,
+         gt = null === ut ? Ct : ut.settings,
```

#### 494. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3581` → after: `L4105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4105) · [Before (L3581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3581)

```diff
-       (0, le.useEffect)((() => (0, oe.f)("crosshairAccuracy", Ge)), []), (0, Me.e)("mouseState", (ee => {
+       (0, Lt.useEffect)((() => (0, kt.h)("crosshairAccuracy", Dt)), []), (0, Rt.e)("mouseState", (tt => {
```

#### 495. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3586` → after: `L4110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4110) · [Before (L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3586)

```diff
-         ve.current = je, ce.current && (ce.current.style.transform = (0, ie.h)(je, Ce.current.growOnClick)), "shapes" === Ce.current.style && He(je)
+         Qt.current = ht, It.current && (It.current.style.transform = (0, Tt.g)(ht, Ft.current.growOnClick)), "shapes" === Ft.current.style && Zt(ht)
```

#### 496. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3588` → after: `L4112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4112) · [Before (L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3588)

```diff
-       const se = (0, Ke.g)(Qe, je.touchActionButtons),
+       const yt = (0, mt.f)(pt, ht.touchActionButtons),
```

#### 497. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3593` → after: `L4117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4117) · [Before (L3593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3593)

```diff
-         if (!(null !== be && void 0 !== be ? be : (0, re.f)(Fe, Se > 1, se, pe))) return null;
+         if (!(null !== Nt && void 0 !== Nt ? Nt : (0, et.j)(Mt, Yt > 1, yt, ot))) return null;
```

#### 498. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3598` → after: `L4122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4122) · [Before (L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3598)

```diff
-           custom: We.forGuns && "shapes" === We.style ? We : null,
+           custom: gt.forGuns && "shapes" === gt.style ? gt : null,
```

#### 499. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3605` → after: `L4129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4129) · [Before (L3605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3605)

```diff
-           pressed: "shapes" === We.style ? Ie : ve.current
+           pressed: "shapes" === gt.style ? vt : Qt.current
```

#### 500. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3641` → after: `L4165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4165) · [Before (L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3641)

```diff
-       return ((0, re.d)(ee) - (0, re.d)(0)) * window.innerHeight / 100
+       return ((0, et.f)(tt) - (0, et.f)(0)) * window.innerHeight / 100
```

#### 501. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3647-L3648` → after: `L4171-L4172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4171-L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4171-L4172) · [Before (L3647-L3648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3647-L3648)

```diff
-         const Qe = `${(0,re.d)(ee)}vh`;
-         me[0].current.style.transform = `translateX(calc(0px - ${Qe}))`, me[1].current.style.transform = `translateX(calc(0px + ${Qe}))`, me[2].current.style.transform = `translateY(calc(0px - ${Qe}))`, me[3].current.style.transform = `translateY(calc(0px + ${Qe}))`
+         const pt = `${(0,et.f)(tt)}vh`;
+         qt[0].current.style.transform = `translateX(calc(0px - ${pt}))`, qt[1].current.style.transform = `translateX(calc(0px + ${pt}))`, qt[2].current.style.transform = `translateY(calc(0px - ${pt}))`, qt[3].current.style.transform = `translateY(calc(0px + ${pt}))`
```

#### 502. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3650` → after: `L4174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4174) · [Before (L3650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3650)

```diff
-       pe.current && (pe.current.style.filter = `blur(${Math.round(ee/10)}px)`)
+       ot.current && (ot.current.style.filter = `blur(${Math.round(tt/10)}px)`)
```

#### 503. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3659` → after: `L4183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4183) · [Before (L3659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3659)

```diff
-       const Re = (0, Me.f)("aimingOverlay", "none"),
+       const bt = (0, Rt.i)("aimingOverlay", "none"),
```

#### 504. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3738` → after: `L4262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4262) · [Before (L3738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3738)

```diff
-   37047: (ee, Qe, je) => {
+   37387: (tt, pt, ht) => {
```

#### 505. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3741` → after: `L4265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4265) · [Before (L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3741)

```diff
-       h: () => we
+       g: () => rt
```

#### 506. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3743-L3744` → after: `L4267-L4268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4267-L4268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4267-L4268) · [Before (L3743-L3744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3743-L3744)

```diff
-     je(37051);
-     var le = je(1315),
+     ht(37393);
+     var Lt = ht(1330),
```

#### 507. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3746-L3747` → after: `L4270-L4271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4270-L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4270-L4271) · [Before (L3746-L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3746-L3747)

```diff
-       ae = je(69),
-       Re = je(37041);
+       At = ht(64),
+       bt = ht(37383);
```

#### 508. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3825` → after: `L4349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4349) · [Before (L3825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3825)

```diff
-         outlines: Ye > 0 ? Ae : [],
+         outlines: Gt > 0 ? Ot : [],
```

#### 509. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3849` → after: `L4373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4373) · [Before (L3849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3849)

```diff
-     var ie = je(1515);
+     var Tt = ht(1504);
```

#### 510. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3853` → after: `L4377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4377) · [Before (L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3853)

```diff
-       return ee && Qe ? `scale(${Ae})` : "scale(1)"
+       return tt && pt ? `scale(${Ot})` : "scale(1)"
```

#### 511. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3867` → after: `L4391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4391) · [Before (L3867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3867)

```diff
-       if (ee.color !== Re.g.color && (je.color = (0, Re.m)(ee.color)), ee.opacity !== Re.g.opacity && (je.opacity = ee.opacity / 100), ee.outline !== Re.g.outline || ee.outlineColor !== Re.g.outlineColor) {
+       if (tt.color !== bt.f.color && (ht.color = (0, bt.k)(tt.color)), tt.opacity !== bt.f.opacity && (ht.opacity = tt.opacity / 100), tt.outline !== bt.f.outline || tt.outlineColor !== bt.f.outlineColor) {
```

#### 512. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3869-L3870` → after: `L4393-L4394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4393-L4394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4393-L4394) · [Before (L3869-L3870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3869-L3870)

```diff
-           le = (0, Re.m)(ee.outlineColor);
-         je.textShadow = Qe > 0 ? `-${Qe}px 0 ${le}, 0 ${Qe}px ${le}, ${Qe}px 0 ${le}, 0 -${Qe}px ${le}` : "none"
+           Lt = (0, bt.k)(tt.outlineColor);
+         ht.textShadow = pt > 0 ? `-${pt}px 0 ${Lt}, 0 ${pt}px ${Lt}, ${pt}px 0 ${Lt}, 0 -${pt}px ${Lt}` : "none"
```

#### 513. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3872` → after: `L4396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4396) · [Before (L3872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3872)

```diff
-       if (ee.size !== Re.g.size) {
+       if (tt.size !== bt.f.size) {
```

#### 514. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3874` → after: `L4398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4398) · [Before (L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3874)

```diff
-         je.fontSize = Qe ? `calc(max(1.3rem, 18px) * ${le})` : `calc(1.3rem * ${le})`, je.marginTop = `-${Ne}em`, je.transformOrigin = `50% calc(50% + ${Ne}em)`
+         ht.fontSize = pt ? `calc(max(1.3rem, 18px) * ${Lt})` : `calc(1.3rem * ${Lt})`, ht.marginTop = `-${Kt}em`, ht.transformOrigin = `50% calc(50% + ${Kt}em)`
```

#### 515. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3924` → after: `L4448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4448) · [Before (L3924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3924)

```diff
-         background: ee.filled ? je : void 0
+         background: tt.filled ? ht : void 0
```

#### 516. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3979` → after: `L4503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4503) · [Before (L3979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3979)

```diff
-               je((Qe => Qe.dpr === le && Qe.box.left === ee.left && Qe.box.top === ee.top && Qe.box.width === ee.width && Qe.box.height === ee.height ? Qe : {
+               ht((pt => pt.dpr === Lt && pt.box.left === tt.left && pt.box.top === tt.top && pt.box.width === tt.width && pt.box.height === tt.height ? pt : {
```

#### 517. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L3998` → after: `L4522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4522) · [Before (L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L3998)

```diff
-       const Pe = Ye(Qe, fe, ne && Qe.growOnClick ? Ae : 1),
+       const it = Gt(pt, ft, Ut && pt.growOnClick ? Ot : 1),
```

#### 518. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4007-L4008` → after: `L4531-L4532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4531-L4532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4531-L4532) · [Before (L4007-L4008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4007-L4008)

```diff
-         pe = (0, Re.m)(Qe.color),
-         Se = (0, Re.m)(Qe.outlineColor),
+         ot = (0, bt.k)(pt.color),
+         Yt = (0, bt.k)(pt.outlineColor),
```

#### 519. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4026` → after: `L4550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4550) · [Before (L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4026)

```diff
-       const ge = null !== re && void 0 !== re ? re : Fe.current;
+       const Ct = null !== et && void 0 !== et ? et : Mt.current;
```

#### 520. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4050` → after: `L4574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4574) · [Before (L4050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4050)

```diff
-             }, `o${Qe}`))), Pe.ring && (0, ie.jsx)("div", {
+             }, `o${pt}`))), it.ring && (0, Tt.jsx)("div", {
```

#### 521. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4057` → after: `L4581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4581) · [Before (L4057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4057)

```diff
-             }, `f${Qe}`)))]
+             }, `f${pt}`)))]
```

#### 522. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4063` → after: `L4587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4587) · [Before (L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4063)

```diff
-   37054: (ee, Qe, je) => {
+   37401: (tt, pt, ht) => {
```

#### 523. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4065` → after: `L4589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4589) · [Before (L4065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4065)

```diff
-       e: () => oe,
+       d: () => kt,
```

#### 524. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4067` → after: `L4591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4591) · [Before (L4067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4067)

```diff
-       l: () => fe
+       j: () => ft
```

#### 525. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4069` → after: `L4593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4593) · [Before (L4069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4069)

```diff
-     var le = je(37041);
+     var Lt = ht(37383);
```

#### 526. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4106` → after: `L4630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4630) · [Before (L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4106)

```diff
-         const Qe = (0, le.k)(Me, ee[Me]);
+         const pt = (0, Lt.j)(Rt, tt[Rt]);
```

#### 527. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4114` → after: `L4638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4638) · [Before (L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4114)

```diff
-         je.push(Math.round(((0, le.k)(Me, ee[Me]) - Qe) / ae))
+         ht.push(Math.round(((0, Lt.j)(Rt, tt[Rt]) - pt) / At))
```

#### 528. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4126` → after: `L4650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4650) · [Before (L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4126)

```diff
-       for (const Qe of ee.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${re}})`, "gi"))) {
+       for (const pt of tt.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${et}})`, "gi"))) {
```

#### 529. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4137` → after: `L4661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4661) · [Before (L4137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4137)

```diff
-           ...le.g,
+           ...Lt.f,
```

#### 530. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4150` → after: `L4674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4674) · [Before (L4150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4150)

```diff
-         je[ae] = (0, le.k)(ae, Qe + ee[Me] * Re), Me++
+         ht[At] = (0, Lt.j)(At, pt + tt[Rt] * bt), Rt++
```

#### 531. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4155` → after: `L4679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4679) · [Before (L4155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4155)

```diff
-   37041: (ee, Qe, je) => {
+   37383: (tt, pt, ht) => {
```

#### 532. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4158` → after: `L4682-L4683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4682-L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4682-L4683) · [Before (L4158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4158)

```diff
-       g: () => Me,
+       f: () => Rt,
+       j: () => At,
```

#### 533. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4160` → after: `L4685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4685) · [Before (L4160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4160)

```diff
-       m: () => re,
+       o: () => Gt,
```

#### 534. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4162-L4164` → after: `L4687-L4688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4687-L4688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4687-L4688) · [Before (L4162-L4164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4162-L4164)

```diff
-       q: () => oe,
-       r: () => ne,
-       v: () => Re
+       s: () => Ut,
+       u: () => bt
```

#### 535. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4252` → after: `L4776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4776) · [Before (L4252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4252)

```diff
-       const Ye = (null !== (je = String(ne).split(".")[1]) && void 0 !== je ? je : "").length,
+       const Gt = (null !== (ht = String(Ut).split(".")[1]) && void 0 !== ht ? ht : "").length,
```

#### 536. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4275` → after: `L4799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4799) · [Before (L4275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4275)

```diff
-       return `#${ee.toString(16).padStart(6,"0")}`
+       return `#${tt.toString(16).padStart(6,"0")}`
```

#### 537. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4283` → after: `L4807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4807) · [Before (L4283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4283)

```diff
-   37056: (ee, Qe, je) => {
+   37403: (tt, pt, ht) => {
```

#### 538. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4287` → after: `L4810-L4811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4810-L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4810-L4811) · [Before (L4287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4287)

```diff
-       g: () => ie,
+       e: () => mt,
+       h: () => Tt,
```

#### 539. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4290-L4293` → after: `L4814-L4817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4814-L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4814-L4817) · [Before (L4290-L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4290-L4293)

```diff
-     var le = je(69),
-       Me = je(42),
-       ae = je(37054),
-       Re = je(37041);
+     var Lt = ht(64),
+       Rt = ht(39),
+       At = ht(37401),
+       bt = ht(37383);
```

#### 540. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4301-L4302` → after: `L4825-L4826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4825-L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4825-L4826) · [Before (L4301-L4302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4301-L4302)

```diff
-         const Qe = Me.i.getItem(ne);
-         Ye = null !== (ee = "string" === typeof Qe ? (0, ae.h)(Qe) : null) && void 0 !== ee ? ee : Re.g
+         const pt = Rt.g.getItem(Ut);
+         Gt = null !== (tt = "string" === typeof pt ? (0, At.h)(pt) : null) && void 0 !== tt ? tt : bt.f
```

#### 541. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4308` → after: `L4832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4832) · [Before (L4308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4308)

```diff
-       Ye = ee, (0, Re.p)(ee) ? Me.i.removeItem(ne) : Me.i.setItem(ne, (0, ae.l)(ee));
+       Gt = tt, (0, bt.o)(tt) ? Rt.g.removeItem(Ut) : Rt.g.setItem(Ut, (0, At.j)(tt));
```

#### 542. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4328` → after: `L4852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4852) · [Before (L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4328)

```diff
-   41918: (ee, Qe, je) => {
+   42263: (tt, pt, ht) => {
```

#### 543. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4334-L4338` → after: `L4859-L4862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4859-L4862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4859-L4862) · [Before (L4334-L4338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4334-L4338)

```diff
-       l: () => Me,
-       o: () => Re,
-       q: () => ne,
-       t: () => Ye,
-       w: () => re
+       i: () => Ut,
+       j: () => Gt,
+       n: () => et,
+       p: () => At
```

#### 544. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4371` → after: `L4895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4895) · [Before (L4371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4371)

```diff
-   41135: (ee, Qe, je) => {
+   41419: (tt, pt, ht) => {
```

#### 545. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4373-L4374` → after: `L4897-L4898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4897-L4898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4897-L4898) · [Before (L4373-L4374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4373-L4374)

```diff
-       c: () => ae,
-       g: () => re,
+       b: () => At,
+       d: () => et,
```

#### 546. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4376` → after: `L4900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4900) · [Before (L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4376)

```diff
-       k: () => Re
+       j: () => bt
```

#### 547. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4378` → after: `L4902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4902) · [Before (L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4378)

```diff
-     var le = je(151);
+     var Lt = ht(131);
```

#### 548. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4387` → after: `L4911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4911) · [Before (L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4387)

```diff
-       return null !== (Qe = (0, le.c)(Re, ee)) && void 0 !== Qe ? Qe : null
+       return null !== (pt = (0, Lt.b)(bt, tt)) && void 0 !== pt ? pt : null
```

#### 549. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4392` → after: `L4916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4916) · [Before (L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4392)

```diff
-       return null !== (Qe = (0, le.c)(ne, ee)) && void 0 !== Qe ? Qe : null
+       return null !== (pt = (0, Lt.b)(Ut, tt)) && void 0 !== pt ? pt : null
```

#### 550. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4395` → after: `L4919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4919) · [Before (L4395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4395)

```diff
-   6644: (ee, Qe, je) => {
+   6957: (tt, pt, ht) => {
```

#### 551. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4397` → after: `L4921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4921) · [Before (L4397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4397)

```diff
-       e: () => oe
+       b: () => kt
```

#### 552. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4399-L4402` → after: `L4923-L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4923-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4923-L4926) · [Before (L4399-L4402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4399-L4402)

```diff
-     var le = je(20),
-       Me = je(28),
-       ae = je(1521),
-       Re = je(4462);
+     var Lt = ht(22),
+       Rt = ht(26),
+       At = ht(1516),
+       bt = ht(2792);
```

#### 553. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4407` → after: `L4931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4931) · [Before (L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4407)

```diff
-       return "visible" === document.visibilityState && "inGame" === le.d.get("gameState") && (0, ae.s)()
+       return "visible" === document.visibilityState && "inGame" === Lt.b.get("gameState") && (0, At.A)()
```

#### 554. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4411` → after: `L4935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4935) · [Before (L4411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4411)

```diff
-       (0, Re.z)() || function(ee, Qe, je) {
+       (0, bt.q)() || function(tt, pt, ht) {
```

#### 555. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4418` → after: `L4942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4942) · [Before (L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4418)

```diff
-           ee(`saved for the player after ${ne/1e3} s of play`), (0, Re.L)(), Me.i.iK("chat", {
+           tt(`saved for the player after ${Ut/1e3} s of play`), (0, bt.B)(), Rt.m.bm("chat", {
```

#### 556. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4430-L4437` → after: `L4954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4954) · [Before (L4430-L4437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4430-L4437)

```diff
-   36927: (ee, Qe, je) => {
-     function le(ee, Qe) {
-       return 0 === ee.length ? 0 : ee[Math.min(ee.length - 1, Math.floor(Qe * ee.length))]
-     }
- 
-     function Me(ee) {
-       return ee.toFixed(1)
-     }
+   42152: (tt, pt, ht) => {
```

#### 557. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4447-L4449` → after: `L4957-L4960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4957-L4960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4957-L4960) · [Before (L4447-L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4447-L4449)

```diff
-       e: () => ce,
-       i: () => pe,
-       m: () => me
+       f: () => kt,
+       g: () => It,
+       h: () => ot,
+       j: () => qt
```

#### 558. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4451-L4453` → after: `L4962-L4964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4962-L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4962-L4964) · [Before (L4451-L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4451-L4453)

```diff
-     var le = je(6644),
-       Me = je(36927),
-       ae = je(4462);
+     var Lt = ht(6957),
+       Rt = ht(11446),
+       At = ht(2792);
```

#### 559. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4463` → after: `L4974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4974) · [Before (L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4463)

```diff
-       return `${ee},${Qe},${je}`
+       return `${tt},${pt},${ht}`
```

#### 560. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4471` → after: `L4982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R4982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L4982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L4982) · [Before (L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4471)

```diff
-         const le = null !== (je = this.pending.get(ee)) && void 0 !== je ? je : [];
+         const Lt = null !== (ht = this.pending.get(tt)) && void 0 !== ht ? ht : [];
```

#### 561. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4489` → after: `L5000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5000) · [Before (L4489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4489)

```diff
-         for (const Ye of null !== (ne = this.pending.get(ee)) && void 0 !== ne ? ne : []) {
+         for (const Gt of null !== (Ut = this.pending.get(tt)) && void 0 !== Ut ? Ut : []) {
```

#### 562. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4503` → after: `L5014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5014) · [Before (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4503)

```diff
-         for (const Me of null !== (le = this.pending.get(ee)) && void 0 !== le ? le : []) {
+         for (const Rt of null !== (Lt = this.pending.get(tt)) && void 0 !== Lt ? Lt : []) {
```

#### 563. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4543` → after: `L5054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5054) · [Before (L4543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4543)

```diff
-         if (this.edits[this.nextEdit] = Me, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(Me.totalMs), this.cK(1), Me.totalMs < 100 || ++this.outliers > 5) return;
+         if (this.edits[this.nextEdit] = Rt, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(Rt.totalMs), this.Km(1), Rt.totalMs < 100 || ++this.outliers > 5) return;
```

#### 564. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4545` → after: `L5056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5056) · [Before (L4545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4545)

```diff
-         (0, ae.p)("remesh", `slow edit (${ee}) shown in ${Re(Me.totalMs)} ms: slot ${Re(Me.slotMs)}, worker ${Re(Me.workerMs)} (${Me.ahead} ahead, ${Me.inFlight}/${Me.capacity} in flight; job ${Re(Me.jobMs)}), apply ${Re(Me.applyMs)}`)
+         (0, At.j)("remesh", `slow edit (${tt}) shown in ${bt(Rt.totalMs)} ms: slot ${bt(Rt.slotMs)}, worker ${bt(Rt.workerMs)} (${Rt.ahead} ahead, ${Rt.inFlight}/${Rt.capacity} in flight; job ${bt(Rt.jobMs)}), apply ${bt(Rt.applyMs)}`)
```

#### 565. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4551` → after: `L5062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5062) · [Before (L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4551)

```diff
-           this.gaveUp += le.length - Qe.length, this.cK(le.length - Qe.length), Qe.length > 0 ? this.pending.set(je, Qe) : this.pending.delete(je)
+           this.gaveUp += Lt.length - pt.length, this.Km(Lt.length - pt.length), pt.length > 0 ? this.pending.set(ht, pt) : this.pending.delete(ht)
```

#### 566. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4558` → after: `L5069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5069) · [Before (L4558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4558)

```diff
-           (0, ae.p)("remesh", `${Math.round(this.frames/Qe)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,Me.h)(ee,.5))} max ${Math.round((0,Me … [truncated]
+           (0, At.j)("remesh", `${Math.round(this.frames/pt)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,Rt.e)(tt,.5))} max ${Math.round((0,Rt … [truncated]
```

#### 567. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4565` → after: `L5076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5076) · [Before (L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4565)

```diff
-           return `${ee}: p50 ${Math.round((0,Me.h)(Qe,.5))} p90 ${Math.round((0,Me.h)(Qe,.9))} max ${Math.round((0,Me.h)(Qe,1))}`
+           return `${tt}: p50 ${Math.round((0,Rt.e)(pt,.5))} p90 ${Math.round((0,Rt.e)(pt,.9))} max ${Math.round((0,Rt.e)(pt,1))}`
```

#### 568. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4576` → after: `L5087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5087) · [Before (L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4576)

```diff
-         this.log = ee, this.xi = Qe
+         this.log = tt, this.FT = pt
```

#### 569. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4579-L4580` → after: `L5090-L5091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5090-L5091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5090-L5091) · [Before (L4579-L4580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4579-L4580)

```diff
-         const [le, Me, ae] = this.xi.dK.hRe(ee, Qe, je), Re = this.xi.dK.bf.df(le, Me, ae);
-         Re && Re.Hf && this.log.edit(oe(le, Me, ae), performance.now())
+         const [Lt, Rt, At] = this.FT.Zm.Pbt(tt, pt, ht), bt = this.FT.Zm.gf.Ff(Lt, Rt, At);
+         bt && bt.uf && this.log.edit(kt(Lt, Rt, At), performance.now())
```

#### 570. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4608` → after: `L5119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5119) · [Before (L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4608)

```diff
-       return Ae = ee, (0, ae.l)("remesh", (() => ee.dump())), (0, ae.e)("remeshStats", (() => {
+       return Ot = tt, (0, At.g)("remesh", (() => tt.dump())), (0, At.d)("remeshStats", (() => {
```

#### 571. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4610-L4611` → after: `L5121-L5122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5121-L5122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5121-L5122) · [Before (L4610-L4611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4610-L4611)

```diff
-       })), fe || (fe = !0, (0, le.e)((ee => {
-         (0, ae.p)("remesh", ee)
+       })), ft || (ft = !0, (0, Lt.b)((tt => {
+         (0, At.j)("remesh", tt)
```

#### 572. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4617` → after: `L5128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5128) · [Before (L4617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4617)

```diff
-       Ne = new ie(Qe, ee), ee.jT.meshProbe = Ne, ee.on("beforeRender", (() => {
+       Kt = new Tt(pt, tt), tt.nC.meshProbe = Kt, tt.on("beforeRender", (() => {
```

#### 573. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4627` → after: `L5138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5138) · [Before (L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4627)

```diff
-   42061: (ee, Qe, je) => {
+   42401: (tt, pt, ht) => {
```

#### 574. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4629` → after: `L5140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5140) · [Before (L4629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4629)

```diff
-       c: () => oe
+       d: () => kt
```

#### 575. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4631-L4637` → after: `L5142-L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5142-L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5142-L5148) · [Before (L4631-L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4631-L4637)

```diff
-     var le = je(42066),
-       Me = je(41868),
-       ae = je(2960),
-       Re = je(3077),
-       ne = je(39972),
-       Ye = je(2981),
-       re = je(42058);
+     var Lt = ht(42408),
+       Rt = ht(42211),
+       At = ht(3006),
+       bt = ht(3132),
+       Ut = ht(40304),
+       Gt = ht(3028),
+       et = ht(42398);
```

#### 576. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4643-L4647` → after: `L5154-L5158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5154-L5158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5154-L5158) · [Before (L4643-L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4643-L4647)

```diff
-         const ee = (0, Ye.e)().client.inventoryPrediction.record(re.b.swap(Qe, je));
-         (0, ae.sendColyMessage)(Re.Vj, {
-           Sn: Qe,
-           hn: je,
-           BR: ee
+         const tt = (0, Gt.b)().client.inventoryPrediction.record(et.c.swap(pt, ht));
+         (0, At.sendColyMessage)(bt.uj, {
+           ck: pt,
+           zk: ht,
+           rb: tt
```

#### 577. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4649-L4651` → after: `L5160-L5162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5160-L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5160-L5162) · [Before (L4649-L4651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4649-L4651)

```diff
-         const Me = le.e.getSlotArmourType(Qe),
-           oe = le.e.getSlotArmourType(je);
-         (Me || oe) && ne.e.play("equip_leather1", 1).rate(.9 + .3 * Math.random())
+         const Rt = Lt.b.getSlotArmourType(pt),
+           kt = Lt.b.getSlotArmourType(ht);
+         (Rt || kt) && Ut.c.play("equip_leather1", 1).rate(.9 + .3 * Math.random())
```

#### 578. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4655-L4656` → after: `L5166-L5167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5166-L5167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5166-L5167) · [Before (L4655-L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4655-L4656)

```diff
-       if (le && !(0, Ye.i)().qL.iae(ee.xi.TE).isAlive) return !1;
-       if (Qe >= ee.playerInventory.numSlots && !ee.Ma && !ee.inCreative) return !1;
+       if (Lt && !(0, Gt.d)().fC.KAt(tt.FT.LJ).isAlive) return !1;
+       if (pt >= tt.playerInventory.numSlots && !tt.nt && !tt.inCreative) return !1;
```

#### 579. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4658` → after: `L5169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5169) · [Before (L4658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4658)

```diff
-       if (null !== ne && void 0 !== ne && ne.amount && ne.amount <= 0) return console.error(new Error(`Found item ${ne.name} with non-positive amount ${ne.amount}`).stack), !1;
+       if (null !== Ut && void 0 !== Ut && Ut.amount && Ut.amount <= 0) return console.error(new Error(`Found item ${Ut.name} with non-positive amount ${Ut.amount}`).stack), !1;
```

#### 580. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4660-L4661` → after: `L5171-L5172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5171-L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5171-L5172) · [Before (L4660-L4661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4660-L4661)

```diff
-       if (Qe < ee.playerInventory.numSlots ? oe = ee.playerInventory.removeItem(Qe, je) : ee.Ma ? oe = ee.Ma.removeItem(Qe - ee.playerInventory.numSlots, je) : (console.assert(ee.inCreative, "Must be in creative to get here"), oe = !0), !oe) return !1;
-       const Ke = (0, Ye.e)().client.inventoryPrediction.record(re.b.remove(Qe, je, ne.name));
+       if (pt < tt.playerInventory.numSlots ? kt = tt.playerInventory.removeItem(pt, ht) : tt.nt ? kt = tt.nt.removeItem(pt - tt.playerInventory.numSlots, ht) : (console.assert(tt.inCreative, "Must be in creative to get here"), kt = !0), !kt) return !1;
+       const mt = (0, Gt.b)().client.inventoryPrediction.record(et.c.remove(pt, ht, Ut.name));
```

#### 581. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4665-L4672` → after: `L5176-L5183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5176-L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5176-L5183) · [Before (L4665-L4672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4665-L4672)

```diff
-           xi: le
-         } = ee, re = null !== (ie = le.YMe) && void 0 !== ie ? ie : le.camera.cQe(), oe = [re[0], re[1], re[2]];
-         (0, ae.sendColyMessage)(Re.lh, {
-           bR: Qe,
-           dR: ne.typeObj.id,
-           kR: je,
-           BR: Ke,
-           XR: oe
+           FT: Lt
+         } = tt, et = null !== (Tt = Lt.fRt) && void 0 !== Tt ? Tt : Lt.camera.jpt(), kt = [et[0], et[1], et[2]];
+         (0, At.sendColyMessage)(bt.Mg, {
+           uk: pt,
+           Pk: Ut.typeObj.id,
+           gk: ht,
+           rb: mt,
+           Fk: kt
```

#### 582. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4674-L4683` → after: `L5185-L5194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5185-L5194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5185-L5194) · [Before (L4674-L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4674-L4683)

```diff
-         const Ae = (0, Ye.e)(),
-           we = (0, Me.p)(oe);
-         we && Ae.getClientPredictedOption(le.TE, "predictDroppedItems") && Ae.client.itemDropPrediction.predictPlayerDrop(Ke, ne.typeObj.id, je, ne.attributes, Ae.getLifeformEyePos(le.TE, !1), we), ee.xi.qL.dMe(ee.xi.TE).setArmsAreSwinging();
-         const fe = (0, Ye.i)().qL.wae(ee.xi.TE);
-         fe.hasSwingAnimation() && fe.trySwingBlock(Date.now()), (0, Ye.e)().client.triggerGameCallback("onPlayerDropItem", ee.xi.TE, ne.name, je, Qe)
-       } else(0, ae.sendColyMessage)(Re.sj, {
-         WR: Qe,
-         CR: ne.typeObj.id,
-         yR: je,
-         BR: Ke
+         const Ot = (0, Gt.b)(),
+           rt = (0, Rt.m)(kt);
+         rt && Ot.getClientPredictedOption(Lt.LJ, "predictDroppedItems") && Ot.client.itemDropPrediction.predictPlayerDrop(mt, Ut.typeObj.id, ht, Ut.attributes, Ot.getLifeformEyePos(Lt.LJ, !1), rt), tt.FT.fC.zRt(tt.FT.LJ).setArmsAreSwinging();
+         const ft = (0, Gt.d)().fC.oAt(tt.FT.LJ);
+         ft.hasSwingAnimation() && ft.trySwingBlock(Date.now()), (0, Gt.b)().client.triggerGameCallback("onPlayerDropItem", tt.FT.LJ, Ut.name, ht, pt)
+       } else(0, At.sendColyMessage)(bt.Qi, {
+         he: pt,
+         Le: Ut.typeObj.id,
+         Re: ht,
+         rb: mt
```

#### 583. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4690-L4695` → after: `L5201-L5206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5201-L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5201-L5206) · [Before (L4690-L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4690-L4695)

```diff
-         const ee = (0, Ye.e)().client.inventoryPrediction.record(re.b.moveWithAmount(Qe, je, le));
-         (0, ae.sendColyMessage)(Re.ji, {
-           pn: Qe,
-           cn: je,
-           vn: le,
-           BR: ee
+         const tt = (0, Gt.b)().client.inventoryPrediction.record(et.c.moveWithAmount(pt, ht, Lt));
+         (0, At.sendColyMessage)(bt.Dh, {
+           Qk: pt,
+           Yk: ht,
+           Bk: Lt,
+           rb: tt
```

#### 584. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4705-L4711` → after: `L5216-L5222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5216-L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5216-L5222) · [Before (L4705-L4711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4705-L4711)

```diff
-         const ee = (0, Ye.e)().client.inventoryPrediction.record(re.b.moveIntoIdxs(Qe, je, le, oe));
-         (0, ae.sendColyMessage)(Re.ni, {
-           Gn: Qe,
-           Fn: je,
-           gn: le,
-           tn: oe,
-           BR: ee
+         const tt = (0, Gt.b)().client.inventoryPrediction.record(et.c.moveIntoIdxs(pt, ht, Lt, kt));
+         (0, At.sendColyMessage)(bt.Gh, {
+           Xk: pt,
+           sk: ht,
+           dk: Lt,
+           Wk: kt,
+           rb: tt
```

#### 585. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4717` → after: `L5228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5228) · [Before (L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4717)

```diff
-   41745: (ee, Qe, je) => {
+   42069: (tt, pt, ht) => {
```

#### 586. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4721` → after: `L5233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5233) · [Before (L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4721)

```diff
-       k: () => Re,
+       i: () => bt,
```

#### 587. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4723-L4727` → after: `L5235-L5238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5235-L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5235-L5238) · [Before (L4723-L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4723-L4727)

```diff
-       m: () => ne,
-       o: () => ae,
-       p: () => Ae,
-       s: () => ie,
-       w: () => Ke
+       n: () => Ut,
+       q: () => At,
+       u: () => Ot,
+       y: () => Tt
```

#### 588. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4729-L4730` → after: `L5240-L5241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5240-L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5240-L5241) · [Before (L4729-L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4729-L4730)

```diff
-     var le = je(735),
-       Me = je(41040);
+     var Lt = ht(723),
+       Rt = ht(41327);
```

#### 589. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4745` → after: `L5256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5256) · [Before (L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4745)

```diff
-       return new Me.e(ee / 255, Qe / 255, je / 255, le)
+       return new Rt.d(tt / 255, pt / 255, ht / 255, Lt)
```

#### 590. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4757` → after: `L5268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5268) · [Before (L4757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4757)

```diff
-       if ((0, le.F)(Qe.oQ) || (ee.direction1._x = Qe.oQ[0], ee.direction1._y = Qe.oQ[1], ee.direction1._z = Qe.oQ[2]), (0, le.F)(Qe.KQ) || (ee.direction2._x = Qe.KQ[0], ee.direction2._y = Qe.KQ[1], ee.direction2._z = Qe.KQ[2]), (0, le.F)(Qe.iQ) || (ee.minSize = Qe.iQ), (0, le.F)( … [truncated]
+       if ((0, Lt.I)(pt.KA) || (tt.direction1._x = pt.KA[0], tt.direction1._y = pt.KA[1], tt.direction1._z = pt.KA[2]), (0, Lt.I)(pt.iA) || (tt.direction2._x = pt.iA[0], tt.direction2._y = pt.iA[1], tt.direction2._z = pt.iA[2]), (0, Lt.I)(pt.qA) || (tt.minSize = pt.qA), (0, Lt.I)( … [truncated]
```

#### 591. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4759-L4760` → after: `L5270-L5271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5270-L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5270-L5271) · [Before (L4759-L4760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4759-L4760)

```diff
-         const le = Qe.fQ,
-           Me = null !== (je = ee.getColorGradients()) && void 0 !== je ? je : [];
+         const Lt = pt.QA,
+           Rt = null !== (ht = tt.getColorGradients()) && void 0 !== ht ? ht : [];
```

#### 592. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4768` → after: `L5279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5279) · [Before (L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4768)

```diff
-       if (!(0, le.F)(Qe.wQ)) {
+       if (!(0, Lt.I)(pt.IA)) {
```

#### 593. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4770` → after: `L5281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5281) · [Before (L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4770)

```diff
-         Qe.wQ && !je ? ee.start() : !Qe.wQ && je && ee.stop()
+         pt.IA && !ht ? tt.start() : !pt.IA && ht && tt.stop()
```

#### 594. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4775` → after: `L5286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5286) · [Before (L4775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4775)

```diff
-       const je = ee.oA;
+       const ht = tt.tO;
```

#### 595. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4788` → after: `L5299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5299) · [Before (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4788)

```diff
-   41902: (ee, Qe, je) => {
+   42247: (tt, pt, ht) => {
```

#### 596. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4792-L4794` → after: `L5303-L5305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5303-L5305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5303-L5305) · [Before (L4792-L4794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4792-L4794)

```diff
-     var le = je(41677),
-       Me = je(735),
-       ae = je(458),
+     var Lt = ht(42002),
+       Rt = ht(723),
+       At = ht(441),
```

#### 597. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4796-L4799` → after: `L5307-L5310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5307-L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5307-L5310) · [Before (L4796-L4799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4796-L4799)

```diff
-       ne = je(41212),
-       Ye = je(2960),
-       re = je(41909),
-       oe = je(2981);
+       Ut = ht(41508),
+       Gt = ht(3006),
+       et = ht(42251),
+       kt = ht(3028);
```

#### 598. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4802` → after: `L5313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5313) · [Before (L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4802)

```diff
-       return `${ee}|${Qe}|${je}`
+       return `${tt}|${pt}|${ht}`
```

#### 599. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4806` → after: `L5317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5317) · [Before (L4806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4806)

```diff
-         this.Ea = new Map
+         this.BA = new Map
```

#### 600. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4814-L4815` → after: `L5325-L5326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5325-L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5325-L5326) · [Before (L4814-L4815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4814-L4815)

```diff
-         if (0 === this.Ea.size) return !1;
-         const le = this.Ea.get(Ke(ee, Qe, je));
+         if (0 === this.BA.size) return !1;
+         const Lt = this.BA.get(mt(tt, pt, ht));
```

#### 601. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4822` → after: `L5333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5333) · [Before (L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4822)

```diff
-           of this.Ea.values()) ee(Qe[0], Qe[1], Qe[2])
+           of this.BA.values()) tt(pt[0], pt[1], pt[2])
```

#### 602. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4829` → after: `L5340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5340) · [Before (L4829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4829)

```diff
-         0 !== this.Ea.size && !1 === (null === (le = this.Ea.get(Ke(ee, Qe, je))) || void 0 === le ? void 0 : le.confirmed) && this.remove(ee, Qe, je)
+         0 !== this.BA.size && !1 === (null === (Lt = this.BA.get(mt(tt, pt, ht))) || void 0 === Lt ? void 0 : Lt.confirmed) && this.remove(tt, pt, ht)
```

#### 603. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4833-L4834` → after: `L5344-L5345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5344-L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5344-L5345) · [Before (L4833-L4834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4833-L4834)

```diff
-           Ea: Qe,
-           sj: je
+           BA: pt,
+           pA: ht
```

#### 604. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4838-L4841` → after: `L5349-L5352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5349-L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5349-L5352) · [Before (L4838-L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4838-L4841)

```diff
-             Va: le,
-             ua: Me,
-             Da: ae,
-             eR: Re
+             DA: Lt,
+             MA: Rt,
+             CA: At,
+             jA: bt
```

#### 605. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4846` → after: `L5357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5357) · [Before (L4846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4846)

```diff
-         if (0 === this.Ea.size) return;
+         if (0 === this.BA.size) return;
```

#### 606. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4848-L4849` → after: `L5359-L5360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5359-L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5359-L5360) · [Before (L4848-L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4848-L4849)

```diff
-           Me = this.Ea.get(le);
-         Me && (this.Ea.delete(le), (0, oe.i)().qL.deleteEntity(Me.eId))
+           Rt = this.BA.get(Lt);
+         Rt && (this.BA.delete(Lt), (0, kt.d)().fC.deleteEntity(Rt.eId))
```

#### 607. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4852-L4853` → after: `L5363-L5364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5363-L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5363-L5364) · [Before (L4852-L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4852-L4853)

```diff
-         if (0 === this.Ea.size) return;
-         const le = this.Ea.get(Ke(ee, Qe, je));
+         if (0 === this.BA.size) return;
+         const Lt = this.BA.get(mt(tt, pt, ht));
```

#### 608. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4857-L4859` → after: `L5368-L5370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5368-L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5368-L5370) · [Before (L4857-L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4857-L4859)

```diff
-         if (0 !== this.Ea.size)
-           for (const le of [...this.Ea.values()]) {
-             const [ae, Re, ne] = (0, Me.X)(le.pos);
+         if (0 !== this.BA.size)
+           for (const Lt of [...this.BA.values()]) {
+             const [At, bt, Ut] = (0, Rt.Y)(Lt.pos);
```

#### 609. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4864-L4865` → after: `L5375-L5376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5375-L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5375-L5376) · [Before (L4864-L4865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4864-L4865)

```diff
-         if (0 !== this.Ea.size)
-           for (const Qe of [...this.Ea.values()]) null === Qe.disposeAt ? ee > Qe.landsAtMs + 500 && (console.warn(`Growing block at ${Qe.pos.join(",")} never finished, removing its visual`), this.remove(Qe.pos[0], Qe.pos[1], Qe.pos[2])) : ee >= Qe.disposeAt && this.remove(Qe.pos … [truncated]
+         if (0 !== this.BA.size)
+           for (const pt of [...this.BA.values()]) null === pt.disposeAt ? tt > pt.landsAtMs + 500 && (console.warn(`Growing block at ${pt.pos.join(",")} never finished, removing its visual`), this.remove(pt.pos[0], pt.pos[1], pt.pos[2])) : tt >= pt.disposeAt && this.remove(pt.pos … [truncated]
```

#### 610. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4868` → after: `L5379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5379) · [Before (L4868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4868)

```diff
-         const Ye = (0, oe.i)(),
+         const Gt = (0, kt.d)(),
```

#### 611. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4875` → after: `L5386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5386) · [Before (L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4875)

```diff
-           fe = this.Ea.get(we);
+           ft = this.BA.get(rt);
```

#### 612. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4878-L4879` → after: `L5389-L5390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5389-L5390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5389-L5390) · [Before (L4878-L4879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4878-L4879)

```diff
-           const ee = Ye.qL.getState(fe.eId, "growingBlock"),
-             Qe = (0, le.s)(ee, Ae, ie);
+           const tt = Gt.fC.getState(ft.eId, "growingBlock"),
+             pt = (0, Lt.v)(tt, Ot, Tt);
```

#### 613. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4882-L4883` → after: `L5393-L5394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5393-L5394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5393-L5394) · [Before (L4882-L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4882-L4883)

```diff
-         if (Re().gR(Ye.qL.nG(Ye.TE), ee) > 64) return;
-         const Ne = oe.k.itemsClient[Qe].getGrowingMesh(),
+         if (bt().ub(Gt.fC.EY(Gt.LJ), tt) > 64) return;
+         const Kt = kt.h.itemsClient[pt].getGrowingMesh(),
```

#### 614. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4887` → after: `L5398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5398) · [Before (L4887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4887)

```diff
-             JK: Ne.JK.clone()
+             sm: Kt.sm.clone()
```

#### 615. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4889` → after: `L5400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5400) · [Before (L4889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4889)

```diff
-         (0, re.d)(Pe, Qe);
+         (0, et.c)(it, pt);
```

#### 616. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4891-L4893` → after: `L5402-L5404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5402-L5404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5402-L5404) · [Before (L4891-L4893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4891-L4893)

```diff
-         Ne.rotation.set(Pe.rotation.x, Pe.rotation.y, Pe.rotation.z), (0, ne.o)(Ne, 0, 0, 0);
-         const pe = Ye.qL.add([ee[0], ee[1], ee[2]], 1, 1);
-         Ye.qL.KV(pe, Ye.qL.names.mesh, {
+         Kt.rotation.set(it.rotation.x, it.rotation.y, it.rotation.z), (0, Ut.n)(Kt, 0, 0, 0);
+         const ot = Gt.fC.add([tt[0], tt[1], tt[2]], 1, 1);
+         Gt.fC.Y5(ot, Gt.fC.names.mesh, {
```

#### 617. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4897` → after: `L5408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5408) · [Before (L4897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4897)

```diff
-         const ce = Ye.SK.U_(Qe),
+         const It = Gt.qm.ptt(pt),
```

#### 618. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4899` → after: `L5410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5410) · [Before (L4899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4899)

```diff
-         Ye.qL.KV(pe, "growingBlock", {
+         Gt.fC.Y5(ot, "growingBlock", {
```

#### 619. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4903` → after: `L5414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5414) · [Before (L4903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4903)

```diff
-         }), this.Ea.set(we, {
+         }), this.BA.set(rt, {
```

#### 620. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4905` → after: `L5416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5416) · [Before (L4905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4905)

```diff
-           ER: Qe,
+           Vk: pt,
```

#### 621. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4913` → after: `L5424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5424) · [Before (L4913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4913)

```diff
-         for (const ee of [...this.Ea.values()]) this.remove(ee.pos[0], ee.pos[1], ee.pos[2])
+         for (const tt of [...this.BA.values()]) this.remove(tt.pos[0], tt.pos[1], tt.pos[2])
```

#### 622. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4917` → after: `L5428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5428) · [Before (L4917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4917)

```diff
-   42034: (ee, Qe, je) => {
+   42372: (tt, pt, ht) => {
```

#### 623. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4921-L4935` → after: `L5432-L5446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5432-L5446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5432-L5446) · [Before (L4921-L4935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4921-L4935)

```diff
-     var le = je(862),
-       Me = je(767),
-       ae = je(3600),
-       Re = je(42099),
-       ne = je(726),
-       Ye = je(450),
-       re = je(11649),
-       oe = je(42089),
-       Ke = je(11672),
-       ie = je(41641);
-     var Ae = je(42022),
-       we = je(41441),
-       fe = je(42043),
-       Ne = je(2981),
-       Pe = je(458),
+     var Lt = ht(864),
+       Rt = ht(752),
+       At = ht(3658),
+       bt = ht(42438),
+       Ut = ht(716),
+       Gt = ht(432),
+       et = ht(11932),
+       kt = ht(42423),
+       mt = ht(11969),
+       Tt = ht(41982);
+     var Ot = ht(42363),
+       rt = ht(41781),
+       ft = ht(42374),
+       Kt = ht(3028),
+       it = ht(441),
```

#### 624. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4937-L4943` → after: `L5448-L5454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5448-L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5448-L5454) · [Before (L4937-L4943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4937-L4943)

```diff
-       pe = je(2960),
-       ce = je(3077),
-       ve = je(39972),
-       Se = je(39981),
-       he = je(28),
-       Ge = je(42101),
-       Fe = je(40840);
+       ot = ht(3006),
+       It = ht(3132),
+       Qt = ht(40304),
+       Yt = ht(40308),
+       Bt = ht(26),
+       Dt = ht(42446),
+       Mt = ht(41157);
```

#### 625. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4945` → after: `L5456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5456) · [Before (L4945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4945)

```diff
-         let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fe.d;
+         let Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Mt.c;
```

#### 626. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4947` → after: `L5458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5458) · [Before (L4947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4947)

```diff
-           ae = (0, Ye.Kb)(je),
+           At = (0, Gt.Mb)(ht),
```

#### 627. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4954` → after: `L5465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5465) · [Before (L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4954)

```diff
-         const ie = re.l[ee].id,
+         const Tt = et.g[tt].id,
```

#### 628. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4978` → after: `L5489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5489) · [Before (L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4978)

```diff
-         let ae = (0, Ye.Kb)(je);
+         let At = (0, Gt.Mb)(ht);
```

#### 629. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4980` → after: `L5491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5491) · [Before (L4980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4980)

```diff
-         const Re = (0, Ye.Vb)(ae);
+         const bt = (0, Gt.Tb)(At);
```

#### 630. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4989` → after: `L5500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5500) · [Before (L4989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4989)

```diff
-         const Ke = re.l[ee].id,
+         const mt = et.g[tt].id,
```

#### 631. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L4991` → after: `L5502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5502) · [Before (L4991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L4991)

```diff
-           Ae = re.l[`Maple Ladder${ie}`].id,
+           Ot = et.g[`Maple Ladder${Tt}`].id,
```

#### 632. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5016` → after: `L5527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5527) · [Before (L5016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5016)

```diff
-               ae = re.l[ee].id;
+               At = et.g[tt].id;
```

#### 633. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5037-L5038` → after: `L5548-L5549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5548-L5549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5548-L5549) · [Before (L5037-L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5037-L5038)

```diff
-         ...Ye.Pc.reduce(((ee, Qe) => (ee[`${Qe} Popup Tower`] = {
-           block: `${Qe} Wool`,
+         ...Gt.Tc.reduce(((tt, pt) => (tt[`${pt} Popup Tower`] = {
+           block: `${pt} Wool`,
```

#### 634. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5053` → after: `L5564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5564) · [Before (L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5053)

```diff
-     var Te = je(42058);
+     var dt = ht(42398);
```

#### 635. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5056` → after: `L5567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5567) · [Before (L5056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5056)

```diff
-         me().copy(Ue, ee.TN), Ue[1] = 0, me().set(ee.p_, 0, 0, 0), me().set(ee.v_, 0, 0, 0), me().copy(ee.TN, Ue)
+         qt().copy(Wt, tt.sK), Wt[1] = 0, qt().set(tt.N_, 0, 0, 0), qt().set(tt.x_, 0, 0, 0), qt().copy(tt.sK, Wt)
```

#### 636. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5060` → after: `L5571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5571) · [Before (L5060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5060)

```diff
-         const Qe = ee.qL.k_(ee.TE);
+         const pt = tt.fC.btt(tt.LJ);
```

#### 637. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5065` → after: `L5576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5576) · [Before (L5065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5065)

```diff
-         const je = ee.qL.k_(ee.TE);
+         const ht = tt.fC.btt(tt.LJ);
```

#### 638. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5067` → after: `L5578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5578) · [Before (L5067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5067)

```diff
-         const le = null !== (Qe = ee.YMe) && void 0 !== Qe ? Qe : ee.camera.cQe();
+         const Lt = null !== (pt = tt.fRt) && void 0 !== pt ? pt : tt.camera.jpt();
```

#### 639. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5078-L5081` → after: `L5589-L5592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5589-L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5589-L5592) · [Before (L5078-L5081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5078-L5081)

```diff
-             const ae = (0, Ne.e)(),
-               Re = le.qL.nG(le.TE);
-             if (!ae.posSatisfiesModifyConstraints(le.TE, ...Re)) return !1;
-             const ne = null !== (Me = le.YMe) && void 0 !== Me ? Me : le.camera.cQe(),
+             const At = (0, Kt.b)(),
+               bt = Lt.fC.EY(Lt.LJ);
+             if (!At.posSatisfiesModifyConstraints(Lt.LJ, ...bt)) return !1;
+             const Ut = null !== (Rt = Lt.fRt) && void 0 !== Rt ? Rt : Lt.camera.jpt(),
```

#### 640. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5084` → after: `L5595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5595) · [Before (L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5084)

```diff
-             const oe = ae.getItemStat(le.TE, ee, "bridgeLength"),
+             const kt = At.getItemStat(Lt.LJ, tt, "bridgeLength"),
```

#### 641. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5090-L5097` → after: `L5601-L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5601-L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5601-L5608) · [Before (L5090-L5097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5090-L5097)

```diff
-               of Ke) ae.eP(ee[0], ee[1], ee[2], re.l[Qe].id);
-             const ie = ae.OMe(le.TE).getSelectedSlotIndex(),
-               Ae = ae.client.inventoryPrediction.predict(Te.b.remove(ie, 1, ee));
-             return (0, pe.sendColyMessage)(ce.uh, {
-               Xn: Ye,
-               xn: Qe,
-               UR: ne,
-               BR: Ae
+               of mt) At.Li(tt[0], tt[1], tt[2], et.g[pt].id);
+             const Tt = At.ERt(Lt.LJ).getSelectedSlotIndex(),
+               Ot = At.client.inventoryPrediction.predict(dt.c.remove(Tt, 1, tt));
+             return (0, ot.sendColyMessage)(It.Sg, {
+               Uk: Gt,
+               Gk: pt,
+               mb: Ut,
+               rb: Ot
```

#### 642. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5103-L5112` → after: `L5614-L5623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5614-L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5614-L5623) · [Before (L5103-L5112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5103-L5112)

```diff
-     var We = je(42055),
-       Ce = je(42082),
-       ye = je(42047),
-       Ie = je(40728),
-       He = je(11759),
-       se = je(41527),
-       be = je(1374),
-       de = je(127),
-       ke = je(42061);
-     const Oe = atob("MW03ajl4a2xvNDE="),
+     var gt = ht(42389),
+       Ft = ht(42415),
+       nt = ht(42380),
+       vt = ht(41068),
+       Zt = ht(12057),
+       yt = ht(41883),
+       Nt = ht(1388),
+       wt = ht(111),
+       xt = ht(42401);
+     const Ht = atob("YnEzbmwxYnhydA=="),
```

#### 643. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5114-L5118` → after: `L5625-L5629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5625-L5629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5625-L5629) · [Before (L5114-L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5114-L5118)

```diff
-       xe = (0, re.p)("Air"),
-       Ee = (0, re.p)("Fat Cactus"),
-       Ve = (0, re.p)("Fat Cactus|Growing"),
-       ue = (0, re.p)("Dry Fat Cactus"),
-       Ze = (0, re.p)("Obsidian"),
+       ct = (0, et.h)("Air"),
+       zt = (0, et.h)("Fat Cactus"),
+       Et = (0, et.h)("Fat Cactus|Growing"),
+       St = (0, et.h)("Dry Fat Cactus"),
+       Jt = (0, et.h)("Obsidian"),
```

#### 644. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5149` → after: `L5660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5660) · [Before (L5149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5149)

```diff
-         blendMode: ae.e.OneOne
+         blendMode: At.h.OneOne
```

#### 645. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5153-L5156` → after: `L5664-L5667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5664-L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5664-L5667) · [Before (L5153-L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5153-L5156)

```diff
-         this.heldItemCls = ee, this.hitEId = Qe, this.distanceTravelled = je, this.zR = le, this.targetBlock = Me, this.YL = ae, this.xi = void 0, this.bloxd = void 0, this.inven = void 0, this.selectedSlot = void 0, this.tryPutDownFluid = (ee, Qe, je) => {
-           const le = (0, ie.p)(je);
-           if (this.bloxd.Dp(...ee) === Qe && this.bloxd.canUseBucketAtPos(this.xi.TE, ...ee, le)) {
-             if (!re.l[je].HA && !this.bloxd.playerCanChangePos(this.xi.TE, ...ee)) return {
+         this.heldItemCls = tt, this.hitEId = pt, this.distanceTravelled = ht, this.eb = Lt, this.targetBlock = Rt, this.bC = At, this.FT = void 0, this.bloxd = void 0, this.inven = void 0, this.selectedSlot = void 0, this.tryPutDownFluid = (tt, pt, ht) => {
+           const Lt = (0, Tt.j)(ht);
+           if (this.bloxd.FQ(...tt) === pt && this.bloxd.canUseBucketAtPos(this.FT.LJ, ...tt, Lt)) {
+             if (!et.g[ht].sO && !this.bloxd.playerCanChangePos(this.FT.LJ, ...tt)) return {
```

#### 646. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5160-L5165` → after: `L5671-L5676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5671-L5676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5671-L5676) · [Before (L5160-L5165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5160-L5165)

```diff
-             (0, Ne.e)().eP(...ee, je);
-             const Qe = this.bloxd.client.inventoryPrediction.predict(this.xi.pG.creative ? null : Te.b.replace(this.selectedSlot, this.YL.name, "Bucket", {}));
-             return (0, pe.sendColyMessage)(ce.Li, {
-               IR: ee,
-               BR: Qe
-             }), ve.e.play((0, Se.f)("bucketEmpty"), 1), {
+             (0, Kt.b)().Li(...tt, ht);
+             const pt = this.bloxd.client.inventoryPrediction.predict(this.FT.uB.creative ? null : dt.c.replace(this.selectedSlot, this.bC.name, "Bucket", {}));
+             return (0, ot.sendColyMessage)(It.fi, {
+               Nk: tt,
+               rb: pt
+             }), Qt.c.play((0, Yt.e)("bucketEmpty"), 1), {
```

#### 647. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5174` → after: `L5685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5685) · [Before (L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5174)

```diff
-         }, this.xi = (0, Ne.i)(), this.bloxd = (0, Ne.e)(), this.inven = this.xi.qL.OMe(this.xi.TE), this.selectedSlot = this.inven.getSelectedSlotIndex()
+         }, this.FT = (0, Kt.d)(), this.bloxd = (0, Kt.b)(), this.inven = this.FT.fC.ERt(this.FT.LJ), this.selectedSlot = this.inven.getSelectedSlotIndex()
```

#### 648. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5202` → after: `L5713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5713) · [Before (L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5202)

```diff
-         return this.sendAltAction(ce.vg), {
+         return this.sendAltAction(It.Kf), {
```

#### 649. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5209-L5211` → after: `L5720-L5722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5720-L5722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5720-L5722) · [Before (L5209-L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5209-L5211)

```diff
-         this.xi.nMe && (ee = [...this.xi.nMe], this.xi.NQe(ee, ee));
-         const Qe = (ee ? this.xi.camera.kee : 0) + this.bloxd.getBlockReach(this.xi.TE);
-         return this.xi.pickBlock(ee, this.xi.YMe, Qe, (ee => 0 !== ee))
+         this.FT.rRt && (tt = [...this.FT.rRt], this.FT.Bpt(tt, tt));
+         const pt = (tt ? this.FT.camera.Stt : 0) + this.bloxd.getBlockReach(this.FT.LJ);
+         return this.FT.pickBlock(tt, this.FT.fRt, pt, (tt => 0 !== tt))
```

#### 650. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5214-L5215` → after: `L5725-L5726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5725-L5726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5725-L5726) · [Before (L5214-L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5214-L5215)

```diff
-         if (this.hitEId || !this.YL) return;
-         const ee = Ce.s[this.YL.name];
+         if (this.hitEId || !this.bC) return;
+         const tt = Ft.r[this.bC.name];
```

#### 651. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5218-L5222` → after: `L5729-L5733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5729-L5733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5729-L5733) · [Before (L5218-L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5218-L5222)

```diff
-         if (!Qe || !(0, Ce.o)(ee, Qe.kQe)) return;
-         const je = this.bloxd.client.inventoryPrediction.predict(this.xi.pG.creative ? null : Te.b.replace(this.selectedSlot, this.YL.name, "Air"));
-         return (0, pe.sendColyMessage)(ce.Fi, {
-           En: Qe.position,
-           BR: je
+         if (!pt || !(0, Ft.o)(tt, pt.pht)) return;
+         const ht = this.bloxd.client.inventoryPrediction.predict(this.FT.uB.creative ? null : dt.c.replace(this.selectedSlot, this.bC.name, "Air"));
+         return (0, ot.sendColyMessage)(It.$h, {
+           Je: pt.position,
+           rb: ht
```

#### 652. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5230` → after: `L5741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5741) · [Before (L5230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5230)

```diff
-         if (this.hitEId || !Xe.includes(null === (ee = this.YL) || void 0 === ee ? void 0 : ee.name)) return;
+         if (this.hitEId || !Vt.includes(null === (tt = this.bC) || void 0 === tt ? void 0 : tt.name)) return;
```

#### 653. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5234-L5236` → after: `L5745-L5747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5745-L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5745-L5747) · [Before (L5234-L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5234-L5236)

```diff
-             const Qe = (0, ie.w)(ee);
-             return "source" === (null === Qe || void 0 === Qe ? void 0 : Qe.state) ? Qe.kind.family : (0, ie.y)(ee)
-           }(je.kQe),
+             const pt = (0, Tt.s)(tt);
+             return "source" === (null === pt || void 0 === pt ? void 0 : pt.state) ? pt.kind.family : (0, Tt.v)(tt)
+           }(ht.pht),
```

#### 654. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5240` → after: `L5751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5751) · [Before (L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5240)

```diff
-                 return Qe ? (0, ie.r)("placedWater").sourceId : re.l.Water.id;
+                 return pt ? (0, Tt.m)("placedWater").sourceId : et.g.Water.id;
```

#### 655. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5242` → after: `L5753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5753) · [Before (L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5242)

```diff
-                 return Qe ? (0, ie.r)("placedLava").sourceId : re.l.Lava.id;
+                 return pt ? (0, Tt.m)("placedLava").sourceId : et.g.Lava.id;
```

#### 656. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5244` → after: `L5755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5755) · [Before (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5244)

```diff
-                 return re.l.Water.id;
+                 return et.g.Water.id;
```

#### 657. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5246` → after: `L5757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5757) · [Before (L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5246)

```diff
-                 return re.l.Lava.id;
+                 return et.g.Lava.id;
```

#### 658. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5250-L5254` → after: `L5761-L5765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5761-L5765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5761-L5765) · [Before (L5250-L5254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5250-L5254)

```diff
-           }(this.YL.name, this.bloxd.getClientPredictedOption(this.xi.TE, "fluidFlow"));
-         if (null !== Me && null === le && null !== (Qe = re.l[je.kQe]) && void 0 !== Qe && Qe.canBePlacedOver) return this.tryPutDownFluid(je.position, je.kQe, Me);
-         if (null !== le && null !== Me) return "lava" === le && "water" === (0, ie.p)(Me) ? this.tryPutDownFluid(je.position, je.kQe, Ze) : this.tryPutDownFluid(je.gN, xe, Me);
-         if (null !== le || De.includes(je.kQe)) {
-           if ("Bucket" !== this.YL.name && ("Empty Bottle" !== this.YL.name || "water" !== le)) return;
+           }(this.bC.name, this.bloxd.getClientPredictedOption(this.FT.LJ, "fluidFlow"));
+         if (null !== Rt && null === Lt && null !== (pt = et.g[ht.pht]) && void 0 !== pt && pt.canBePlacedOver) return this.tryPutDownFluid(ht.position, ht.pht, Rt);
+         if (null !== Lt && null !== Rt) return "lava" === Lt && "water" === (0, Tt.j)(Rt) ? this.tryPutDownFluid(ht.position, ht.pht, Jt) : this.tryPutDownFluid(ht.MK, ct, Rt);
+         if (null !== Lt || tp.includes(ht.pht)) {
+           if ("Bucket" !== this.bC.name && ("Empty Bottle" !== this.bC.name || "water" !== Lt)) return;
```

#### 659. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5256-L5258` → after: `L5767-L5769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5767-L5769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5767-L5769) · [Before (L5256-L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5256-L5258)

```diff
-             Qe = (0, Ye.ye)("Bucket" === this.YL.name, ee, this.bloxd.playerCanChangePos(this.xi.TE, ...je.position), this.bloxd.getClientPredictedOption(this.xi.TE, "preserveProtectedFluidSources"));
-           if (!Qe && !this.bloxd.canUseBucketAtPos(this.xi.TE, ...je.position, null)) return;
-           let Me = je.kQe,
+             pt = (0, Gt.Ie)("Bucket" === this.bC.name, tt, this.bloxd.playerCanChangePos(this.FT.LJ, ...ht.position), this.bloxd.getClientPredictedOption(this.FT.LJ, "preserveProtectedFluidSources"));
+           if (!pt && !this.bloxd.canUseBucketAtPos(this.FT.LJ, ...ht.position, null)) return;
+           let Rt = ht.pht,
```

#### 660. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5266-L5267` → after: `L5777-L5778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5777-L5778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5777-L5778) · [Before (L5266-L5267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5266-L5267)

```diff
-           } = (0, Ye.Xb)(this.xi.pG.creative, this.YL.name, ne);
-           if ("Bucket" === this.YL.name && (Me = ee ? Qe ? je.kQe : xe : ue, Re = "lava" !== le ? "Water Bucket" : "Lava Bucket"), oe) {
+           } = (0, Gt.Wb)(this.FT.uB.creative, this.bC.name, Ut);
+           if ("Bucket" === this.bC.name && (Rt = tt ? pt ? ht.pht : ct : St, bt = "lava" !== Lt ? "Water Bucket" : "Lava Bucket"), kt) {
```

#### 661. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5274-L5281` → after: `L5785-L5792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5785-L5792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5785-L5792) · [Before (L5274-L5281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5274-L5281)

```diff
-           Me !== je.kQe && this.bloxd.eP(...je.position, Me);
-           const Ke = this.bloxd.client.inventoryPrediction.predict(re ? Te.b.fillContainer(this.selectedSlot, this.YL.name, Re, ae) : null);
-           return (0, pe.sendColyMessage)(ce.hg, {
-             nK: je.position,
-             rn: Me,
-             Ko: ae,
-             BR: Ke
-           }), ve.e.play((0, Se.f)("bucketFill"), 1), {
+           Rt !== ht.pht && this.bloxd.Li(...ht.position, Rt);
+           const mt = this.bloxd.client.inventoryPrediction.predict(et ? dt.c.fillContainer(this.selectedSlot, this.bC.name, bt, At) : null);
+           return (0, ot.sendColyMessage)(It.Ef, {
+             fk: ht.position,
+             Ak: Rt,
+             Ve: At,
+             rb: mt
+           }), Qt.c.play((0, Yt.e)("bucketFill"), 1), {
```

#### 662. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5288` → after: `L5799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5799) · [Before (L5288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5288)

```diff
-           let ee = null === (ae = this.xi.Ole) || void 0 === ae ? void 0 : ae.gN,
+           let tt = null === (At = this.FT.JLt) || void 0 === At ? void 0 : At.MK,
```

#### 663. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5290` → after: `L5801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5801) · [Before (L5290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5290)

```diff
-           if (this.heldItemCls.checkTargetedBlockCanBePlacedOver() && (ee = this.zR, Qe = this.targetBlock), ee) return this.tryPutDownFluid(ee, Qe, Me)
+           if (this.heldItemCls.checkTargetedBlockCanBePlacedOver() && (tt = this.eb, pt = this.targetBlock), tt) return this.tryPutDownFluid(tt, pt, Rt)
```

#### 664. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5294-L5298` → after: `L5805-L5809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5805-L5809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5805-L5809) · [Before (L5294-L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5294-L5298)

```diff
-         if (!this.YL) return;
-         if ("Bowl" !== this.YL.name && (!this.YL.name.includes("Bowl of Cranberries") || "Bowl of Cranberries" === this.YL.name)) return;
-         if (this.targetBlock !== (0, re.p)("Cranberries_stage2")) return;
-         if (!this.bloxd.playerCanChangePos(this.xi.TE, ...this.zR)) return;
-         const ee = (0, re.p)("Cranberries_stage1");
+         if (!this.bC) return;
+         if ("Bowl" !== this.bC.name && (!this.bC.name.includes("Bowl of Cranberries") || "Bowl of Cranberries" === this.bC.name)) return;
+         if (this.targetBlock !== (0, et.h)("Cranberries_stage2")) return;
+         if (!this.bloxd.playerCanChangePos(this.FT.LJ, ...this.eb)) return;
+         const tt = (0, et.h)("Cranberries_stage1");
```

#### 665. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5300-L5308` → after: `L5811-L5819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5811-L5819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5811-L5819) · [Before (L5300-L5308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5300-L5308)

```diff
-         if ("Bowl" === this.YL.name && this.YL.amount > 1 && (Qe = this.inven.getFreeInventoryPosition(), null === Qe)) return;
-         this.bloxd.eP(...this.zR, ee);
-         const je = this.bloxd.getBowlItemName("Bowl of Cranberries", this.bloxd.getNumItemsInBowl(this.YL.name) + 1),
-           le = this.bloxd.client.inventoryPrediction.predict(Te.b.fillContainer(this.selectedSlot, this.YL.name, je, Qe));
-         return (0, pe.sendColyMessage)(ce.Eh, {
-           xo: this.zR,
-           rn: ee,
-           Ko: Qe,
-           BR: le
+         if ("Bowl" === this.bC.name && this.bC.amount > 1 && (pt = this.inven.getFreeInventoryPosition(), null === pt)) return;
+         this.bloxd.Li(...this.eb, tt);
+         const ht = this.bloxd.getBowlItemName("Bowl of Cranberries", this.bloxd.getNumItemsInBowl(this.bC.name) + 1),
+           Lt = this.bloxd.client.inventoryPrediction.predict(dt.c.fillContainer(this.selectedSlot, this.bC.name, ht, pt));
+         return (0, ot.sendColyMessage)(It.dh, {
+           Rk: this.eb,
+           Ak: tt,
+           Ve: pt,
+           rb: Lt
```

#### 666. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5317-L5318` → after: `L5828-L5829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5828-L5829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5828-L5829) · [Before (L5317-L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5317-L5318)

```diff
-         const je = null === (ee = this.xi.qL.nae(this.hitEId)) || void 0 === ee ? void 0 : ee.lifeformType,
-           le = (0, fe.t)(null === (Qe = this.YL) || void 0 === Qe ? void 0 : Qe.name, je, this.distanceTravelled);
+         const ht = null === (tt = this.FT.fC.mAt(this.hitEId)) || void 0 === tt ? void 0 : tt.lifeformType,
+           Lt = (0, ft.w)(null === (pt = this.bC) || void 0 === pt ? void 0 : pt.name, ht, this.distanceTravelled);
```

#### 667. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5321` → after: `L5832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5832) · [Before (L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5321)

```diff
-           if (this.YL.amount > 1 && (ee = this.inven.getFreeInventoryPosition(), null === ee)) return {
+           if (this.bC.amount > 1 && (tt = this.inven.getFreeInventoryPosition(), null === tt)) return {
```

#### 668. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5325-L5329` → after: `L5836-L5840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5836-L5840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5836-L5840) · [Before (L5325-L5329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5325-L5329)

```diff
-           const Qe = this.bloxd.client.inventoryPrediction.predict(Te.b.fillContainer(this.selectedSlot, "Empty Bottle", "Milk Potion", ee));
-           return (0, pe.sendColyMessage)(ce.Bh, {
-             LR: this.hitEId,
-             Ko: ee,
-             BR: Qe
+           const pt = this.bloxd.client.inventoryPrediction.predict(dt.c.fillContainer(this.selectedSlot, "Empty Bottle", "Milk Potion", tt));
+           return (0, ot.sendColyMessage)(It.ch, {
+             kb: this.hitEId,
+             Ve: tt,
+             rb: pt
```

#### 669. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5335-L5338` → after: `L5846-L5849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5846-L5849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5846-L5849) · [Before (L5335-L5338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5335-L5338)

```diff
-         return "Shear" === le ? ((0, pe.sendColyMessage)(ce.Bh, {
-           LR: this.hitEId,
-           Ko: null,
-           BR: this.bloxd.client.inventoryPrediction.predict(null)
+         return "Shear" === Lt ? ((0, ot.sendColyMessage)(It.ch, {
+           kb: this.hitEId,
+           Ve: null,
+           rb: this.bloxd.client.inventoryPrediction.predict(null)
```

#### 670. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5347-L5350` → after: `L5858-L5861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5858-L5861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5858-L5861) · [Before (L5347-L5350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5347-L5350)

```diff
-         const je = null === (ee = this.xi.qL.nae(this.hitEId)) || void 0 === ee ? void 0 : ee.lifeformType;
-         if (!ne.p.includes(je)) return;
-         this.sendAltAction(ce.rg), this.sendAltAction(ce.vg);
-         const le = (0, fe.j)(je, null === (Qe = this.YL) || void 0 === Qe ? void 0 : Qe.name);
+         const ht = null === (tt = this.FT.fC.mAt(this.hitEId)) || void 0 === tt ? void 0 : tt.lifeformType;
+         if (!Ut.l.includes(ht)) return;
+         this.sendAltAction(It.If), this.sendAltAction(It.Kf);
+         const Lt = (0, ft.l)(ht, null === (pt = this.bC) || void 0 === pt ? void 0 : pt.name);
```

#### 671. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5358` → after: `L5869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5869) · [Before (L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5358)

```diff
-         if ("Name Tag" === (null === (ee = this.YL) || void 0 === ee ? void 0 : ee.name)) {
+         if ("Name Tag" === (null === (tt = this.bC) || void 0 === tt ? void 0 : tt.name)) {
```

#### 672. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5361-L5362` → after: `L5872-L5873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5872-L5873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5872-L5873) · [Before (L5361-L5362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5361-L5362)

```diff
-             const ee = null === (je = this.xi.qL.nae(this.hitEId)) || void 0 === je ? void 0 : je.lifeformType;
-             if (ne.p.includes(ee)) return
+             const tt = null === (ht = this.FT.fC.mAt(this.hitEId)) || void 0 === ht ? void 0 : ht.lifeformType;
+             if (Ut.l.includes(tt)) return
```

#### 673. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5364` → after: `L5875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5875) · [Before (L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5364)

```diff
-           return he.i.iK("EditNameTag", null !== (Qe = this.YL.attributes.customAttributes.text) && void 0 !== Qe ? Qe : ""), {
+           return Bt.m.bm("EditNameTag", null !== (pt = this.bC.attributes.customAttributes.text) && void 0 !== pt ? pt : ""), {
```

#### 674. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5372-L5375` → after: `L5883-L5886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5883-L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5883-L5886) · [Before (L5372-L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5372-L5375)

```diff
-         if ("Book" === (null === (ee = this.YL) || void 0 === ee ? void 0 : ee.name)) return he.i.iK("EditBook", {
-           pages: (0, Me.V)(this.YL.attributes.customAttributes.pages),
-           title: null !== (Qe = this.YL.attributes.customDisplayName) && void 0 !== Qe ? Qe : "Title",
-           isPublished: !!this.YL.attributes.customDescription
+         if ("Book" === (null === (tt = this.bC) || void 0 === tt ? void 0 : tt.name)) return Bt.m.bm("EditBook", {
+           pages: (0, Rt.R)(this.bC.attributes.customAttributes.pages),
+           title: null !== (pt = this.bC.attributes.customDisplayName) && void 0 !== pt ? pt : "Title",
+           isPublished: !!this.bC.attributes.customDescription
```

#### 675. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5383` → after: `L5894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5894) · [Before (L5383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5383)

```diff
-         const Qe = (0, Ye.Jb)(null === (ee = this.YL) || void 0 === ee ? void 0 : ee.name);
+         const pt = (0, Gt.Ib)(null === (tt = this.bC) || void 0 === tt ? void 0 : tt.name);
```

#### 676. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5385-L5387` → after: `L5896-L5898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5896-L5898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5896-L5898) · [Before (L5385-L5387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5385-L5387)

```diff
-         const je = (0, Ye.Fb)(Qe),
-           le = this.xi.qL.XMe(this.xi.TE);
-         return ke.c.swapPosClient(le, je, this.selectedSlot), {
+         const ht = (0, Gt.Gb)(pt),
+           Lt = this.FT.fC.SRt(this.FT.LJ);
+         return xt.d.swapPosClient(Lt, ht, this.selectedSlot), {
```

#### 677. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5396-L5398` → after: `L5907-L5909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5907-L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5907-L5909) · [Before (L5396-L5398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5396-L5398)

```diff
-           le = this.bloxd.getItemStat(this.xi.TE, null === (ee = this.YL) || void 0 === ee ? void 0 : ee.name, "harvests");
-         if (this.bloxd.playerCanChangePos(this.xi.TE, ...this.zR)) {
-           if ("wood" === le && Ye.ce.includes(je)) return this.sendAltAction(ce.pg), (0, Ne.e)().eP(...this.zR, (0, re.p)(`Barkless ${je}`)), {
+           Lt = this.bloxd.getItemStat(this.FT.LJ, null === (tt = this.bC) || void 0 === tt ? void 0 : tt.name, "harvests");
+         if (this.bloxd.playerCanChangePos(this.FT.LJ, ...this.eb)) {
+           if ("wood" === Lt && Gt.pe.includes(ht)) return this.sendAltAction(It.Gf), (0, Kt.b)().Li(...this.eb, (0, et.h)(`Barkless ${ht}`)), {
```

#### 678. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5402-L5404` → after: `L5913-L5915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5913-L5915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5913-L5915) · [Before (L5402-L5404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5402-L5404)

```diff
-           if ("Shears" === (null === (Qe = this.YL) || void 0 === Qe ? void 0 : Qe.name)) {
-             const ee = Ye.ve.get(je);
-             if (void 0 !== ee) return this.sendAltAction(ce.pg), (0, Ne.e)().eP(...this.zR, (0, re.p)(ee)), {
+           if ("Shears" === (null === (pt = this.bC) || void 0 === pt ? void 0 : pt.name)) {
+             const tt = Gt.Fe.get(ht);
+             if (void 0 !== tt) return this.sendAltAction(It.Gf), (0, Kt.b)().Li(...this.eb, (0, et.h)(tt)), {
```

#### 679. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5409` → after: `L5920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5920) · [Before (L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5409)

```diff
-           return "cuttable" === le && Ye.zc.includes((0, re.i)(this.targetBlock)) ? (this.sendAltAction(ce.pg), (0, Ne.e)().eP(...this.zR, (0, re.p)("Tilled Soil")), {
+           return "cuttable" === Lt && Gt.Dc.includes((0, et.d)(this.targetBlock)) ? (this.sendAltAction(It.Gf), (0, Kt.b)().Li(...this.eb, (0, et.h)("Tilled Soil")), {
```

#### 680. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5417-L5418` → after: `L5928-L5929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5928-L5929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5928-L5929) · [Before (L5417-L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5417-L5418)

```diff
-         if (!Le.includes(null === (ee = this.YL) || void 0 === ee ? void 0 : ee.name)) return;
-         return (null === (Qe = null === (je = Je[this.YL.name]) || void 0 === je ? void 0 : je.call(Je, this.xi)) || void 0 === Qe || Qe) && this.sendConsumableAltAction(this.xi.pG.creative ? null : Te.b.remove(this.selectedSlot, 1, this.YL.name)), {
+         if (!st.includes(null === (tt = this.bC) || void 0 === tt ? void 0 : tt.name)) return;
+         return (null === (pt = null === (ht = Pt[this.bC.name]) || void 0 === ht ? void 0 : ht.call(Pt, this.FT)) || void 0 === pt || pt) && this.sendConsumableAltAction(this.FT.uB.creative ? null : dt.c.remove(this.selectedSlot, 1, this.bC.name)), {
```

#### 681. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5426-L5427` → after: `L5937-L5938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5937-L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5937-L5938) · [Before (L5426-L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5426-L5427)

```diff
-         const Qe = null === (ee = this.xi.qL.WMe(this.hitEId)) || void 0 === ee ? void 0 : ee.mesh;
-         return (void 0 !== (null === Qe || void 0 === Qe ? void 0 : Qe.name) && Ce.H.some((ee => Qe.name.includes(ee))) || this.isThinVehicle(this.hitEId)) && this.distanceTravelled < 3 ? (this.sendAltAction(ce.rg), {
+         const pt = null === (tt = this.FT.fC.NRt(this.hitEId)) || void 0 === tt ? void 0 : tt.mesh;
+         return (void 0 !== (null === pt || void 0 === pt ? void 0 : pt.name) && Ft.D.some((tt => pt.name.includes(tt))) || this.isThinVehicle(this.hitEId)) && this.distanceTravelled < 3 ? (this.sendAltAction(It.If), {
```

#### 682. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5434-L5437` → after: `L5945-L5948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5945-L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5945-L5948) · [Before (L5434-L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5434-L5437)

```diff
-         if ("number" !== typeof(null === (Qe = this.xi.qL.WMe(ee)) || void 0 === Qe ? void 0 : Qe.uE)) return !1;
-         const je = (0, Ne.e)().client.getColyseusEntity(ee),
-           le = "BloxdBlock" === (null === je || void 0 === je ? void 0 : je.meshKind) ? (0, ae.h)(je) : null;
-         return "BloxdBlock" === (null === le || void 0 === le ? void 0 : le.type) && Ce.H.includes(le.opts.blockName)
+         if ("number" !== typeof(null === (pt = this.FT.fC.NRt(tt)) || void 0 === pt ? void 0 : pt.dJ)) return !1;
+         const ht = (0, Kt.b)().client.getColyseusEntity(tt),
+           Lt = "BloxdBlock" === (null === ht || void 0 === ht ? void 0 : ht.meshKind) ? (0, At.l)(ht) : null;
+         return "BloxdBlock" === (null === Lt || void 0 === Lt ? void 0 : Lt.type) && Ft.D.includes(Lt.opts.blockName)
```

#### 683. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5440` → after: `L5951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5951) · [Before (L5440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5440)

```diff
-         if ((0, we.e)(this.hitEId)) return this.sendAltAction(ce.vg), {
+         if ((0, rt.e)(this.hitEId)) return this.sendAltAction(It.Kf), {
```

#### 684. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5449-L5452` → after: `L5960-L5963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5960-L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5960-L5963) · [Before (L5449-L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5449-L5452)

```diff
-         const Qe = this.xi.qL.k_(this.xi.TE),
-           je = this.xi.qL.vMe(this.xi.TE);
-         if ((0, fe.h)(je, null === (ee = this.YL) || void 0 === ee ? void 0 : ee.name)) {
-           if ((0, fe.e)(this.xi, je) > 0) return {
+         const pt = this.FT.fC.btt(this.FT.LJ),
+           ht = this.FT.fC.lRt(this.FT.LJ);
+         if ((0, ft.i)(ht, null === (tt = this.bC) || void 0 === tt ? void 0 : tt.name)) {
+           if ((0, ft.f)(this.FT, ht) > 0) return {
```

#### 685. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5459-L5461` → after: `L5970-L5972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5970-L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5970-L5972) · [Before (L5459-L5461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5459-L5461)

```diff
-             const Me = this.bloxd.client.inventoryPrediction.predict(this.bloxd.getClientPredictedOption(this.xi.TE, "creative") ? null : Te.b.remove(ee, 1, this.inven.getItemAtIdx(ee).name)),
-               ae = null !== (le = this.xi.YMe) && void 0 !== le ? le : this.xi.camera.cQe();
-             this.bloxd.useGliderFuel(this.xi.TE, ae, Ye.e.getFirecrackerBoostMultiplier(this.YL)), this.bloxd.startGliderFuelCooldown(this.xi.TE, je, Ye.e.getFirecrackerCooldownMultiplier(this.YL));
+             const Rt = this.bloxd.client.inventoryPrediction.predict(this.bloxd.getClientPredictedOption(this.FT.LJ, "creative") ? null : dt.c.remove(tt, 1, this.inven.getItemAtIdx(tt).name)),
+               At = null !== (Lt = this.FT.fRt) && void 0 !== Lt ? Lt : this.FT.camera.jpt();
+             this.bloxd.useGliderFuel(this.FT.LJ, At, Gt.f.getFirecrackerBoostMultiplier(this.bC)), this.bloxd.startGliderFuelCooldown(this.FT.LJ, ht, Gt.f.getFirecrackerCooldownMultiplier(this.bC));
```

#### 686. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5463-L5468` → after: `L5974-L5979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5974-L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5974-L5979) · [Before (L5463-L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5463-L5468)

```diff
-               ne = this.bloxd.getLifeformEyePos(this.xi.TE, !0);
-             ne[1] += 2, me().wi(Re, ne, ae, 6), (0, pe.sendColyMessage)(ce.ok, {
-               Mo: Re,
-               ao: ee,
-               UR: ae,
-               BR: Me
+               Ut = this.bloxd.getLifeformEyePos(this.FT.LJ, !0);
+             Ut[1] += 2, qt().pr(bt, Ut, At, 6), (0, ot.sendColyMessage)(It.Rj, {
+               Kk: bt,
+               ik: tt,
+               mb: At,
+               rb: Rt
```

#### 687. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5470` → after: `L5981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5981) · [Before (L5470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5470)

```diff
-             const re = 8 * me().len(Qe.TN);
+             const et = 8 * qt().len(pt.sK);
```

#### 688. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5474` → after: `L5985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5985) · [Before (L5474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5474)

```diff
-             this.bloxd.client.meshCreator.newSingleBurstParticleSystem(eQ), ve.e.play((0, Se.f)("bow"), 1).rate(.6 + .2 * Math.random())
+             this.bloxd.client.meshCreator.newSingleBurstParticleSystem(pp), Qt.c.play((0, Yt.e)("bow"), 1).rate(.6 + .2 * Math.random())
```

#### 689. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5486` → after: `L5997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5997) · [Before (L5486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5486)

```diff
-           je = this.bloxd.playerCanChangePos(this.xi.TE, ...this.zR);
+           ht = this.bloxd.playerCanChangePos(this.FT.LJ, ...this.eb);
```

#### 690. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5488-L5489` → after: `L5999-L6000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R5999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L5999-L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L5999-L6000) · [Before (L5488-L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5488-L5489)

```diff
-         if ("Board" === Qe && je && !Ae.singleLineBoardActions.has(null === (Me = this.bloxd.blockDataOwner.getBlockData(...this.zR)) || void 0 === Me ? void 0 : Me.persisted.shared.text.split("\n")[0].toLowerCase())) return he.i.iK("EditBoard", {
-           pos: this.zR
+         if ("Board" === pt && ht && !Ot.singleLineBoardActions.has(null === (Rt = this.bloxd.blockDataOwner.getBlockData(...this.eb)) || void 0 === Rt ? void 0 : Rt.persisted.shared.text.split("\n")[0].toLowerCase())) return Bt.m.bm("EditBoard", {
+           pos: this.eb
```

#### 691. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5495-L5496` → after: `L6006-L6007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6006-L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6006-L6007) · [Before (L5495-L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5495-L5496)

```diff
-         if ((0, oe.h)(this.targetBlock) && je && !Ke.g.includes(null === (ee = this.YL) || void 0 === ee ? void 0 : ee.name) && !this.xi.qL.dMe(this.xi.TE).crouching) return he.i.iK("EditBoard", {
-           pos: this.zR
+         if ((0, kt.j)(this.targetBlock) && ht && !mt.k.includes(null === (tt = this.bC) || void 0 === tt ? void 0 : tt.name) && !this.FT.fC.zRt(this.FT.LJ).crouching) return Bt.m.bm("EditBoard", {
+           pos: this.eb
```

#### 692. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5503-L5505` → after: `L6014-L6016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6014-L6016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6014-L6016) · [Before (L5503-L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5503-L5505)

```diff
-           const ee = this.xi.pG.canEditCode && je;
-           return ee || this.xi.qL.dMe(this.xi.TE).crouching ? (he.i.iK("EditCodeBlock", {
-             pos: this.zR,
+           const tt = this.FT.uB.canEditCode && ht;
+           return tt || this.FT.fC.zRt(this.FT.LJ).crouching ? (Bt.m.bm("EditCodeBlock", {
+             pos: this.eb,
```

#### 693. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5517-L5518` → after: `L6028-L6029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6028-L6029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6028-L6029) · [Before (L5517-L5518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5517-L5518)

```diff
-         if ("Custom Lobby Block" === Qe && je) return he.i.iK("EditCustomLobbyBlock", {
-           pos: this.zR
+         if ("Custom Lobby Block" === pt && ht) return Bt.m.bm("EditCustomLobbyBlock", {
+           pos: this.eb
```

#### 694. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5524-L5525` → after: `L6035-L6036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6035-L6036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6035-L6036) · [Before (L5524-L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5524-L5525)

```diff
-         if ((0, fe.B)(Qe, je)) return he.i.iK("OpenIronChest", {
-           pos: this.zR
+         if ((0, ft.C)(pt, ht)) return Bt.m.bm("OpenIronChest", {
+           pos: this.eb
```

#### 695. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5531-L5534` → after: `L6042-L6045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6042-L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6042-L6045) · [Before (L5531-L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5531-L5534)

```diff
-         const ae = (0, ye.f)(Qe);
-         if (ae) return this.xi.pG.canCraft ? (he.i.iK("toggleMenu", `inventory|${ae.name}`), "Enchanting Table" === ae.name && he.i.iK("enchantingTable", {
-           ER: this.targetBlock,
-           position: this.zR
+         const At = (0, nt.g)(pt);
+         if (At) return this.FT.uB.canCraft ? (Bt.m.bm("toggleMenu", `inventory|${At.name}`), "Enchanting Table" === At.name && Bt.m.bm("enchantingTable", {
+           Vk: this.targetBlock,
+           position: this.eb
```

#### 696. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5543` → after: `L6054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6054) · [Before (L5543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5543)

```diff
-         if ((0, fe.k)(Qe)) return this.sendAltAction(ce.cg), {
+         if ((0, ft.m)(pt)) return this.sendAltAction(It.vf), {
```

#### 697. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5548` → after: `L6059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6059) · [Before (L5548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5548)

```diff
-         if (Ie.c.beds.includes(Qe)) return this.sendAltAction(ce.vg), {
+         if (vt.e.beds.includes(pt)) return this.sendAltAction(It.Kf), {
```

#### 698. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5553` → after: `L6064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6064) · [Before (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5553)

```diff
-         if (("Vending Machine" === Qe || "_Vending Machine Top" === Qe) && this.bloxd.getItemStat(this.xi.TE, this.targetBlock, "altActionable")) return this.sendAltAction(ce.vg), {
+         if (("Vending Machine" === pt || "_Vending Machine Top" === pt) && this.bloxd.getItemStat(this.FT.LJ, this.targetBlock, "altActionable")) return this.sendAltAction(It.Kf), {
```

#### 699. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5558` → after: `L6069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6069) · [Before (L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5558)

```diff
-         if ((0, He.e)(Qe) && this.bloxd.getItemStat(this.xi.TE, this.targetBlock, "altActionable")) return this.sendAltAction(ce.vg), {
+         if ((0, Zt.g)(pt) && this.bloxd.getItemStat(this.FT.LJ, this.targetBlock, "altActionable")) return this.sendAltAction(It.Kf), {
```

#### 700. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5563` → after: `L6074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6074) · [Before (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5563)

```diff
-         if ((0, re.t)((0, re.i)(this.targetBlock))) {
+         if ((0, et.p)((0, et.d)(this.targetBlock))) {
```

#### 701. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5566-L5567` → after: `L6077-L6078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6077-L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6077-L6078) · [Before (L5566-L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5566-L5567)

```diff
-           } = (0, Ne.e)().swapDoorTypeOpenClosed(this.xi.TE, ...this.zR, this.targetBlock);
-           return ee || console.error("swapDoorTypeOpenClosed did not succeed but should always succeed on client"), this.sendAltAction(ce.eg), {
+           } = (0, Kt.b)().swapDoorTypeOpenClosed(this.FT.LJ, ...this.eb, this.targetBlock);
+           return tt || console.error("swapDoorTypeOpenClosed did not succeed but should always succeed on client"), this.sendAltAction(It.Bf), {
```

#### 702. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5576-L5577` → after: `L6087-L6088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6087-L6088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6087-L6088) · [Before (L5576-L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5576-L5577)

```diff
-           if (null !== ee && ee < le.h.bookshelfBookCount && "Book" === (null === (Re = this.YL) || void 0 === Re ? void 0 : Re.name)) {
-             this.xi.qL.OMe(this.xi.TE).setItemSlot(this.selectedSlot, "Air", null)
+           if (null !== tt && tt < Lt.e.bookshelfBookCount && "Book" === (null === (bt = this.bC) || void 0 === bt ? void 0 : bt.name)) {
+             this.FT.fC.ERt(this.FT.LJ).setItemSlot(this.selectedSlot, "Air", null)
```

#### 703. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5579` → after: `L6090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6090) · [Before (L5579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5579)

```diff
-           return this.sendAltAction(ce._f), {
+           return this.sendAltAction(It.tf), {
```

#### 704. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5586-L5588` → after: `L6097-L6099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6097-L6099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6097-L6099) · [Before (L5586-L5588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5586-L5588)

```diff
-           const ee = null === (ne = this.bloxd.blockDataOwner.getBlockData(...this.zR)) || void 0 === ne || null === (Ye = ne.persisted) || void 0 === Ye ? void 0 : Ye.mail;
-           if (void 0 !== ee && ee < le.h.mailboxBookCount && "Book" === (null === (ie = this.YL) || void 0 === ie ? void 0 : ie.name)) {
-             this.xi.qL.OMe(this.xi.TE).setItemSlot(this.selectedSlot, "Air", null)
+           const tt = null === (Ut = this.bloxd.blockDataOwner.getBlockData(...this.eb)) || void 0 === Ut || null === (Gt = Ut.persisted) || void 0 === Gt ? void 0 : Gt.mail;
+           if (void 0 !== tt && tt < Lt.e.mailboxBookCount && "Book" === (null === (Tt = this.bC) || void 0 === Tt ? void 0 : Tt.name)) {
+             this.FT.fC.ERt(this.FT.LJ).setItemSlot(this.selectedSlot, "Air", null)
```

#### 705. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5590` → after: `L6101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6101) · [Before (L5590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5590)

```diff
-           return this.sendAltAction(ce._f), {
+           return this.sendAltAction(It.tf), {
```

#### 706. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5599` → after: `L6110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6110) · [Before (L5599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5599)

```diff
-         return "Cranberries_stage2" === ee ? (this.bloxd.eP(...this.zR, (0, re.p)("Cranberries_stage1")), this.sendAltAction(ce.lg), {
+         return "Cranberries_stage2" === tt ? (this.bloxd.Li(...this.eb, (0, et.h)("Cranberries_stage1")), this.sendAltAction(It.Ff), {
```

#### 707. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5602` → after: `L6113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6113) · [Before (L5602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5602)

```diff
-         }) : "Cotton_stage3" === ee ? (this.bloxd.eP(...this.zR, (0, re.p)("Cotton_stage2")), this.sendAltAction(ce.lg), {
+         }) : "Cotton_stage3" === tt ? (this.bloxd.Li(...this.eb, (0, et.h)("Cotton_stage2")), this.sendAltAction(It.Ff), {
```

#### 708. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5605` → after: `L6116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6116) · [Before (L5605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5605)

```diff
-         }) : this.targetBlock === (0, re.p)("Chili Pepper Plant|FreshlyGrown") ? (this.bloxd.eP(...this.zR, (0, re.p)("Chili Pepper Plant_stage2")), this.sendAltAction(ce.lg), {
+         }) : this.targetBlock === (0, et.h)("Chili Pepper Plant|FreshlyGrown") ? (this.bloxd.Li(...this.eb, (0, et.h)("Chili Pepper Plant_stage2")), this.sendAltAction(It.Ff), {
```

#### 709. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5608` → after: `L6119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6119) · [Before (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5608)

```diff
-         }) : this.targetBlock === (0, re.p)("Chili Pepper Plant|Lava|FreshlyGrown") ? (this.bloxd.eP(...this.zR, (0, re.p)("Chili Pepper Plant_stage2|Lava")), this.sendAltAction(ce.lg), {
+         }) : this.targetBlock === (0, et.h)("Chili Pepper Plant|Lava|FreshlyGrown") ? (this.bloxd.Li(...this.eb, (0, et.h)("Chili Pepper Plant_stage2|Lava")), this.sendAltAction(It.Ff), {
```

#### 710. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5611` → after: `L6122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6122) · [Before (L5611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5611)

```diff
-         }) : this.targetBlock === (0, re.p)("Corn Plant|FreshlyGrown") ? (this.bloxd.eP(...this.zR, (0, re.p)("Corn Plant_stage3")), this.sendAltAction(ce.lg), {
+         }) : this.targetBlock === (0, et.h)("Corn Plant|FreshlyGrown") ? (this.bloxd.Li(...this.eb, (0, et.h)("Corn Plant_stage3")), this.sendAltAction(It.Ff), {
```

#### 711. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5618` → after: `L6129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6129) · [Before (L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5618)

```diff
-         if (this.YL) return Re.i.includes(this.YL.name) ? (this.sendConsumableAltAction(null), {
+         if (this.bC) return bt.h.includes(this.bC.name) ? (this.sendConsumableAltAction(null), {
```

#### 712. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5621` → after: `L6132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6132) · [Before (L5621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5621)

```diff
-         }) : null !== (ee = this.YL) && void 0 !== ee && ee.name.includes("Crossbow Charged") ? (this.sendConsumableAltAction(Te.b.replace(this.selectedSlot, this.YL.name, this.YL.name.split(" Charged")[0])), {
+         }) : null !== (tt = this.bC) && void 0 !== tt && tt.name.includes("Crossbow Charged") ? (this.sendConsumableAltAction(dt.c.replace(this.selectedSlot, this.bC.name, this.bC.name.split(" Charged")[0])), {
```

#### 713. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5627-L5628` → after: `L6138-L6139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6138-L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6138-L6139) · [Before (L5627-L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5627-L5628)

```diff
-         if (!this.YL) return;
-         const ee = (0, Ce.e)(this.YL.name);
+         if (!this.bC) return;
+         const tt = (0, Ft.e)(this.bC.name);
```

#### 714. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5631` → after: `L6142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6142) · [Before (L5631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5631)

```diff
-           return this.xi.qL.vMe(this.xi.TE).physicsState.type !== ee.physicsState.type && (this.bloxd.useConsumableVehicle(this.YL.name), Qe = Te.b.remove(this.selectedSlot, 1, this.YL.name)), this.sendConsumableAltAction(Qe), {
+           return this.FT.fC.lRt(this.FT.LJ).physicsState.type !== tt.physicsState.type && (this.bloxd.useConsumableVehicle(this.bC.name), pt = dt.c.remove(this.selectedSlot, 1, this.bC.name)), this.sendConsumableAltAction(pt), {
```

#### 715. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5638` → after: `L6149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6149) · [Before (L5638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5638)

```diff
-         if (this.targetBlock) return (0, Ne.e)().getItemStat(this.xi.TE, this.targetBlock, "altActionable") ? (this.sendAltAction(ce.vg), {
+         if (this.targetBlock) return (0, Kt.b)().getItemStat(this.FT.LJ, this.targetBlock, "altActionable") ? (this.sendAltAction(It.Kf), {
```

#### 716. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5645` → after: `L6156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6156) · [Before (L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5645)

```diff
-         (0, pe.sendColyMessage)(ce.dg, {
+         (0, ot.sendColyMessage)(It.zf, {
```

#### 717. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5647` → after: `L6158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6158) · [Before (L5647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5647)

```diff
-           BR: Qe
+           rb: pt
```

#### 718. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5651` → after: `L6162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6162) · [Before (L5651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5651)

```diff
-         (0, pe.sendColyMessage)(ee, this.altActionPayload()), ee === ce.vg && this.triggerClientsideGameCallback()
+         (0, ot.sendColyMessage)(tt, this.altActionPayload()), tt === It.Kf && this.triggerClientsideGameCallback()
```

#### 719. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5656` → after: `L6167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6167) · [Before (L5656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5656)

```diff
-           Re = null !== (ee = null !== (Qe = null !== (je = null !== se.q && void 0 !== se.q ? se.q : be.b) && void 0 !== je ? je : ae) && void 0 !== Qe ? Qe : de.currentUrl.c) && void 0 !== ee ? ee : "0";
+           bt = null !== (tt = null !== (pt = null !== (ht = null !== yt.p && void 0 !== yt.p ? yt.p : Nt.b) && void 0 !== ht ? ht : At) && void 0 !== pt ? pt : wt.currentUrl.c) && void 0 !== tt ? tt : "0";
```

#### 720. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5658-L5662` → after: `L6169-L6173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6169-L6173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6169-L6173) · [Before (L5658-L5662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5658-L5662)

```diff
-           zR: null !== (le = this.zR) && void 0 !== le ? le : null,
-           LR: this.hitEId,
-           UR: null !== (Me = this.xi.YMe) && void 0 !== Me ? Me : this.xi.camera.cQe(),
-           qR: jQ(this.bloxd, this.YL),
-           JR: Re
+           eb: null !== (Lt = this.eb) && void 0 !== Lt ? Lt : null,
+           kb: this.hitEId,
+           mb: null !== (Rt = this.FT.fRt) && void 0 !== Rt ? Rt : this.FT.camera.jpt(),
+           Tb: Lp(this.bloxd, this.bC),
+           Ob: bt
```

#### 721. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5667` → after: `L6178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6178) · [Before (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5667)

```diff
-         this.bloxd.client.triggerGameCallback("onPlayerAltAction", this.xi.TE, null === (ee = this.zR) || void 0 === ee ? void 0 : ee[0], null === (Qe = this.zR) || void 0 === Qe ? void 0 : Qe[1], null === (je = this.zR) || void 0 === je ? void 0 : je[2], this.targetBlock ? (0, r … [truncated]
+         this.bloxd.client.triggerGameCallback("onPlayerAltAction", this.FT.LJ, null === (tt = this.eb) || void 0 === tt ? void 0 : tt[0], null === (pt = this.eb) || void 0 === pt ? void 0 : pt[1], null === (ht = this.eb) || void 0 === ht ? void 0 : ht[2], this.targetBlock ? (0, e … [truncated]
```

#### 722. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5671-L5675` → after: `L6182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6182) · [Before (L5671-L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5671-L5675)

```diff
-     const lQ = ["length", 0, 2, 1, 33554432, 67108864, 3, 229, 113, 204, "d", 130, 5, 8, 16, 75, 4, "cdOYw1", 512, "a", "012345", "c", 136, 15, "b", "f", 189, 6, "e", 1023, 161, 63, 128, 12, 228, 255, 132, 32, 24, 7, 18, 10, 19, 64, 65535, 223, 91, null, 115, 36, 192, 9, 114, 209 … [truncated]
- 
-     function MQ(...ee) {
-       if (ee[lQ[0]] = lQ[6], ee[lQ[1]] === lQ[17]) return ee[lQ[3]] + ee[lQ[2]]
-     }
+     const Rp = ["length", 1, "a", 0, 2, 3, null, 10, 60, void 0, "b", 129, "d", "e", 1023, 65536, 55296, 56320, 6, 12, 63, 128, 247, 192, 58, "Invalid byte index", 255, 224, 4, 31, "Invalid continuation byte", 240, 15, 212, 7, 18, !1, 174, 131];
```

#### 723. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5682-L5796` → after: `L6189-L6198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6189-L6198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6189-L6198) · [Before (L5682-L5796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5682-L5796)

```diff
-     "lBP_cq" in aQ && function(...ee) {
-       ee[lQ[0]] = lQ[1]
-     }(), ((...ee) => {
-       ee[lQ[0]] = lQ[1], "agwrFA" in aQ && function(...ee) {
-         RQ(ee[lQ[0]] = lQ[1], ee[lQ[46]] = function(...ee) {
-           function Qe(...ee) {
-             return ee[lQ[0]] = lQ[3], ne(ae(oe(ee[lQ[1]])))
-           }
- 
-           function je(...ee) {
-             return ee[lQ[0]] = lQ[2], ne(Re(oe(ee[lQ[1]]), oe(ee[lQ[3]])))
-           }
- 
-           function le(...ee) {
-             return ee[lQ[0]] = lQ[2], Ye(Re(oe(ee[lQ[1]]), oe(ee[lQ[3]])))
-           }
- ... (99 more removed lines; see GitHub link above)
+     "PNZScAN" in Ap && function(...tt) {
+       tt[Rp[0]] = Rp[3];
+       const pt = require("big-integer");
+       bp(tt[Rp[2]] = class {
+         static randomPrime(tt) {
+           const ht = pt.one.shiftLeft(tt - Rp[1]),
+             Lt = pt.one.shiftLeft(tt).prev();
+           for (;;) {
+             let tt = pt.randBetween(ht, Lt);
+             if (tt.isProbablePrime(256)) return tt
```

#### 724. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5798-L5805` → after: `L6200-L6212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6200-L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6200-L6212) · [Before (L5798-L5805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5798-L5805)

```diff
- 
-           function ve(...Qe) {
-             var je, le, Me, ae, Re, ne, Ye, re, oe, Ke, ie, Ae;
-             for (RQ(Qe[lQ[0]] = lQ[2], Qe[lQ[19]] = new Array(lQ[170], -lQ[171], lQ[172], -lQ[173], lQ[174], -lQ[175], lQ[176], lQ[177]), Qe[lQ[6]] = new Array(lQ[43])), RQ(Qe[lQ[1]][Qe[lQ[3]] >> lQ[12]] |= lQ[32] << lQ[38] - Qe[lQ[3]] % lQ[37], Qe[lQ[1]][(Qe[lQ[3]] + lQ[43] >> l … [truncated]
-               for (RQ(je = Qe[lQ[19]][lQ[1]], le = Qe[lQ[19]][lQ[3]], Me = Qe[lQ[19]][lQ[2]], ae = Qe[lQ[19]][lQ[6]], Re = Qe[lQ[19]][lQ[16]], ne = Qe[lQ[19]][lQ[12]], Ye = Qe[lQ[19]][lQ[27]], re = Qe[lQ[19]][lQ[39]]), Ke = lQ[1]; Ke < lQ[43]; Ke++) RQ(Qe[lQ[6]][Ke] = Ke < lQ[14] … [truncated]
-               RQ(Qe[lQ[19]][lQ[1]] = Se(je, Qe[lQ[19]][lQ[1]]), Qe[lQ[19]][lQ[3]] = Se(le, Qe[lQ[19]][lQ[3]]), Qe[lQ[19]][lQ[2]] = Se(Me, Qe[lQ[19]][lQ[2]]), Qe[lQ[19]][lQ[6]] = Se(ae, Qe[lQ[19]][lQ[6]]), Qe[lQ[19]][lQ[16]] = Se(Re, Qe[lQ[19]][lQ[16]]), Qe[lQ[19]][lQ[12]] = Se(ne … [truncated]
-             }
-             return Qe[lQ[19]]
+         }
+         static generate(...tt) {
+           tt[Rp[0]] = Rp[1];
+           const ht = pt(65537);
+           let Lt, Rt;
+           tt[Rp[2]] = Rp[9];
+           do {
+             bp(Lt = this.randomPrime(tt[Rp[3]] / Rp[4]), Rt = this.randomPrime(tt[Rp[3]] / Rp[4]), tt[Rp[2]] = pt.lcm(Lt.prev(), Rt.prev()))
+           } while (pt.gcd(ht, tt[Rp[2]]).notEquals(Rp[1]) || Lt.minus(Rt).abs().shiftRight(tt[Rp[3]] / Rp[4] - 100).isZero());
+           return {
+             e: ht,
+             n: Lt.multiply(Rt),
+             d: ht.modInv(tt[Rp[2]])
```

#### 725. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5807-L5825` → after: `L6214-L6232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6214-L6232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6214-L6232) · [Before (L5807-L5825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5807-L5825)

```diff
- 
-           function Se(...ee) {
-             return RQ(ee[lQ[0]] = lQ[2], ee[-lQ[45]] = (ee[lQ[1]] & lQ[44]) + (ee[lQ[3]] & lQ[44]), ee[lQ[6]] = (ee[lQ[1]] >> lQ[14]) + (ee[lQ[3]] >> lQ[14]) + (ee[-lQ[45]] >> lQ[14])), ee[lQ[6]] << lQ[14] | ee[-lQ[45]] & lQ[44]
-           }
-           return RQ(ee[lQ[0]] = lQ[1], ee[lQ[19]] = lQ[1], ee[lQ[24]] = ""), ee[lQ[2]] = new Array(lQ[106], lQ[107], -lQ[108], -lQ[109], lQ[110], lQ[111], -lQ[112], -lQ[113], -lQ[114], lQ[115], lQ[116], lQ[117], lQ[118], -lQ[119], -lQ[120], -lQ[121], -lQ[122], -lQ[123], lQ[124],  … [truncated]
-             hex: Qe,
-             b64: le,
-             any: Me,
-             hex_hmac: je,
-             b64_hmac: le,
-             any_hmac: Me
-           }
-         }(), console.log(ee[lQ[46]]))
-       }(), RQ(ee[lQ[10]] = lQ[1], jQ = (...Qe) => {
-         if (Qe[lQ[0]] = lQ[2], "hLeE6tS" in aQ && function(...ee) {
-             ee[lQ[0]] = lQ[1]
- ... (3 more removed lines; see GitHub link above)
+         }
+         static encrypt(...tt) {
+           return tt[Rp[0]] = Rp[5], pt(tt[Rp[3]]).modPow(tt[Rp[4]], tt[Rp[1]])
+         }
+         static decrypt(tt, ht, Lt) {
+           return pt(tt).modPow(ht, Lt)
+         }
+         static encode(...tt) {
+           tt[Rp[0]] = Rp[1];
+           const ht = tt[Rp[3]].split("").map((tt => tt.charCodeAt())).join("");
+           return pt(ht)
+         }
+         static decode(...tt) {
+           tt[Rp[0]] = Rp[1];
+           const pt = tt[Rp[3]].toString();
+           tt[Rp[2]] = "";
+ ... (3 more added lines; see GitHub link above)
```

#### 726. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5827-L5918` → after: `L6234-L6249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6234-L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6234-L6249) · [Before (L5827-L5918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5827-L5918)

```diff
-           if ("tGN3YP" in aQ && je(), Ge.g) Qe[-lQ[48]] = Qe[-lQ[48]] | lQ[16];
-           else if (pe.butto) {
-             function le(...ee) {
-               RQ(ee[lQ[0]] = lQ[1], ee[lQ[19]] = function(...ee) {
-                 for (RQ(ee[lQ[0]] = lQ[3], ee[lQ[3]] = ee[lQ[1]].length, ee[-lQ[58]] = [], ee[lQ[57]] = lQ[1], ee[lQ[10]] = lQ[1], ee[lQ[1]].sort(((ee, Qe) => ee - Qe))), ee[lQ[28]] = lQ[1]; ee[lQ[28]] < ee[lQ[3]]; ee[lQ[28]]++)
-                   if (!(ee[lQ[28]] > lQ[1] && ee[lQ[1]][ee[lQ[28]]] === ee[lQ[1]][ee[lQ[28]] - lQ[3]]))
-                     for (RQ(ee[lQ[57]] = ee[lQ[28]] + lQ[3], ee[lQ[10]] = ee[lQ[3]] - lQ[3]); ee[lQ[57]] < ee[lQ[10]];)
-                       if (ee[lQ[1]][ee[lQ[28]]] + ee[lQ[1]][ee[lQ[57]]] + ee[lQ[1]][ee[lQ[10]]] < lQ[1]) ee[lQ[57]]++;
-                       else if (ee[lQ[1]][ee[lQ[28]]] + ee[lQ[1]][ee[lQ[57]]] + ee[lQ[1]][ee[lQ[10]]] > lQ[1]) ee[lQ[10]]--;
-                 else {
-                   for (ee[-lQ[58]].push([ee[lQ[1]][ee[lQ[28]]], ee[lQ[1]][ee[lQ[57]]], ee[lQ[1]][ee[lQ[10]]]]); ee[lQ[57]] < ee[lQ[10]] && ee[lQ[1]][ee[lQ[57]]] === ee[lQ[1]][ee[lQ[57]] + lQ[3]];) ee[lQ[57]]++;
-                   for (; ee[lQ[57]] < ee[lQ[10]] && ee[lQ[1]][ee[lQ[10]]] === ee[lQ[1]][ee[lQ[10]] - lQ[3]];) ee[lQ[10]]--;
-                   RQ(ee[lQ[57]]++, ee[lQ[10]]--)
-                 }
-                 return ee[-lQ[58]]
-               }, console.log(ee[lQ[19]]))
- ... (76 more removed lines; see GitHub link above)
+           return tt[Rp[2]]
+         }
+       }, module.exports = tt[Rp[2]])
+     }(), ((...tt) => {
+       tt[Rp[0]] = Rp[3], "n9RCgL" in Ap && function(...tt) {
+         function pt() {}
+         tt[Rp[0]] = Rp[3], bp(tt[Rp[2]] = function(tt, ht) {
+           var Lt, Rt, At, bt, Ut, Gt = Rp[3];
+           for (bp(Lt = Rp[3], Rt = new pt(Rp[3]), At = Rt, bt = tt, Ut = ht); bt !== Rp[6] || Ut !== Rp[6];) bp(Lt = (bt ? bt.val : Rp[3]) + (Ut ? Ut.val : Rp[3]) + Gt, Gt = Math.floor(Lt / Rp[7]), At.next = new pt(Lt % Rp[7]), At = At.next, bt = bt ? bt.next : Rp[6], Ut = Ut ? U … [truncated]
+           return Gt && (At.next = new pt(Gt)), Rt.next
+         }, console.log(tt[Rp[2]]))
+       }(), bp(tt[Rp[38]] = Rp[3], Lp = (...pt) => {
+         if (bp(pt[Rp[0]] = Rp[4], pt[Rp[2]] = pt[Rp[3]].getItemId(pt[Rp[1]] === Rp[6] || void 0 === pt[Rp[1]] ? void 0 : pt[Rp[1]].name), pt[Rp[2]] = pt[Rp[2]] << Rp[5]), (0, ot.isInitSendColyMessage)(ot.sendColyMessage))
+           if (Dt.f) {
+             function ht() {
+               ! function(...tt) {
```

#### 727. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5920` → after: `L6251-L6252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6251-L6252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6251-L6252) · [Before (L5920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5920)

```diff
-                   return ee[lQ[0]] = lQ[2], ee[lQ[1]] >>> ee[lQ[3]]
+                   for (bp(tt[Rp[0]] = Rp[1], tt[Rp[2]] = [], tt[Rp[10]] = Rp[3], tt[-Rp[11]] = tt[Rp[3]].length, tt[Rp[12]] = Rp[9], tt[Rp[13]] = Rp[9]); tt[Rp[10]] < tt[-Rp[11]];) bp(tt[Rp[12]] = tt[Rp[3]].charCodeAt(tt[Rp[10]]++), tt[Rp[12]] >= Rp[16] && tt[Rp[12]] <= 56319 &&  … [truncated]
+                   return tt[Rp[2]]
```

#### 728. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5923-L5924` → after: `L6255-L6256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6255-L6256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6255-L6256) · [Before (L5923-L5924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5923-L5924)

```diff
-                 function Ke(...ee) {
-                   return ee[lQ[0]] = lQ[6], ee[lQ[1]] & ee[lQ[3]] ^ ~ee[lQ[1]] & ee[lQ[2]]
+                 function ht(tt) {
+                   if (tt >= Rp[16] && tt <= 57343) throw Error("Lone surrogate U+" + tt.toString(16).toUpperCase() + " is not a scalar valu" + Rp[13])
```

#### 729. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5928` → after: `L6260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6260) · [Before (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5928)

```diff
-                   return ee[lQ[0]] = lQ[6], ee[lQ[1]] & ee[lQ[3]] ^ ee[lQ[1]] & ee[lQ[2]] ^ ee[lQ[3]] & ee[lQ[2]]
+                   return pt[Rp[0]] = Rp[4], tt[Rp[2]](pt[Rp[3]] >> pt[Rp[1]] & Rp[20] | Rp[21])
```

#### 730. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5932` → after: `L6264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6264) · [Before (L5932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5932)

```diff
-                   return ee[lQ[0]] = lQ[3], re(ee[lQ[1]], lQ[2]) ^ re(ee[lQ[1]], lQ[95]) ^ re(ee[lQ[1]], lQ[96])
+                   return pt[Rp[0]] = Rp[1], (4294967168 & pt[Rp[3]]) == Rp[3] ? tt[Rp[2]](pt[Rp[3]]) : (pt[Rp[1]] = "", (4294965248 & pt[Rp[3]]) == Rp[3] ? pt[Rp[1]] = tt[Rp[2]](pt[Rp[3]] >> Rp[18] & Rp[29] | Rp[23]) : (4294901760 & pt[Rp[3]]) == Rp[3] ? bp(ht(pt[Rp[3]]), pt[Rp[1 … [truncated]
```

#### 731. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5936-L5940` → after: `L6268-L6270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6268-L6270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6268-L6270) · [Before (L5936-L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5936-L5940)

```diff
-                   return ee[lQ[0]] = lQ[3], re(ee[lQ[1]], lQ[27]) ^ re(ee[lQ[1]], lQ[97]) ^ re(ee[lQ[1]], lQ[98])
-                 }
- 
-                 function fe(ee) {
-                   return re(ee, lQ[39]) ^ re(ee, lQ[40]) ^ oe(ee, lQ[6])
+                   if (pt[Rp[0]] = Rp[3], tt[Rp[22]] >= tt[Rp[24]]) throw Error(Rp[25]);
+                   if (bp(pt[-Rp[20]] = tt[Rp[12]][tt[Rp[22]]] & Rp[26], tt[Rp[22]]++), (pt[-Rp[20]] & Rp[23]) == Rp[21]) return pt[-Rp[20]] & Rp[20];
+                   throw Error(Rp[30])
```

#### 732. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5944-L5951` → after: `L6274-L6279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6274-L6279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6274-L6279) · [Before (L5944-L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5944-L5951)

```diff
-                   return ee[lQ[0]] = lQ[3], re(ee[lQ[1]], lQ[99]) ^ re(ee[lQ[1]], lQ[42]) ^ oe(ee[lQ[1]], lQ[41])
-                 }
- 
-                 function Pe(...Qe) {
-                   var je, le, Me, ae, Re, ne, Ye, re, oe, Pe, pe, ce;
-                   for (RQ(Qe[lQ[0]] = lQ[2], Qe[lQ[2]] = new Array(lQ[170], -lQ[171], lQ[172], -lQ[173], lQ[174], -lQ[175], lQ[176], lQ[177]), Qe[lQ[6]] = new Array(lQ[43])), RQ(Qe[lQ[1]][Qe[lQ[3]] >> lQ[12]] |= lQ[32] << lQ[38] - Qe[lQ[3]] % lQ[37], Qe[lQ[1]][(Qe[lQ[3]] + lQ[43] … [truncated]
-                     for (RQ(je = Qe[lQ[2]][lQ[1]], le = Qe[lQ[2]][lQ[3]], Me = Qe[lQ[2]][lQ[2]], ae = Qe[lQ[2]][lQ[6]], Re = Qe[lQ[2]][lQ[16]], ne = Qe[lQ[2]][lQ[12]], Ye = Qe[lQ[2]][lQ[27]], re = Qe[lQ[2]][lQ[39]]), Pe = lQ[1]; Pe < lQ[43]; Pe++) RQ(Qe[lQ[6]][Pe] = Pe < lQ[14] ? … [truncated]
-                     RQ(Qe[lQ[2]][lQ[1]] = me(je, Qe[lQ[2]][lQ[1]]), Qe[lQ[2]][lQ[3]] = me(le, Qe[lQ[2]][lQ[3]]), Qe[lQ[2]][lQ[2]] = me(Me, Qe[lQ[2]][lQ[2]]), Qe[lQ[2]][lQ[6]] = me(ae, Qe[lQ[2]][lQ[6]]), Qe[lQ[2]][lQ[16]] = me(Re, Qe[lQ[2]][lQ[16]]), Qe[lQ[2]][lQ[12]] = me(ne, Qe[ … [truncated]
+                   if (bp(pt[Rp[0]] = Rp[3], pt[Rp[2]] = Rp[9], pt[Rp[1]] = Rp[9], pt[Rp[4]] = Rp[9], pt[-Rp[33]] = Rp[9], pt[Rp[28]] = Rp[9]), tt[Rp[22]] > tt[Rp[24]]) throw Error(Rp[25]);
+                   if (tt[Rp[22]] == tt[Rp[24]]) return Rp[36];
+                   if (bp(pt[Rp[2]] = tt[Rp[12]][tt[Rp[22]]] & Rp[26], tt[Rp[22]]++), (pt[Rp[2]] & Rp[21]) == Rp[3]) return pt[Rp[2]];
+                   if ((pt[Rp[2]] & Rp[27]) == Rp[23]) {
+                     if (bp(pt[Rp[1]] = At(), pt[Rp[28]] = (pt[Rp[2]] & Rp[29]) << Rp[18] | pt[Rp[1]]), pt[Rp[28]] >= Rp[21]) return pt[Rp[28]];
+                     throw Error(Rp[30])
```

#### 733. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5953-L5983` → after: `L6281-L6286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6281-L6286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6281-L6286) · [Before (L5953-L5983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5953-L5983)

```diff
-                   return Qe[lQ[2]]
-                 }
- 
-                 function me(...ee) {
-                   return RQ(ee[lQ[0]] = lQ[2], ee[lQ[2]] = (ee[lQ[1]] & lQ[44]) + (ee[lQ[3]] & lQ[44]), ee[-lQ[179]] = (ee[lQ[1]] >> lQ[14]) + (ee[lQ[3]] >> lQ[14]) + (ee[lQ[2]] >> lQ[14])), ee[-lQ[179]] << lQ[14] | ee[lQ[2]] & lQ[44]
-                 }
-                 return RQ(ee[lQ[0]] = lQ[1], ee[-lQ[65]] = lQ[1], ee[lQ[24]] = ""), ee[lQ[178]] = new Array(lQ[106], lQ[107], -lQ[108], -lQ[109], lQ[110], lQ[111], -lQ[112], -lQ[113], -lQ[114], lQ[115], lQ[116], lQ[117], lQ[118], -lQ[119], -lQ[120], -lQ[121], -lQ[122], -lQ[123],  … [truncated]
-                   hex: function(...ee) {
-                     return ee[lQ[0]] = lQ[3], Me(function(...ee) {
-                       return ee[lQ[0]] = lQ[3], Ye(Pe(ne(ee[lQ[1]]), ee[lQ[1]].length * lQ[13]))
-                     }(Re(ee[lQ[1]])))
-                   },
-                   b64: Qe,
-                   any: je,
-                   hex_hmac: function(...ee) {
-                     return ee[lQ[0]] = lQ[2], Me(le(Re(ee[lQ[1]]), Re(ee[lQ[3]])))
- ... (15 more removed lines; see GitHub link above)
+                   if ((pt[Rp[2]] & Rp[31]) == Rp[27]) {
+                     if (bp(pt[Rp[1]] = At(), pt[Rp[4]] = At(), pt[Rp[28]] = (pt[Rp[2]] & Rp[32]) << Rp[19] | pt[Rp[1]] << Rp[18] | pt[Rp[4]]), pt[Rp[28]] >= 2048) return ht(pt[Rp[28]]), pt[Rp[28]];
+                     throw Error(Rp[30])
+                   }
+                   if ((248 & pt[Rp[2]]) == Rp[31] && (bp(pt[Rp[1]] = At(), pt[Rp[4]] = At(), pt[-Rp[33]] = At(), pt[Rp[28]] = (pt[Rp[2]] & Rp[34]) << Rp[35] | pt[Rp[1]] << Rp[19] | pt[Rp[4]] << Rp[18] | pt[-Rp[33]]), pt[Rp[28]] >= Rp[15] && pt[Rp[28]] <= 1114111)) return pt[Rp[28 … [truncated]
+                   throw Error("Invalid UTF-8 detected")
```

#### 734. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5985` → after: `L6288-L6301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6288-L6301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6288-L6301) · [Before (L5985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5985)

```diff
-               }, console.log(ee[lQ[24]]))
+                 bp(tt[Rp[0]] = Rp[1], tt[Rp[2]] = String.fromCharCode), bp(tt[Rp[12]] = Rp[9], tt[Rp[24]] = Rp[9], tt[Rp[22]] = Rp[9]), bp(tt[Rp[3]].version = "3.0.0", tt[Rp[3]].encode = function(tt) {
+                   var ht, Lt, At, bt, Ut = pt(tt);
+                   for (bp(ht = Ut.length, Lt = -Rp[1], At = void 0, bt = ""); ++Lt < ht;) bp(At = Ut[Lt], bt += Rt(At));
+                   return bt
+                 }, tt[Rp[3]].decode = function(...ht) {
+                   for (bp(ht[Rp[0]] = Rp[1], tt[Rp[12]] = pt(ht[Rp[3]]), tt[Rp[24]] = tt[Rp[12]].length, tt[Rp[22]] = Rp[3], ht[-Rp[37]] = [], ht[Rp[10]] = Rp[9]);
+                     (ht[Rp[10]] = bt()) !== Rp[36];) ht[-Rp[37]].push(ht[Rp[10]]);
+                   return function(pt) {
+                     var ht, Lt, Rt, At = pt.length;
+                     for (bp(ht = -Rp[1], Lt = void 0, Rt = ""); ++ht < At;)(Lt = pt[ht]) > 65535 && bp(Lt -= Rp[15], Rt += tt[Rp[2]](Lt >>> Rp[7] & Rp[14] | Rp[16]), Lt = Rp[17] | Lt & Rp[14]), Rt += tt[Rp[2]](Lt);
+                     return Rt
+                   }(ht[-Rp[37]])
+                 })
+               }("undefined" === typeof exports ? this.utf8 = {} : exports)
```

#### 735. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5987` → after: `L6303-L6315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6303-L6315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6303-L6315) · [Before (L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5987)

```diff
-             "PB_rXIV" in aQ && ae(), Qe[-lQ[48]] = Qe[-lQ[48]] | lQ[6]
+             "bfwIIcG" in Ap && ht(), pt[Rp[2]] = pt[Rp[2]] | Rp[28]
+           } else if (ot.butto) {
+           function Lt() {
+             var tt;
+             bp(tt = function(pt, ht, Lt, Rt, At, bt) {
+               var Ut, Gt = Rp[6];
+               if (!(bt < Rp[3])) {
+                 if (bt === Rp[3]) return pt.push(ht);
+                 for (Ut = Lt; Ut < Rt && !(At[Ut] > bt); Ut++) Ut > Lt && At[Ut] === At[Ut - Rp[1]] || bp(Gt = Array.from(ht), Gt.push(At[Ut]), tt(pt, Gt, Ut + Rp[1], Rt, At, bt - At[Ut]))
+               }
+             }, console.log((function(...pt) {
+               return bp(pt[Rp[0]] = Rp[4], pt[Rp[4]] = [], pt[Rp[10]] = pt[Rp[3]].length, pt[Rp[3]].sort(((tt, pt) => tt - pt)), tt(pt[Rp[4]], [], Rp[3], pt[Rp[10]], pt[Rp[3]], pt[Rp[1]])), pt[Rp[4]]
+             })))
```

#### 736. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5989` → after: `L6317-L6319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6317-L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6317-L6319) · [Before (L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5989)

```diff
-         } else {
+           "FatSB7" in Ap && Lt(), pt[Rp[2]] = 5 | pt[Rp[2]]
+         } else tt[Rp[38]]++ === Rp[28] ? (tt[Rp[38]] = Rp[3], pt[Rp[2]] = pt[Rp[2]] | Rp[4]) : pt[Rp[2]] = pt[Rp[2]] | Rp[5];
+         else {
```

#### 737. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5991-L5997` → after: `L6321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6321) · [Before (L5991-L5997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5991-L5997)

```diff
-             RQ(ee[lQ[0]] = lQ[1], ee[-lQ[49]] = function(...ee) {
-               if (RQ(ee[lQ[0]] = lQ[3], ee[lQ[49]] = ee[lQ[1]].length), ee[lQ[49]] < lQ[2]) return lQ[1];
-               if (RQ(ee[lQ[24]] = Math.max(...ee[lQ[1]]), ee[lQ[6]] = Math.min(...ee[lQ[1]])), ee[lQ[24]] === ee[lQ[6]]) return lQ[1];
-               for (RQ(ee[-lQ[32]] = Array(ee[lQ[49]] - lQ[3]).fill(Number.MAX_SAFE_INTEGER), ee[lQ[28]] = Array(ee[lQ[49]] - lQ[3]).fill(Number.MIN_SAFE_INTEGER), ee[lQ[27]] = Math.ceil((ee[lQ[24]] - ee[lQ[6]]) / (ee[lQ[49]] - lQ[3])), ee[lQ[39]] = lQ[1]), ee[-lQ[50]] = lQ[1]; ee … [truncated]
-               for (RQ(ee[lQ[51]] = Number.MIN_SAFE_INTEGER, ee[-lQ[53]] = ee[lQ[6]]), ee[lQ[52]] = lQ[1]; ee[lQ[52]] < ee[lQ[49]] - lQ[3]; ee[lQ[52]]++) ee[-lQ[32]][ee[lQ[52]]] === Number.MAX_SAFE_INTEGER && ee[lQ[28]][ee[lQ[52]]] === Number.MIN_SAFE_INTEGER || RQ(ee[lQ[51]] = Ma … [truncated]
-               return ee[lQ[51]] = Math.max(ee[lQ[51]], ee[lQ[24]] - ee[-lQ[53]]), ee[lQ[51]]
-             }, console.log(ee[-lQ[49]]))
+             tt[Rp[0]] = Rp[3]
```

#### 738. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L5999` → after: `L6323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6323) · [Before (L5999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L5999)

```diff
-           "xmZ8Ix" in aQ && Re(), Qe[-lQ[48]] = Qe[-lQ[48]] | lQ[3]
+           "l1xKm7" in Ap && Rt(), pt[Rp[2]] = pt[Rp[2]] | Rp[1]
```

#### 739. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6001` → after: `L6325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6325) · [Before (L6001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6001)

```diff
-         return Qe[-lQ[48]]
+         return pt[Rp[2]]
```

#### 740. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6005` → after: `L6329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6329) · [Before (L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6005)

```diff
-   41883: (ee, Qe, je) => {
+   42234: (tt, pt, ht) => {
```

#### 741. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6013` → after: `L6337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6337) · [Before (L6013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6013)

```diff
-   41878: (ee, Qe, je) => {
+   42226: (tt, pt, ht) => {
```

#### 742. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6015` → after: `L6339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6339) · [Before (L6015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6015)

```diff
-       b: () => Pe
+       c: () => ot
```

#### 743. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6017` → after: `L6341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6341) · [Before (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6017)

```diff
-     var le = je(458),
+     var Lt = ht(441),
```

#### 744. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6019-L6027` → after: `L6343-L6353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6343-L6353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6343-L6353) · [Before (L6019-L6027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6019-L6027)

```diff
-       ae = je(41883),
-       Re = je(2981),
-       ne = (je(2960), je(41458)),
-       Ye = (je(3077), je(862)),
-       re = je(41040),
-       oe = je(40907),
-       Ke = je(41032),
-       ie = je(41890),
-       Ae = je(41784);
+       At = ht(42234),
+       bt = ht(3028),
+       Ut = ht(3006),
+       Gt = ht(41792),
+       et = ht(3132),
+       kt = ht(864),
+       mt = ht(41327),
+       Tt = ht(41223),
+       Ot = ht(41323),
+       rt = ht(42243),
+       ft = ht(42113);
```

#### 745. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6033` → after: `L6359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6359) · [Before (L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6033)

```diff
-         this.xi = void 0, this._playerEId = void 0, this.entityRayStart = [0, 0, 0], this.entityRayOrigin = new oe.Qf, this.entityRayDirection = new oe.Qf, this.entityRay = new Ke.i(this.entityRayOrigin, this.entityRayDirection), this.entityHitEId = null, this.xi = ee, this._play … [truncated]
+         this.FT = void 0, this._playerEId = void 0, this.entityRayStart = [0, 0, 0], this.entityRayOrigin = new Tt.ar, this.entityRayDirection = new Tt.ar, this.entityRay = new Ot.d(this.entityRayOrigin, this.entityRayDirection), this.entityHitEId = null, this.FT = tt, this._play … [truncated]
```

#### 746. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6037-L6038` → after: `L6363-L6364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6363-L6364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6363-L6364) · [Before (L6037-L6038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6037-L6038)

```diff
-         const je = this.doPickAction(null !== (Qe = this.xi.YMe) && void 0 !== Qe ? Qe : this.xi.camera.cQe(), ee);
-         return this._attackWasBlocked(je) && je.localHitPosition && je.o_ ? {
+         const ht = this.doPickAction(null !== (pt = this.FT.fRt) && void 0 !== pt ? pt : this.FT.camera.jpt(), tt);
+         return this._attackWasBlocked(ht) && ht.localHitPosition && ht.j_ ? {
```

#### 747. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6040` → after: `L6366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6366) · [Before (L6040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6040)

```diff
-           normal: je.o_
+           normal: ht.j_
```

#### 748. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6045-L6046` → after: `L6371-L6372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6371-L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6371-L6372) · [Before (L6045-L6046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6045-L6046)

```diff
-         const le = (0, Re.e)(),
-           ae = le.qMe(le.getLifeformEyePos(this._playerEId, !1)),
+         const Lt = (0, bt.b)(),
+           At = Lt.ZRt(Lt.getLifeformEyePos(this._playerEId, !1)),
```

#### 749. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6050` → after: `L6376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6376) · [Before (L6050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6050)

```diff
-           const je = this._tryDoPick(Ye, ee, Qe, ne ? we : null),
+           const ht = this._tryDoPick(Gt, tt, pt, Ut ? Kt : null),
```

#### 750. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6053` → after: `L6379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6379) · [Before (L6053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6053)

```diff
-           je.localHitPosition ? Re = je.localHitPosition : (Me().normalize(ee, ee), Re = Me().create(), Me().wi(Re, Ye, ee, 1e3)), Me().subtract(le, Re, ae), Me().normalize(le, le);
+           ht.localHitPosition ? bt = ht.localHitPosition : (Rt().normalize(tt, tt), bt = Rt().create(), Rt().pr(bt, Gt, tt, 1e3)), Rt().subtract(Lt, bt, At), Rt().normalize(Lt, Lt);
```

#### 751. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6055` → after: `L6381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6381) · [Before (L6055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6055)

```diff
-             ...this._tryDoPick(ae, le, Qe, ne ? fe : null),
+             ...this._tryDoPick(At, Lt, pt, Ut ? it : null),
```

#### 752. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6059` → after: `L6385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6385) · [Before (L6059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6059)

```diff
-         return this._tryDoPick(ae, ee, Qe, ne ? fe : null)
+         return this._tryDoPick(At, tt, pt, Ut ? it : null)
```

#### 753. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6062-L6063` → after: `L6388-L6389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6388-L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6388-L6389) · [Before (L6062-L6063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6062-L6063)

```diff
-         const je = (0, Re.e)(),
-           le = je.qMe(je.getLifeformEyePos(this._playerEId, !1)),
+         const ht = (0, bt.b)(),
+           Lt = ht.ZRt(ht.getLifeformEyePos(this._playerEId, !1)),
```

#### 754. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6065-L6066` → after: `L6391-L6392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6391-L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6391-L6392) · [Before (L6065-L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6065-L6066)

```diff
-           Ye = null !== ne && void 0 !== ne ? ne : le,
-           re = this._tryDoPick(Ye, ee, Qe + (ne ? Me().gR(ne, le) : 0));
+           Gt = null !== Ut && void 0 !== Ut ? Ut : Lt,
+           et = this._tryDoPick(Gt, tt, pt + (Ut ? Rt().ub(Ut, Lt) : 0));
```

#### 755. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6068` → after: `L6394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6394) · [Before (L6068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6068)

```diff
-         const oe = Me().gR(re.localHitPosition, le);
+         const kt = Rt().ub(et.localHitPosition, Lt);
```

#### 756. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6076-L6078` → after: `L6402-L6404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6402-L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6402-L6404) · [Before (L6076-L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6076-L6078)

```diff
-         if (this._playerEId !== this.xi.TE || 0 === this.xi.camera.Xee) return null;
-         const je = null !== (ee = null === (Qe = this.xi.CK.aRe()) || void 0 === Qe ? void 0 : Qe.eye) && void 0 !== ee ? ee : this.xi.CK.camera.globalPosition.XRe();
-         return Me().ei(je[0], je[1], je[2])
+         if (this._playerEId !== this.FT.LJ || 0 === this.FT.camera.Jtt) return null;
+         const ht = null !== (tt = null === (pt = this.FT.Wm.Tbt()) || void 0 === pt ? void 0 : pt.eye) && void 0 !== tt ? tt : this.FT.Wm.camera.globalPosition.bUt();
+         return Rt().AO(ht[0], ht[1], ht[2])
```

#### 757. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6089` → after: `L6415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6415) · [Before (L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6089)

```diff
-               ...this._tryDoPick(ee.localOrigin, Qe, je, !0 === le.visualiseRaycasts ? fe : null), localRayOrigin: ee.localOrigin, globalRayOrigin: ee.globalOrigin
+               ...this._tryDoPick(tt.localOrigin, pt, ht, !0 === Lt.visualiseRaycasts ? it : null), localRayOrigin: tt.localOrigin, globalRayOrigin: tt.globalOrigin
```

#### 758. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6094-L6097` → after: `L6420-L6423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6420-L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6420-L6423) · [Before (L6094-L6097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6094-L6097)

```diff
-         if (this._playerEId === this.xi.TE && this.xi.camera.kee < .01) return this.getDefaultWeaponRay();
-         if (!this.xi.qL.doe(this._playerEId)) return null;
-         const ee = this.xi.qL.WMe(this._playerEId),
-           Qe = null === ee || void 0 === ee ? void 0 : ee.uE;
+         if (this._playerEId === this.FT.LJ && this.FT.camera.Stt < .01) return this.getDefaultWeaponRay();
+         if (!this.FT.fC.Gmt(this._playerEId)) return null;
+         const tt = this.FT.fC.NRt(this._playerEId),
+           pt = null === tt || void 0 === tt ? void 0 : tt.dJ;
```

#### 759. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6099` → after: `L6425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6425) · [Before (L6099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6099)

```diff
-         const je = this.xi.CK.XE;
+         const ht = this.FT.Wm.QJ;
```

#### 760. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6105` → after: `L6431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6431) · [Before (L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6105)

```diff
-           ne = oe.Qf.TransformNormal(new oe.Qf(0, 0, 1), ae);
+           Ut = Tt.ar.TransformNormal(new Tt.ar(0, 0, 1), At);
```

#### 761. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6110` → after: `L6436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6436) · [Before (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6110)

```diff
-         return this.xi.NQe(Ye, re), {
+         return this.FT.Bpt(Gt, et), {
```

#### 762. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6121` → after: `L6447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6447) · [Before (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6121)

```diff
-             return null !== (Qe = this.getHeadRay()) && void 0 !== Qe ? Qe : this.getDefaultWeaponRay();
+             return null !== (pt = this.getHeadRay()) && void 0 !== pt ? pt : this.getDefaultWeaponRay();
```

#### 763. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6127` → after: `L6453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6453) · [Before (L6127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6127)

```diff
-         const ee = (0, Re.e)(),
+         const tt = (0, bt.b)(),
```

#### 764. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6130` → after: `L6456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6456) · [Before (L6130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6130)

```diff
-           localOrigin: ee.qMe(Qe),
+           localOrigin: tt.ZRt(pt),
```

#### 765. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6132` → after: `L6458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6458) · [Before (L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6132)

```diff
-           direction: ne.d.copyAimDirection(this.xi, [0, 0, 0]),
+           direction: Gt.e.copyAimDirection(this.FT, [0, 0, 0]),
```

#### 766. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6142` → after: `L6468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6468) · [Before (L6142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6142)

```diff
-           o_: Re,
+           j_: bt,
```

#### 767. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6144-L6145` → after: `L6470-L6471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6470-L6471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6470-L6471) · [Before (L6144-L6145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6144-L6145)

```diff
-         } = this.doPickAction(ee, Ye.h.entityInteractReach);
-         return Qe === ae.e.HIT_ENTITY ? je : null
+         } = this.doPickAction(tt, kt.e.entityInteractReach);
+         return pt === At.e.HIT_ENTITY ? ht : null
```

#### 768. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6149-L6150` → after: `L6475-L6476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6475-L6476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6475-L6476) · [Before (L6149-L6150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6149-L6150)

```diff
-         const ae = null !== (le = null === (Me = this.xi.qL.dMe(this._playerEId)) || void 0 === Me ? void 0 : Me.ridingVehicleEId) && void 0 !== le ? le : null,
-           Re = this.xi.qMe(ee, null, this.entityRayStart);
+         const At = null !== (Lt = null === (Rt = this.FT.fC.zRt(this._playerEId)) || void 0 === Rt ? void 0 : Rt.ridingVehicleEId) && void 0 !== Lt ? Lt : null,
+           bt = this.FT.ZRt(tt, null, this.entityRayStart);
```

#### 769. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6171-L6175` → after: `L6497-L6501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6497-L6501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6497-L6501) · [Before (L6171-L6175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6171-L6175)

```diff
-         const Me = (0, ie.e)(this.xi.CK, this.entityRay),
-           ae = null !== Me && void 0 !== Me && Me.hit ? Me.distance : null,
-           Re = this.xi.CK.XE.UA(this.entityRayOrigin, this.entityRayDirection, null !== ae && void 0 !== ae ? ae : ee);
-         if (Re) return this.entityHitEId = Re.eId, Re.result.distance;
-         const ne = null !== (Qe = null === Me || void 0 === Me || null === (je = Me.pickedMesh) || void 0 === je || null === (le = je.metadata) || void 0 === le ? void 0 : le.eId) && void 0 !== Qe ? Qe : null;
+         const Rt = (0, rt.e)(this.FT.Wm, this.entityRay),
+           At = null !== Rt && void 0 !== Rt && Rt.hit ? Rt.LO : null,
+           bt = this.FT.Wm.QJ.BO(this.entityRayOrigin, this.entityRayDirection, null !== At && void 0 !== At ? At : tt);
+         if (bt) return this.entityHitEId = bt.eId, bt.result.LO;
+         const Ut = null !== (pt = null === Rt || void 0 === Rt || null === (ht = Rt.pickedMesh) || void 0 === ht || null === (Lt = ht.metadata) || void 0 === Lt ? void 0 : Lt.eId) && void 0 !== pt ? pt : null;
```

#### 770. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6194-L6195` → after: `L6520-L6521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6520-L6521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6520-L6521) · [Before (L6194-L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6194-L6195)

```diff
-         const je = null !== (ee = null === (Qe = this.xi.qL.WMe(this._playerEId)) || void 0 === Qe ? void 0 : Qe.uE) && void 0 !== ee ? ee : null,
-           le = this.xi.CK.XE;
+         const ht = null !== (tt = null === (pt = this.FT.fC.NRt(this._playerEId)) || void 0 === pt ? void 0 : pt.dJ) && void 0 !== tt ? tt : null,
+           Lt = this.FT.Wm.QJ;
```

#### 771. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6199` → after: `L6525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6525) · [Before (L6199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6199)

```diff
-         null !== ee && this.xi.CK.XE.setPickable(ee, !0)
+         null !== tt && this.FT.Wm.QJ.setPickable(tt, !0)
```

#### 772. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6203` → after: `L6529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6529) · [Before (L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6203)

```diff
-           Re = le ? Me().gR(ee, le.pMe) : je,
+           bt = Lt ? Rt().ub(tt, Lt.CRt) : ht,
```

#### 773. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6209` → after: `L6535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6535) · [Before (L6209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6209)

```diff
-           oe = null !== Ye ? Me().ei(ne.pickedPoint.x, ne.pickedPoint.y, ne.pickedPoint.z) : null,
+           kt = null !== Gt ? Rt().AO(Ut.pickedPoint.x, Ut.pickedPoint.y, Ut.pickedPoint.z) : null,
```

#### 774. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6211` → after: `L6537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6537) · [Before (L6211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6211)

```diff
-         null !== oe && re.xi.NQe(oe, Ke);
+         null !== kt && et.FT.Bpt(kt, mt);
```

#### 775. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6214` → after: `L6540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6540) · [Before (L6214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6214)

```diff
-           const ee = Me().ei(ne.pickedPoint.x, ne.pickedPoint.y, ne.pickedPoint.z),
+           const tt = Rt().AO(Ut.pickedPoint.x, Ut.pickedPoint.y, Ut.pickedPoint.z),
```

#### 776. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6216` → after: `L6542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6542) · [Before (L6216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6216)

```diff
-           re.xi.NQe(ee, je);
+           et.FT.Bpt(tt, ht);
```

#### 777. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6220` → after: `L6546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6546) · [Before (L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6220)

```diff
-             distanceTravelled: ne.distance,
+             distanceTravelled: Ut.LO,
```

#### 778. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6223` → after: `L6549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6549) · [Before (L6223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6223)

```diff
-             o_: le,
+             j_: Lt,
```

#### 779. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6229` → after: `L6555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6555) · [Before (L6229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6229)

```diff
-           Me().copy(Qe, le.pMe);
+           Rt().copy(pt, Lt.CRt);
```

#### 780. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6235` → after: `L6561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6561) · [Before (L6235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6235)

```diff
-             distanceTravelled: Me().gR(ee, le.pMe),
+             distanceTravelled: Rt().ub(tt, Lt.CRt),
```

#### 781. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6238` → after: `L6564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6564) · [Before (L6238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6238)

```diff
-             o_: Re,
+             j_: bt,
```

#### 782. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6247` → after: `L6573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6573) · [Before (L6247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6247)

```diff
-           o_: null,
+           j_: null,
```

#### 783. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6254-L6259` → after: `L6580-L6585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6580-L6585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6580-L6585) · [Before (L6254-L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6254-L6259)

```diff
-         const ne = new oe.Qf(ee[0], ee[1], ee[2]),
-           Ye = new oe.Qf(Qe[0], Qe[1], Qe[2]),
-           re = new Ke.i(ne, Ye, je),
-           Ae = (0, ie.e)(this.xi.CK, re),
-           we = null !== (le = null === (Me = Ae.pickedMesh) || void 0 === Me || null === (ae = Me.metadata) || void 0 === ae ? void 0 : ae.eId) && void 0 !== le ? le : null,
-           fe = this.xi.CK.XE.UA(ne, Ye, null !== (Re = null !== Ae && void 0 !== Ae && Ae.hit ? Ae.distance : null) && void 0 !== Re ? Re : je);
+         const Ut = new Tt.ar(tt[0], tt[1], tt[2]),
+           Gt = new Tt.ar(pt[0], pt[1], pt[2]),
+           et = new Ot.d(Ut, Gt, ht),
+           kt = (0, rt.e)(this.FT.Wm, et),
+           mt = null !== (Lt = null === (Rt = kt.pickedMesh) || void 0 === Rt || null === (At = Rt.metadata) || void 0 === At ? void 0 : At.eId) && void 0 !== Lt ? Lt : null,
+           ft = this.FT.Wm.QJ.BO(Ut, Gt, null !== (bt = null !== kt && void 0 !== kt && kt.hit ? kt.LO : null) && void 0 !== bt ? bt : ht);
```

#### 784. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6266-L6267` → after: `L6592-L6593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6592-L6593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6592-L6593) · [Before (L6266-L6267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6266-L6267)

```diff
-         const le = this.xi.dK;
-         return this.xi.b_(ee, Qe, je, ((ee, Qe, je, Me) => le.Nee(Qe, je, Me)))
+         const Lt = this.FT.Zm;
+         return this.FT.Att(tt, pt, ht, ((tt, pt, ht, Rt) => Lt.dtt(pt, ht, Rt)))
```

#### 785. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6274-L6275` → after: `L6600-L6601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6600-L6601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6600-L6601) · [Before (L6274-L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6274-L6275)

```diff
-         const Me = new oe.Qf(ee[0], ee[1], ee[2]),
-           ae = new oe.Qf(Qe[0], Qe[1], Qe[2]);
+         const Rt = new Tt.ar(tt[0], tt[1], tt[2]),
+           At = new Tt.ar(pt[0], pt[1], pt[2]);
```

#### 786. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6279-L6280` → after: `L6605-L6606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6605-L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6605-L6606) · [Before (L6279-L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6279-L6280)

```diff
-           ne = (0, Ae.l)(this.xi.CK, "gunRaycastTrace_" + Ne++, {
-             positions: [...Me.XRe(), ...Re.XRe()],
+           Ut = (0, ft.j)(this.FT.Wm, "gunRaycastTrace_" + qt++, {
+             positions: [...Rt.bUt(), ...bt.bUt()],
```

#### 787. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6283-L6284` → after: `L6609-L6610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6609-L6610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6609-L6610) · [Before (L6283-L6284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6283-L6284)

```diff
-         ne.color = le, ne.ef = !0, ne.AN = !1, this.xi.CK.fN(ne, !1, this.xi.oA), setTimeout((() => {
-           ne.mq() || ne.dispose()
+         Ut.color = Lt, Ut.zr = !0, Ut.GK = !1, this.FT.Wm.kK(Ut, !1, this.FT.tO), setTimeout((() => {
+           Ut.mF() || Ut.dispose()
```

#### 788. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6288-L6289` → after: `L6614-L6621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6614-L6621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6614-L6621) · [Before (L6288-L6289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6288-L6289)

```diff
-     var me, pe, ce;
-     const ve = [2, 0, 1, "h", 3, "a", 9, "g", "e", 214, 139, 8, 255, "length", "b", "c", 207, 35, "undefined", void 0, 123, 191, 175, 63, 6, "fromCodePoint", 7, 12, "push", 241, "i", 87, 91, 5, 8191, 88, 13, 14, 4, 100, 27, 215];
+     var It, Qt, Yt, Bt, Dt, Mt, Ct, jt, lt;
+     const Xt = [2, 0, 1, 8, "c", "a", "i", "g", 5, 87, 150, 255, "length", 250, 112, "e", 127, 4, "undefined", void 0, "d", 3, 78, 63, 6, "fromCodePoint", 7, 12, "push", "b", 9, 177, 91, "f", 8191, 88, 13, 14, 192, 69, 121, 53, 26, 164, 33554432, 67108864, 213, 226, 60, 149, 59,  … [truncated]
+ 
+     function st(...tt) {
+       return tt[Xt[12]] = Xt[2], typeof Bt !== Xt[18] && Bt ? (new Bt).decode(new Dt(tt[Xt[1]])) : typeof Mt !== Xt[18] && Mt ? Mt.from(tt[Xt[1]]).toString("utf-8") : lt(tt[Xt[1]])
+     }
+ 
+     function dt() {}
```

#### 789. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6294-L6295` → after: `L6626-L6627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6626-L6627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6626-L6627) · [Before (L6294-L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6294-L6295)

```diff
-     Se({}, ['ZQ>(:nZc1{kfSF;W;62}c=>`Q8TL"w*rSD<mqk""Ta%kM&*gAC5S', 'edR(ukL}TA~I_wF|FD$&7nS#BufpxVd/W4iy/M@c&sVI@hper&ZJ"LY~|wp', "36_x4cg;nPkhMK7PDE[J.k/,_aVRO.@gZm6Jx,+~F", "$qo}mt.dz+D", "id[AukkavA5`HhUg^=c^~|mrpaUM3&)RXH", "HmP(^.0P4", "W/<=xBGfQaA^&kfQU.4", "*`rbZNOB5*IR1^ … [truncated]
-       Se(ee[ve[13]] = ve[1], ee[ve[5]] = [function() {
+     Wt(It = {}, Qt = ["hf)Jw{y6BwzJA|ACe!}98>dxxnG4R_dK6!>K1O@AY6u=9j", "qip]xGPpbdB}2m8fA@9t2P*z", ",`vt?><", 'z2EBph|1S{YB"Hd8iMNSpO@nB`', '[]:O0ZFn12*;N_fTm$9te{"(jn+#>B]"{I1S{F>};N,xy)[81ESv', '|O]FX&`rBL`n"_x;8NK#$CJx<L,S?rU5W.xHR=Jxp2lJCHEH6@hv', 'M$1;*Aanz`W]jkK,cG]FCq>tF[ … [truncated]
+       Wt(tt[Xt[12]] = Xt[1], tt[Xt[16]] = [function() {
```

#### 790. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6303` → after: `L6635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6635) · [Before (L6303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6303)

```diff
-       }], ee[ve[14]] = ve[19], ee[ve[15]] = []);
+       }], tt[-Xt[13]] = Xt[19], tt[Xt[14]] = []);
```

#### 791. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6305` → after: `L6637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6637) · [Before (L6305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6305)

```diff
-         Se(ee[ve[14]] = Object, ee[ve[15]][ve[28]]("".__proto__.constructor.name))
+         Wt(tt[-Xt[13]] = Object, tt[Xt[14]][Xt[28]]("".__proto__.constructor.name))
```

#### 792. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6307-L6310` → after: `L6639-L6642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6639-L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6639-L6642) · [Before (L6307-L6310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6307-L6310)

```diff
-       ee: for (ee[ve[16]] = ve[1]; ee[ve[16]] < ee[ve[5]][ve[13]]; ee[ve[16]]++) try {
-         for (ee[ve[14]] = ee[ve[5]][ee[ve[16]]](), ee[ve[17]] = ve[1]; ee[ve[17]] < ee[ve[15]][ve[13]]; ee[ve[17]]++)
-           if (typeof ee[ve[14]][ee[ve[15]][ee[ve[17]]]] === ve[18]) continue ee;
-         return ee[ve[14]]
+       tt: for (tt[Xt[15]] = Xt[1]; tt[Xt[15]] < tt[Xt[16]][Xt[12]]; tt[Xt[15]]++) try {
+         for (tt[-Xt[13]] = tt[Xt[16]][tt[Xt[15]]](), tt[Xt[17]] = Xt[1]; tt[Xt[17]] < tt[Xt[14]][Xt[12]]; tt[Xt[17]]++)
+           if (typeof tt[-Xt[13]][tt[Xt[14]][tt[Xt[17]]]] === Xt[18]) continue tt;
+         return tt[-Xt[13]]
```

#### 793. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6312-L6314` → after: `L6644-L6646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6644-L6646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6644-L6646) · [Before (L6312-L6314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6312-L6314)

```diff
-       return ee[ve[14]] || this
-     }() || {}, me.TextDecoder, me.Uint8Array, me.AK, pe = me.String || String, ce = me.Array || Array, function(...ee) {
-       return Se(ee[ve[13]] = ve[1], ee[ve[5]] = new ce(128), ee[ve[2]] = pe[ve[25]] || pe.fromCharCode, ee[-ve[20]] = []),
+       return tt[-Xt[13]] || this
+     }() || {}, Bt = Yt.TextDecoder, Dt = Yt.Uint8Array, Mt = Yt.Um, Ct = Yt.String || String, jt = Yt.Array || Array, lt = function(...tt) {
+       return Wt(tt[Xt[12]] = Xt[1], tt[Xt[29]] = new jt(Xt[68]), tt[Xt[4]] = Ct[Xt[25]] || Ct.fromCharCode, tt[Xt[0]] = []),
```

#### 794. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6316-L6317` → after: `L6648-L6649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6648-L6649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6648-L6649) · [Before (L6316-L6317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6316-L6317)

```diff
-           for (Se(Qe[ve[13]] = ve[2], Qe[ve[22]] = ve[19], Qe[ve[14]] = ve[19], Qe[ve[15]] = Qe[ve[1]][ve[13]], ee[-ve[20]][ve[13]] = ve[1]), Qe[-ve[21]] = ve[1]; Qe[-ve[21]] < Qe[ve[15]];) Se(Qe[ve[14]] = Qe[ve[1]][Qe[-ve[21]]++], Qe[ve[14]] <= 127 ? Qe[ve[22]] = Qe[ve[14]] : Qe … [truncated]
-           return ee[-ve[20]].join("")
+           for (Wt(pt[Xt[12]] = Xt[2], pt[Xt[2]] = Xt[19], pt[Xt[22]] = Xt[19], pt[Xt[21]] = pt[Xt[1]][Xt[12]], tt[Xt[0]][Xt[12]] = Xt[1]), pt[Xt[20]] = Xt[1]; pt[Xt[20]] < pt[Xt[21]];) Wt(pt[Xt[22]] = pt[Xt[1]][pt[Xt[20]]++], pt[Xt[22]] <= Xt[16] ? pt[Xt[2]] = pt[Xt[22]] : pt[Xt[ … [truncated]
+           return tt[Xt[0]].join("")
```

#### 795. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6319` → after: `L6651-L6898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6651-L6898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6651-L6898) · [Before (L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6319)

```diff
-     }())
+     }()), (() => {
+       if ([][Xt[12]] = Xt[1], function(...tt) {
+           return tt[Xt[12]] = Xt[2], typeof It[tt[Xt[1]]] === Xt[18] ? It[tt[Xt[1]]] = function(...tt) {
+             for (Wt(tt[Xt[12]] = Xt[2], tt[Xt[42]] = 'xlnrFPeiAMR9|/.o>Yq@wg8k=:W;s6T*K"d+h^L50?t%c&m}I37j`y<4](SJ2XpB1D![uOUzH$~{Z,CbQEVNG_)va#f', tt[-Xt[31]] = "" + (tt[Xt[1]] || ""), tt[Xt[41]] = tt[-Xt[31]].length, tt[Xt[43]] = [], tt[Xt[15]] = Xt[1], tt[Xt[33]] = Xt[1], tt[X … [truncated]
+               if (tt[Xt[6]] = tt[Xt[42]].indexOf(tt[-Xt[31]][tt[-Xt[40]]]), tt[Xt[6]] !== -Xt[2])
+                 if (tt[Xt[7]] < Xt[1]) tt[Xt[7]] = tt[Xt[6]];
+                 else {
+                   Wt(tt[Xt[7]] += tt[Xt[6]] * Xt[32], tt[Xt[15]] |= tt[Xt[7]] << tt[Xt[33]], tt[Xt[33]] += (tt[Xt[7]] & Xt[34]) > Xt[35] ? Xt[36] : Xt[37]);
+                   do {
+                     Wt(tt[Xt[43]].push(tt[Xt[15]] & Xt[11]), tt[Xt[15]] >>= Xt[3], tt[Xt[33]] -= Xt[3])
+                   } while (tt[Xt[33]] > Xt[26]);
+                   tt[Xt[7]] = -Xt[2]
+                 } return tt[Xt[7]] > -Xt[2] && tt[Xt[43]].push((tt[Xt[15]] | tt[Xt[7]] << tt[Xt[33]]) & Xt[11]), st(tt[Xt[43]])
+           }(Qt[tt[Xt[1]]]) : It[tt[Xt[1]]]
+         }(123) + "F" in dt && function(...tt) {
+           function pt(...tt) {
+ ... (232 more added lines; see GitHub link above)
```

#### 796. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6321` → after: `L6900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6900) · [Before (L6321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6321)

```diff
-   42043: (ee, Qe, je) => {
+   42374: (tt, pt, ht) => {
```

#### 797. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6323-L6328` → after: `L6902-L6907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6902-L6907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6902-L6907) · [Before (L6323-L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6323-L6328)

```diff
-       B: () => re,
-       b: () => Ae,
-       e: () => ie,
-       h: () => Ke,
-       j: () => Ne,
-       k: () => Ye,
+       A: () => it,
+       C: () => et,
+       d: () => Ot,
+       f: () => Tt,
+       i: () => mt,
+       l: () => Kt,
```

#### 798. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6333-L6334` → after: `L6910-L6913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6910-L6913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6910-L6913) · [Before (L6333-L6334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6333-L6334)

```diff
-       t: () => we,
-       x: () => Pe
+       r: () => It,
+       s: () => ot,
+       v: () => qt,
+       w: () => rt
```

#### 799. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6336-L6340` → after: `L6915-L6919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6915-L6919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6915-L6919) · [Before (L6336-L6340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6336-L6340)

```diff
-     var le = je(42047),
-       Me = je(8486),
-       ae = je(862),
-       Re = je(42055),
-       ne = je(3592);
+     var Lt = ht(42380),
+       Rt = ht(8831),
+       At = ht(864),
+       bt = ht(42389),
+       Ut = ht(3655);
```

#### 800. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6343` → after: `L6922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6922) · [Before (L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6343)

```diff
-       return le.e.includes(ee)
+       return Lt.d.includes(tt)
```

#### 801. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6355` → after: `L6934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6934) · [Before (L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6355)

```diff
-       return ee.physicsState.type === Me.r.GLIDER && ee.movementType === Me.n.GLIDING && oe(Qe)
+       return tt.physicsState.type === Rt.o.GLIDER && tt.movementType === Rt.l.GLIDING && kt(pt)
```

#### 802. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6359` → after: `L6938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6938) · [Before (L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6359)

```diff
-       const je = 1e3 * ee.bloxd.gliderFuelTicksLeft(Qe) / ae.h.clientTicksPerSecond;
+       const ht = 1e3 * tt.bloxd.gliderFuelTicksLeft(pt) / At.e.clientTicksPerSecond;
```

#### 803. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6365-L6367` → after: `L6944-L6946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6944-L6946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6944-L6946) · [Before (L6365-L6367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6365-L6367)

```diff
-       const je = ee.qL.kMe(ee.TE),
-         le = ee.qL.vMe(ee.TE);
-       return ee.pG.canAltAction && void 0 !== je && void 0 !== le && Ke(le, null === (Qe = je.selectedItem) || void 0 === Qe ? void 0 : Qe.name) ? (0, Re.b)(je.inventory) : 0
+       const ht = tt.fC.aRt(tt.LJ),
+         Lt = tt.fC.lRt(tt.LJ);
+       return tt.uB.canAltAction && void 0 !== ht && void 0 !== Lt && mt(Lt, null === (pt = ht.selectedItem) || void 0 === pt ? void 0 : pt.name) ? (0, bt.b)(ht.inventory) : 0
```

#### 804. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6373` → after: `L6952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6952) · [Before (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6373)

```diff
-     const fe = new Map(Object.entries(ne.f).map((ee => {
+     const ft = new Map(Object.entries(Ut.h).map((tt => {
```

#### 805. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6383` → after: `L6962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6962) · [Before (L6383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6383)

```diff
-       } = je, oe = (null !== ne && void 0 !== ne ? ne : []).map((ee => {
+       } = ht, kt = (null !== Ut && void 0 !== Ut ? Ut : []).map((tt => {
```

#### 806. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6391` → after: `L6970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6970) · [Before (L6391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6391)

```diff
-         food: new Set([...null !== Me && void 0 !== Me ? Me : [], ...null !== ae && void 0 !== ae ? ae : [], ...null !== Re && void 0 !== Re ? Re : [], ...oe]),
+         food: new Set([...null !== Rt && void 0 !== Rt ? Rt : [], ...null !== At && void 0 !== At ? At : [], ...null !== bt && void 0 !== bt ? bt : [], ...kt]),
```

#### 807. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6393` → after: `L6972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R6972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L6972) · [Before (L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6393)

```diff
-         saddle: Ye ? null !== re && void 0 !== re ? re : "Saddle" : null
+         saddle: Gt ? null !== et && void 0 !== et ? et : "Saddle" : null
```

#### 808. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6423` → after: `L7002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7002) · [Before (L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6423)

```diff
-   41656: (ee, Qe, je) => {
+   41988: (tt, pt, ht) => {
```

#### 809. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6427-L6429` → after: `L7007-L7012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7007-L7012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7007-L7012) · [Before (L6427-L6429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6427-L6429)

```diff
-       g: () => SQ,
-       j: () => BQ,
-       n: () => hQ,
+       h: () => Xp,
+       k: () => Dp,
+       l: () => sp,
+       m: () => eh,
+       p: () => Ep,
+       q: () => kh,
```

#### 810. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6431-L6437` → after: `L7014-L7016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7014-L7016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7014-L7016) · [Before (L6431-L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6431-L6437)

```diff
-       s: () => nj,
-       v: () => EQ,
-       y: () => Yj,
-       C: () => tQ,
-       E: () => ij,
-       H: () => xQ,
-       J: () => LQ
+       u: () => rh,
+       x: () => ap,
+       y: () => dp
```

#### 811. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6439-L6441` → after: `L7018-L7020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7018-L7020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7018-L7020) · [Before (L6439-L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6439-L6441)

```diff
-     var le = je(11649),
-       Me = je(11733),
-       ae = je(41679);
+     var Lt = ht(11932),
+       Rt = ht(12029),
+       At = ht(42006);
```

#### 812. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6443-L6445` → after: `L7022-L7024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7022-L7024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7022-L7024) · [Before (L6443-L6445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6443-L6445)

```diff
-       ne = le.l.Water.id,
-       Ye = le.l.Ice.id,
-       re = le.l[Re].id,
+       Ut = Lt.g.Water.id,
+       Gt = Lt.g.Ice.id,
+       et = Lt.g[bt].id,
```

#### 813. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6456-L6457` → after: `L7035-L7036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7035-L7036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7035-L7036) · [Before (L6456-L6457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6456-L6457)

```diff
-         return [Qe, ...(0, Me.k)(Qe, je), (0, Me.g)(Qe)]
-       })).map((ee => le.l[ee].id))),
+         return [pt, ...(0, Rt.k)(pt, ht), (0, Rt.h)(pt)]
+       })).map((tt => Lt.g[tt].id))),
```

#### 814. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6468` → after: `L7047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7047) · [Before (L6468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6468)

```diff
-       return null !== ee && (null === (Qe = le.l[ee]) || void 0 === Qe ? void 0 : Qe.meta.rootId) === ne
+       return null !== tt && (null === (pt = Lt.g[tt]) || void 0 === pt ? void 0 : pt.meta.rootId) === Ut
```

#### 815. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6481-L6495` → after: `L7060-L7074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7060-L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7060-L7074) · [Before (L6481-L6495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6481-L6495)

```diff
-     var fe = je(41852),
-       Ne = je(862),
-       Pe = je(41855),
-       me = je(41868),
-       pe = je(450),
-       ce = je(430),
-       ve = je(40840),
-       Se = je(6075),
-       he = je(6118),
-       Ge = je(5312),
-       Fe = je(41659),
-       ge = je(41732),
-       te = je(41668),
-       Be = je(41736),
-       ze = je(458),
+     var ft = ht(42195),
+       Kt = ht(864),
+       it = ht(42203),
+       qt = ht(42211),
+       ot = ht(432),
+       It = ht(417),
+       Qt = ht(41157),
+       Yt = ht(6360),
+       Bt = ht(6395),
+       Dt = ht(5543),
+       Mt = ht(41995),
+       Ct = ht(42052),
+       jt = ht(41998),
+       lt = ht(42060),
+       Xt = ht(441),
```

#### 816. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6497-L6514` → after: `L7076-L7093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7076-L7093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7076-L7093) · [Before (L6497-L6514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6497-L6514)

```diff
-       Te = je(2960),
-       Ue = je(41745),
-       qe = je(39981),
-       Je = je(39972),
-       We = je(41751),
-       Ce = je(3077),
-       ye = je(28),
-       Ie = je(41760),
-       He = je(41765),
-       se = je(41137),
-       be = je(41802),
-       de = je(5315),
-       ke = je(1426),
-       Oe = je(41806),
-       Xe = je(41818),
-       xe = je(41170),
- ... (2 more removed lines; see GitHub link above)
+       dt = ht(3006),
+       Wt = ht(42069),
+       ut = ht(40308),
+       Pt = ht(40304),
+       gt = ht(42077),
+       Ft = ht(3132),
+       nt = ht(26),
+       vt = ht(42079),
+       Zt = ht(42085),
+       yt = ht(41422),
+       Nt = ht(42126),
+       wt = ht(5546),
+       xt = ht(1429),
+       Ht = ht(42132),
+       Vt = ht(42145),
+       ct = ht(41455),
+ ... (2 more added lines; see GitHub link above)
```

#### 817. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6517-L6538` → after: `L7096-L7117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7096-L7117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7096-L7117) · [Before (L6517-L6538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6517-L6538)

```diff
-     var De = je(41084),
-       eQ = je(41080),
-       QQ = je(41811),
-       jQ = je(41029),
-       lQ = je(41462),
-       MQ = je(41346);
-     var aQ = je(41829),
-       RQ = je(41032),
-       nQ = je(41784),
-       YQ = je(41208),
-       rQ = je(41344),
-       oQ = je(41087),
-       KQ = je(41212),
-       iQ = je(41099),
-       AQ = je(41369),
-       wQ = je(2981),
- ... (6 more removed lines; see GitHub link above)
+     var tp = ht(41367),
+       pp = ht(41362),
+       hp = ht(42140),
+       Lp = ht(41318),
+       Rp = ht(41808),
+       Ap = ht(41665);
+     var bp = ht(42166),
+       Up = ht(41323),
+       Gp = ht(42113),
+       ep = ht(41501),
+       kp = ht(41659),
+       mp = ht(41376),
+       Tp = ht(41508),
+       Op = ht(41388),
+       rp = ht(41698),
+       fp = ht(3028),
+ ... (6 more added lines; see GitHub link above)
```

#### 818. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6540-L6544` → after: `L7119-L7123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7119-L7123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7119-L7123) · [Before (L6540-L6544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6540-L6544)

```diff
-         Helmet: je(41836),
-         Chestplate: je(41842),
-         Leggings: je(41844),
-         Boots: je(41846),
-         Gauntlets: je(41850)
+         Helmet: ht(42170),
+         Chestplate: ht(42176),
+         Leggings: ht(42178),
+         Boots: ht(42186),
+         Gauntlets: ht(42192)
```

#### 819. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6549-L6551` → after: `L7128-L7130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7128-L7130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7128-L7130) · [Before (L6549-L6551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6549-L6551)

```diff
-       ye.i.iK("localBlockMined");
-       const je = (0, wQ.e)(),
-         Me = je.Dp(ee[0], ee[1], ee[2]);
+       nt.m.bm("localBlockMined");
+       const ht = (0, fp.b)(),
+         Rt = ht.FQ(tt[0], tt[1], tt[2]);
```

#### 820. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6554-L6557` → after: `L7133-L7136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7133-L7136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7133-L7136) · [Before (L6554-L6557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6554-L6557)

```diff
-         oe = null === (Qe = le.l[Re].solid) || void 0 === Qe || Qe,
-         Ke = be.e.getUniqueColoursForParticleSystem(ee);
-       be.l.emit(50, {
-         ...(0, PQ.b)(ee, le.l[Me].BN, .05, .95),
+         kt = null === (pt = Lt.g[bt].solid) || void 0 === pt || pt,
+         mt = Nt.d.getUniqueColoursForParticleSystem(tt);
+       Nt.i.emit(50, {
+         ...(0, qp.b)(tt, Lt.g[Rt].jK, .05, .95),
```

#### 821. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6565-L6568` → after: `L7144-L7147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7144-L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7144-L7147) · [Before (L6565-L6568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6565-L6568)

```diff
-         TE: fe
-       } = (0, wQ.i)(), Ne = je.getClientPredictedOption(fe, "fillBrokenBlocksWithWater") ? function(ee, Qe, je, Me, Re, oe) {
-         const Ke = le.l[Re];
-         if (0 === Re || Ke.HA || Re in ae.d) return 0;
+         LJ: ft
+       } = (0, fp.d)(), Kt = ht.getClientPredictedOption(ft, "fillBrokenBlocksWithWater") ? function(tt, pt, ht, Rt, bt, kt) {
+         const mt = Lt.g[bt];
+         if (0 === bt || mt.sO || bt in At.d) return 0;
```

#### 822. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6570` → after: `L7149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7149) · [Before (L6570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6570)

```diff
-         return fe && ie(ee(Qe, je - 1, Me)) || Ae(ee, Qe, je, Me, ie) ? oe ? ne : re : oe && (fe && we(ee(Qe, je - 1, Me)) || Ae(ee, Qe, je, Me, we)) ? re : 0
+         return ft && Tt(tt(pt, ht - 1, Rt)) || Ot(tt, pt, ht, Rt, Tt) ? kt ? Ut : et : kt && (ft && rt(tt(pt, ht - 1, Rt)) || Ot(tt, pt, ht, Rt, rt)) ? et : 0
```

#### 823. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6572-L6580` → after: `L7151-L7159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7151-L7159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7151-L7159) · [Before (L6572-L6580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6572-L6580)

```diff
-         const je = (0, wQ.e)().client.inventoryPrediction.record(null);
-         return (0, Te.sendColyMessage)(Ce.Gg, {
-           rn: 0,
-           Yn: Le().copy([], ee),
-           Kn: hQ(),
-           wn: !1,
-           fn: !1,
-           Nn: Qe,
-           BR: je
+         const ht = (0, fp.b)().client.inventoryPrediction.record(null);
+         return (0, dt.sendColyMessage)(Ft.Wf, {
+           Ak: 0,
+           kk: st().copy([], tt),
+           mk: Dp(),
+           Tk: !1,
+           Ok: !1,
+           rk: pt,
+           rb: ht
```

#### 824. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6585` → after: `L7164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7164) · [Before (L6585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6585)

```diff
-         const Qe = je.getBlockBreakDrop(fe, Me, null !== (me = null === (pe = je.getInvenHeldItem(fe)) || void 0 === pe ? void 0 : pe.name) && void 0 !== me ? me : null);
+         const pt = ht.getBlockBreakDrop(ft, Rt, null !== (qt = null === (ot = ht.getInvenHeldItem(ft)) || void 0 === ot ? void 0 : ot.name) && void 0 !== qt ? qt : null);
```

#### 825. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6588` → after: `L7167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7167) · [Before (L6588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6588)

```diff
-       je.eP(ee[0], ee[1], ee[2], Ne), (0, mQ.e)(ee[0], ee[1], ee[2]), je.client.triggerGameCallback("onPlayerChangeBlock", (0, wQ.i)().TE, ee[0], ee[1], ee[2], (0, le.i)(Me), "Air")
+       ht.Li(tt[0], tt[1], tt[2], Kt), (0, op.g)(tt[0], tt[1], tt[2]), ht.client.triggerGameCallback("onPlayerChangeBlock", (0, fp.d)().LJ, tt[0], tt[1], tt[2], (0, Lt.d)(Rt), "Air")
```

#### 826. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6591` → after: `L7170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7170) · [Before (L6591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6591)

```diff
-     const GQ = ["length", 0, 1, 2, 3, "a", "e", "d", 8, 16, 9, "LPuygo", 512, 256, 66, "012345", void 0, 15, "c", 91, 120, 221, 4, 229, 198, 5, 6, 243, 1023, 63, 128, 12, 162, 255, 214, 219, 158, 32, 24, 7, 18, 10, 19, 64, 65535, 232, 157, 60, "=", ";", "b"];
+     const Mp = [60, "length", 0, 1, "=", 2, ";", 91, 248, 5, 3, "a", 124];
```

#### 827. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6600-L6795` → after: `L7179-L7191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7179-L7191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7179-L7191) · [Before (L6600-L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6600-L6795)

```diff
-       const je = (0, qe.f)((0, fe.d)(ee, Qe));
-       Je.e.play(je, 1)
-     }
-     "OkXFeY" + GQ[6] in FQ && function(...ee) {
-       ee[GQ[0]] = GQ[1];
-       const Qe = require("big-integer");
-       gQ(ee[GQ[5]] = class {
-         static randomPrime(...ee) {
-           ee[GQ[0]] = GQ[2];
-           const je = Qe.one.shiftLeft(ee[GQ[1]] - GQ[2]),
-             le = Qe.one.shiftLeft(ee[GQ[1]]).prev();
-           for (;;) {
-             let ee = Qe.randBetween(je, le);
-             if (ee.isProbablePrime(GQ[13])) return ee
-           }
-         }
- ... (180 more removed lines; see GitHub link above)
+       const ht = (0, ut.e)((0, ft.c)(tt, pt));
+       Pt.c.play(ht, 1)
+     }((...tt) => {
+       tt[Mp[1]] = Mp[2], "vZyJMb" in Cp && function(...tt) {
+         tt[Mp[1]] = Mp[2]
+       }(), jp(tt[-Mp[12]] = Mp[2], Dp = (...pt) => (pt[Mp[1]] = Mp[2], "pUQUgI" in Cp && function(...tt) {
+         jp(tt[Mp[1]] = Mp[2], tt[Mp[11]] = function(...pt) {
+           return jp(pt[Mp[1]] = Mp[5], pt[Mp[5]] = [], pt[Mp[10]] = pt[Mp[2]].length, pt[Mp[2]].sort(((tt, pt) => tt - pt)), tt[Mp[3]](pt[Mp[5]], [], Mp[2], pt[Mp[10]], pt[Mp[2]], pt[Mp[3]])), pt[Mp[5]]
+         }, tt[Mp[3]] = function(pt, ht, Lt, Rt, At, bt) {
+           var Ut, Gt = null;
+           if (!(bt < Mp[2])) {
+             if (bt === Mp[2]) return pt.push(ht);
+             for (Ut = Lt; Ut < Rt && !(At[Ut] > bt); Ut++) Ut > Lt && At[Ut] === At[Ut - Mp[3]] || jp(Gt = Array.from(ht), Gt.push(At[Ut]), tt[Mp[3]](pt, Gt, Ut + Mp[3], Rt, At, bt - At[Ut]))
```

#### 828. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6797-L6800` → after: `L7193-L7194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7193-L7194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7193-L7194) · [Before (L6797-L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6797-L6800)

```diff
-           return "zbu4nF" in FQ && je(), ee[GQ[5]] = GQ[1], "es"
-         }
-         return We.g
-       })
+         }, console.log(tt[Mp[11]]))
+       }(), tt[-Mp[12]]++, tt[-Mp[12]] === Mp[9] ? (tt[-Mp[12]] = Mp[2], "es") : gt.h))
```

#### 829. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6807` → after: `L7201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7201) · [Before (L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6807)

```diff
-         ij: ne = !1,
+         Tt: Ut = !1,
```

#### 830. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6815-L6816` → after: `L7209-L7210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7209-L7210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7209-L7210) · [Before (L6815-L6816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6815-L6816)

```diff
-       } = Ne.h;
-       if (Qe ??= String(ee.qL.yee([])), ee.qL.add([je[0], je[1], je[2]], Ae, Ae, null, null, void 0 !== re, !1, Qe), ee.qL.KV(Qe, "autoRemoveMesh"), ee.qL.KV(Qe, "itemState", {
+       } = Kt.e;
+       if (pt ??= String(tt.fC.ztt([])), tt.fC.add([ht[0], ht[1], ht[2]], Ot, Ot, null, null, void 0 !== et, !1, pt), tt.fC.Y5(pt, "autoRemoveMesh"), tt.fC.Y5(pt, "itemState", {
```

#### 831. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6820-L6822` → after: `L7214-L7216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7214-L7216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7214-L7216) · [Before (L6820-L6822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6820-L6822)

```diff
-           attributes: (0, Pe.j)(ie, Re),
-           ij: ne,
-           creationTime: null !== oe && void 0 !== oe ? oe : Date.now(),
+           attributes: (0, it.g)(Tt, bt),
+           Tt: Ut,
+           creationTime: null !== kt && void 0 !== kt ? kt : Date.now(),
```

#### 832. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6825` → after: `L7219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7219) · [Before (L6825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6825)

```diff
-         const je = ee.qL.k_(Qe);
+         const ht = tt.fC.btt(pt);
```

#### 833. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6827` → after: `L7221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7221) · [Before (L6827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6827)

```diff
-       } else ee.qL.KV(Qe, "smoothToServerPos", {
+       } else tt.fC.Y5(pt, "smoothToServerPos", {
```

#### 834. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6835-L6836` → after: `L7229-L7230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7229-L7230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7229-L7230) · [Before (L6835-L6836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6835-L6836)

```diff
-       const Me = null === (je = ee.qL.getState(Qe, "autoRotate")) || void 0 === je ? void 0 : je.heading,
-         ae = null === (le = ee.qL.WMe(Qe)) || void 0 === le ? void 0 : le.offset;
+       const Rt = null === (ht = tt.fC.getState(pt, "autoRotate")) || void 0 === ht ? void 0 : ht.heading,
+         At = null === (Lt = tt.fC.NRt(pt)) || void 0 === Lt ? void 0 : Lt.offset;
```

#### 835. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6849` → after: `L7243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7243) · [Before (L6849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6849)

```diff
-       } = ee.qL.getState(Qe, "itemState"), re = (0, Ie.e)() * Ye, oe = Re.droppedMeshTypeScale * re;
+       } = tt.fC.getState(pt, "itemState"), et = (0, vt.b)() * Gt, kt = bt.droppedMeshTypeScale * et;
```

#### 836. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6851` → after: `L7245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7245) · [Before (L6851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6851)

```diff
-       ee.qL.KV(Qe, "hidingMeshManager", {
+       tt.fC.Y5(pt, "hidingMeshManager", {
```

#### 837. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6857` → after: `L7251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7251) · [Before (L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6857)

```diff
-             const ne = ee.CK.XE;
+             const Ut = tt.Wm.QJ;
```

#### 838. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6859` → after: `L7253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7253) · [Before (L6859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6859)

```diff
-             ne.setEntityId(le, Qe), ne.setScale(le, oe, oe, oe), ne.sG(le, !0);
+             Ut.setEntityId(Lt, pt), Ut.setScale(Lt, kt, kt, kt), Ut.RD(Lt, !0);
```

#### 839. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6861` → after: `L7255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7255) · [Before (L6861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6861)

```diff
-               qL: Ye
+               fC: Gt
```

#### 840. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6863-L6867` → after: `L7257-L7261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7257-L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7257-L7261) · [Before (L6863-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6863-L6867)

```diff
-             Ye.KV(Qe, Ye.names.mesh, {
-               uE: le,
-               QRe: ne.wRe(le, 0),
-               offset: Le().ei(0, null !== (ae = null === je || void 0 === je ? void 0 : je.yOffset) && void 0 !== ae ? ae : Re.droppedMeshOffset * re + .05 * Math.random(), 0)
-             }), Ye.KV(Qe, "autoRotate"), je && (Ye.getState(Qe, "autoRotate").heading = je.heading)
+             Gt.Y5(pt, Gt.names.mesh, {
+               dJ: Lt,
+               Ubt: Ut.Bbt(Lt, 0),
+               offset: st().AO(0, null !== (At = null === ht || void 0 === ht ? void 0 : ht.yOffset) && void 0 !== At ? At : bt.droppedMeshOffset * et + .05 * Math.random(), 0)
+             }), Gt.Y5(pt, "autoRotate"), ht && (Gt.getState(pt, "autoRotate").heading = ht.heading)
```

#### 841. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6873` → after: `L7267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7267) · [Before (L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6873)

```diff
-             qL: je
+             fC: ht
```

#### 842. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6875` → after: `L7269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7269) · [Before (L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6875)

```diff
-           je.cV(Qe, je.names.mesh), je.cV(Qe, "autoRotate")
+           ht.B5(pt, ht.names.mesh), ht.B5(pt, "autoRotate")
```

#### 843. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6878-L6879` → after: `L7272-L7273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7272-L7273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7272-L7273) · [Before (L6878-L6879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6878-L6879)

```diff
-         shadowSize: Ne.h.droppedBlockSize,
-         canSee: !1 !== (null === (Me = ee.DN[ee.TE]) || void 0 === Me || null === (ae = Me[Qe]) || void 0 === ae ? void 0 : ae.canSee),
+         shadowSize: Kt.e.droppedBlockSize,
+         canSee: !1 !== (null === (Rt = tt.ti[tt.LJ]) || void 0 === Rt || null === (At = Rt[pt]) || void 0 === At ? void 0 : At.canSee),
```

#### 844. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6885` → after: `L7279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7279) · [Before (L6885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6885)

```diff
-       (0, wQ.i)().Uw && (ee.VV("aShaderPackItem", 4), ee.eZ.aShaderPackItem = NQ.Vector4.FromArray(Qe))
+       (0, fp.d)().Dr && (tt.I9("aShaderPackItem", 4), tt.R6.aShaderPackItem = ip.Vector4.FromArray(pt))
```

#### 845. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6908-L6911` → after: `L7302-L7305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7302-L7305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7302-L7305) · [Before (L6908-L6911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6908-L6911)

```diff
-       const Me = (0, wQ.i)();
-       je && (Qe.sideOrientation = RQ.e.ClockWiseSideOrientation);
-       const ae = Me.CK.XE,
-         Re = Me.Uw ? {
+       const Rt = (0, fp.d)();
+       ht && (pt.sideOrientation = Up.b.ClockWiseSideOrientation);
+       const At = Rt.Wm.QJ,
+         bt = Rt.Dr ? {
```

#### 846. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6922` → after: `L7316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7316) · [Before (L6922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6922)

```diff
-       }), ae.setPickableForType(ee, !1), Me.CK.YV(Qe), ee
+       }), At.setPickableForType(tt, !1), Rt.Wm.HJ(pt), tt
```

#### 847. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6932` → after: `L7326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7326) · [Before (L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6932)

```diff
-       const ae = (0, pQ.i)(Qe, je),
+       const At = (0, Ip.l)(pt, ht),
```

#### 848. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6936` → after: `L7330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7330) · [Before (L6936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6936)

```diff
-       return Me && (Re.color = (0, jQ.o)(ae.positions.length / 3, jQ.c)), (0, nQ.q)((0, wQ.i)().CK, ee, {
+       return Rt && (bt.color = (0, Lp.o)(At.positions.length / 3, Lp.c)), (0, Gp.m)((0, fp.d)().Wm, tt, {
```

#### 849. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6944` → after: `L7338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7338) · [Before (L6944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6944)

```diff
-       }, (() => new NQ.Vector4(0, 1 - ge.e, 1, ge.e)));
+       }, (() => new ip.Vector4(0, 1 - Ct.b, 1, Ct.b)));
```

#### 850. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6947` → after: `L7341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7341) · [Before (L6947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6947)

```diff
-       return !ee || "object" !== typeof ee || Array.isArray(ee) ? null : "animTextures" in ee ? ee : null
+       return !tt || "object" !== typeof tt || Array.isArray(tt) ? null : "animTextures" in tt ? tt : null
```

#### 851. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6952-L6955` → after: `L7346-L7349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7346-L7349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7346-L7349) · [Before (L6952-L6955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6952-L6955)

```diff
-       const le = `cuboidBlock|${je.name}|${Qe.key}|${(0,lQ.e)(ee)}`;
-       if ((0, wQ.i)().CK.XE.hasType(le)) return le;
-       const Me = IQ(le, Qe, sQ, (0, pQ.r)(Qe, HQ));
-       return Me.material = je, (0, Oe.h)(Me), Me.sG(!1), Me.AN = !1, dQ.set(le, Me), CQ(le, Me, ee, yQ)
+       const Lt = `cuboidBlock|${ht.name}|${pt.key}|${(0,Rp.l)(tt)}`;
+       if ((0, fp.d)().Wm.QJ.hasType(Lt)) return Lt;
+       const Rt = yp(Lt, pt, wp, (0, Ip.q)(pt, Np));
+       return Rt.material = ht, (0, Ht.h)(Rt), Rt.RD(!1), Rt.GK = !1, Hp.set(Lt, Rt), vp(Lt, Rt, tt, Zp)
```

#### 852. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6960-L6961` → after: `L7354-L7355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7354-L7355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7354-L7355) · [Before (L6960-L6961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6960-L6961)

```diff
-       if (ee.CK.hf || !(0, ge.k)()) return !0;
-       const Qe = Fe.e.getBlockAtlasMaterial(ee.CK.yE(), !1, !1),
+       if (tt.Wm.ff || !(0, Ct.g)()) return !0;
+       const pt = Mt.e.getBlockAtlasMaterial(tt.Wm.bJ(), !1, !1),
```

#### 853. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6965` → after: `L7359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7359) · [Before (L6965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6965)

```diff
-         if (!Qe || ee.mq()) return !1;
+         if (!pt || tt.mF()) return !1;
```

#### 854. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L6980-L6981` → after: `L7374-L7375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7374-L7375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7374-L7375) · [Before (L6980-L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L6980-L6981)

```diff
-         ee.once("IK", (() => {
-           const le = ee.CK.yE().onAfterRenderObservable;
+         tt.once("Pm", (() => {
+           const Lt = tt.Wm.bJ().onAfterRenderObservable;
```

#### 855. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7001` → after: `L7395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7395) · [Before (L7001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L7001)

```diff
-       return Array.isArray(ee) ? NQ.Qf.FromArray(ee) : new NQ.Qf(ee, ee, ee)
+       return Array.isArray(tt) ? ip.ar.FromArray(tt) : new ip.ar(tt, tt, tt)
```

#### 856. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7006-L7007` → after: `L7400-L7401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7400-L7401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7400-L7401) · [Before (L7006-L7007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L7006-L7007)

```diff
-         this.bakeInScaling = void 0, this.name = void 0, this.KN = void 0, this.weight = void 0, this.heldItemScale = void 0, this.heldItemGlb = void 0, this.stackable = void 0, this.textureInfo = void 0, this.itemTexture = void 0, this.solid = void 0, this.droppedMeshOffset = vo … [truncated]
-         const ne = (0, wQ.e)().SK.metadatas[ee];
+         this.bakeInScaling = void 0, this.name = void 0, this.bK = void 0, this.weight = void 0, this.heldItemScale = void 0, this.heldItemGlb = void 0, this.stackable = void 0, this.textureInfo = void 0, this.itemTexture = void 0, this.solid = void 0, this.droppedMeshOffset = vo … [truncated]
+         const Ut = (0, fp.b)().qm.metadatas[tt];
```

#### 857. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7009` → after: `L7403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7403) · [Before (L7009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L7009)

```diff
-         this.bakeInScaling = 1, this.name = ee, this.KN = Qe, this.weight = null !== (je = ne.weight) && void 0 !== je ? je : 1, this.heldItemScale = null !== (le = ne.heldItemScale) && void 0 !== le ? le : 1, this.stackable = null === (Me = ne.stackable) || void 0 === Me || Me,  … [truncated]
+         this.bakeInScaling = 1, this.name = tt, this.bK = pt, this.weight = null !== (ht = Ut.weight) && void 0 !== ht ? ht : 1, this.heldItemScale = null !== (Lt = Ut.heldItemScale) && void 0 !== Lt ? Lt : 1, this.stackable = null === (Rt = Ut.stackable) || void 0 === Rt || Rt,  … [truncated]
```

#### 858. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7011-L7012` → after: `L7405-L7406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7405-L7406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7405-L7406) · [Before (L7011-L7012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L7011-L7012)

```diff
-           type: de.h.ITEM
-         }, this.modelSource = Ge.d.getModel(this.modelDefault.name, de.h.ITEM), this.displayName = ee
+           type: wt.d.ITEM
+         }, this.modelSource = Dt.b.getModel(this.modelDefault.name, wt.d.ITEM), this.displayName = tt
```

#### 859. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7035` → after: `L7429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7429) · [Before (L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L7035)

```diff
-         return (0, lQ.e)(ee.flippedWinding)
+         return (0, Rp.l)(tt.flippedWinding)
```

#### 860. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7039-L7041` → after: `L7433-L7435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7433-L7435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7433-L7435) · [Before (L7039-L7041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L7039-L7041)

```diff
-           const ae = `item|${ee}|${Qe}|${je.uniqueId}`;
-           je.material || console.error(`${ee} thin base has no material`);
-           const Re = je.clone(`${ee}ThinBase|${Qe}`, null);
+           const At = `item|${tt}|${pt}|${ht.uniqueId}`;
+           ht.material || console.error(`${tt} thin base has no material`);
+           const bt = ht.clone(`${tt}ThinBase|${pt}`, null);
```

#### 861. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7048` → after: `L7442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7442) · [Before (L7048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L7048)

```diff
-         const le = (0, wQ.i)().CK.XE,
+         const Lt = (0, fp.d)().Wm.QJ,
```

#### 862. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7050-L7051` → after: `L7444-L7445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7444-L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7444-L7445) · [Before (L7050-L7051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L7050-L7051)

```diff
-         if (le.set(Me, "aLightLevels", rQ.b), le.set(Me, "aOpacity", 1), (0, wQ.i)().Uw) {
-           const je = ee.held ? aQ.c.held : ee.dropped ? aQ.c.dropped : 0;
+         if (Lt.set(Rt, "aLightLevels", kp.e), Lt.set(Rt, "aOpacity", 1), (0, fp.d)().Dr) {
+           const ht = tt.held ? bp.e.held : tt.dropped ? bp.e.dropped : 0;
```

#### 863. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7060` → after: `L7454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7454) · [Before (L7060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L7060)

```diff
-         return [(0, aQ.k)(this.qE() | ee, (0, Be.e)(Qe)), ...this.shaderPackLocalFrame()]
+         return [(0, bp.l)(this.RJ() | tt, (0, lt.e)(pt)), ...this.shaderPackLocalFrame()]
```

#### 864. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7063` → after: `L7457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7457) · [Before (L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L7063)

```diff
-         const ee = le.l[this.name];
+         const tt = Lt.g[this.name];
```

#### 865. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7070-L7071` → after: `L7464-L7465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7464-L7465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7464-L7465) · [Before (L7070-L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L7070-L7071)

```diff
-         } = (0, He.k)((0, He.r)(ee));
-         return [Qe / this.bakeInScaling, je, (0, aQ.i)(Me, ae)]
+         } = (0, Zt.j)((0, Zt.n)(tt));
+         return [pt / this.bakeInScaling, ht, (0, bp.j)(Rt, At)]
```

#### 866. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7074` → after: `L7468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7468) · [Before (L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L7074)

```diff
-         (0, wQ.i)().Uw && (ee.eZ.aShaderPackItem = NQ.Vector4.FromArray(this.shaderPackItem(Qe, je)))
+         (0, fp.d)().Dr && (tt.R6.aShaderPackItem = ip.Vector4.FromArray(this.shaderPackItem(pt, ht)))
```

#### 867. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7083` → after: `L7477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7477) · [Before (L7083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L7083)

```diff
-         const Qe = le.l[this.name],
+         const pt = Lt.g[this.name],
```

#### 868. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7085` → after: `L7479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7479) · [Before (L7085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L7085)

```diff
-         return je && Qe.blockModelItem ? je * this.bakeInScaling / (0, He.i)(Qe) : 0
+         return ht && pt.blockModelItem ? ht * this.bakeInScaling / (0, Zt.g)(pt) : 0
```

#### 869. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7092-L7094` → after: `L7486-L7488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7486-L7488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7486-L7488) · [Before (L7092-L7094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L7092-L7094)

```diff
-         const ae = (0, wQ.i)().CK.XE,
-           Re = null !== (le = Ue.o[Qe]) && void 0 !== le ? le : Ue.o.None;
-         ae.set(ee, "aEnchantmentColour", Re.r, Re.g, Re.b), ae.set(ee, "aEnchantmentSpeed", null !== (Me = pe.tb[Qe]) && void 0 !== Me ? Me : pe.tb.None)
+         const At = (0, fp.d)().Wm.QJ,
+           bt = null !== (Lt = Wt.q[pt]) && void 0 !== Lt ? Lt : Wt.q.None;
+         At.set(tt, "aEnchantmentColour", bt.r, bt.g, bt.b), At.set(tt, "aEnchantmentSpeed", null !== (Rt = ot.qb[pt]) && void 0 !== Rt ? Rt : ot.qb.None)
```

#### 870. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7102` → after: `L7496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7496) · [Before (L7102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L7102)

```diff
-           je.eZ.aEnchantmentColour = null !== (le = Ue.o[ee]) && void 0 !== le ? le : Ue.o.None, je.eZ.aEnchantmentSpeed = null !== (Me = pe.tb[ee]) && void 0 !== Me ? Me : pe.tb.None, this._markForShaderPack(je, cQ, ee)
+           ht.R6.aEnchantmentColour = null !== (Lt = Wt.q[tt]) && void 0 !== Lt ? Lt : Wt.q.None, ht.R6.aEnchantmentSpeed = null !== (Rt = ot.qb[tt]) && void 0 !== Rt ? Rt : ot.qb.None, this._markForShaderPack(ht, Qp, tt)
```

#### 871. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7112-L7113` → after: `L7506-L7507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7506-L7507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7506-L7507) · [Before (L7112-L7113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L7112-L7113)

```diff
-           const je = (0, nQ.s)((0, wQ.i)().CK, `${this.name}AbstractMeshParent${this._meshCounter++}`);
-           return je.JK = VQ(ee), this._attachNewMeshInstanceToParent(je, Qe), je
+           const ht = (0, Gp.q)((0, fp.d)().Wm, `${this.name}AbstractMeshParent${this._meshCounter++}`);
+           return ht.sm = Sp(tt), this._attachNewMeshInstanceToParent(ht, pt), ht
```

#### 872. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7116-L7117` → after: `L7510-L7511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7510-L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7510-L7511) · [Before (L7116-L7117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L7116-L7117)

```diff
-           const je = (0, nQ.s)((0, wQ.i)().CK, `earlyLoaded${this.name}AbstractMeshParent${this._meshParents.length}`);
-           return je.JK = VQ(ee), this._sourceMeshLoadFailed || this._meshParents.push({
+           const ht = (0, Gp.q)((0, fp.d)().Wm, `earlyLoaded${this.name}AbstractMeshParent${this._meshParents.length}`);
+           return ht.sm = Sp(tt), this._sourceMeshLoadFailed || this._meshParents.push({
```

#### 873. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L7124` → after: `L7518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R7518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L7518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/100.js#L7518) · [Before (L7124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/100.js#L7124)

```diff
-         ee.VV("aEnchantmentColour", 3), ee.VV("aEnchantmentSpeed", 1), ee.eZ.aEnchantmentColour = (0, Ue.k)(0, 0, 0), ee.eZ.aEnchantmentSpeed = 0, (0, Oe.h)(ee), (0, Xe.e)(ee), TQ(ee, this.shaderPackItem(0, void 0))
+         tt.I9("aEnchantmentColour", 3), tt.I9("aEnchantmentSpeed", 1), tt.R6.aEnchantmentColour = (0, Wt.i)(0, 0, 0), tt.R6.aEnchantmentSpeed = 0, (0, Ht.h)(tt), (0, Vt.b)(tt), Wp(tt, this.shaderPackItem(0, void 0))
```
