# Changed — Bundle Modifications Report (Part 062 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `62 / 117` (**398** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 061](part-061.md) · [Part 063 →](part-063.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (1360 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8)

#### 51. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1634` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1634) · [Before (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1634)

```diff
-           return ff.endsWith(" Log") && !ff.startsWith("Barkless ") ? "lookLog" : ff.endsWith(" Sapling") ? "lookSapling" : ff.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (tf = Tb[ff]) && void 0 !== tf ? tf : null
+           return xx.endsWith(" Log") && !xx.startsWith("Barkless ") ? "lookLog" : xx.endsWith(" Sapling") ? "lookSapling" : xx.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (Ex = GK[xx]) && void 0 !== Ex ? Ex : null
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1637` → after: `L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1637) · [Before (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1637)

```diff
-       const sf = null !== (If = Kb[tf]) && void 0 !== If ? If : (0, Zf.Xb)(tf, null !== (bf = ff.displayName(Lf)) && void 0 !== bf ? bf : ff.displayName(tf));
+       const Tx = null !== (Hx = RK[Ex]) && void 0 !== Hx ? Hx : (0, Jx.Yb)(Ex, null !== (Kx = xx.displayName(vx)) && void 0 !== Kx ? Kx : xx.displayName(Ex));
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1640` → after: `L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1640) · [Before (L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1640)

```diff
-         detail: `${Jb}${df}`,
+         detail: `${SK}${cx}`,
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1643) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1643)

```diff
-       const Df = null !== (ef = Ob[tf]) && void 0 !== ef ? ef : Ef() ? kb[tf] : void 0;
+       const px = null !== (rx = uK[Ex]) && void 0 !== rx ? rx : ox() ? aK[Ex] : void 0;
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1646` → after: `L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1646) · [Before (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1646)

```diff
-         detail: `${Jb}${Df}`,
+         detail: `${SK}${px}`,
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1652-L1653` → after: `L1652-L1653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1652-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1652-L1653) · [Before (L1652-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1652-L1653)

```diff
-         detail: `${Jb}lookDeposit`,
-         detailItem: (0, Zf.Xb)(zf, ff.displayName(zf))
+         detail: `${SK}lookDeposit`,
+         detailItem: (0, Jx.Yb)(hx, xx.displayName(hx))
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1657` → after: `L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1657) · [Before (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1657)

```diff
-         const tf = Ub(ff, null !== uf && void 0 !== uf ? uf : 0);
+         const Ex = YK(xx, null !== Px && void 0 !== Px ? Px : 0);
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1660` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1660) · [Before (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1660)

```diff
-           detail: `${Jb}lookAnyPickaxe`,
+           detail: `${SK}lookAnyPickaxe`,
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1665-L1666` → after: `L1665-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1665-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1665-L1666) · [Before (L1665-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1665-L1666)

```diff
-           detail: `${Jb}lookPickaxe`,
-           detailItem: (0, Zf.Xb)(tf, ff.displayName(tf))
+           detail: `${SK}lookPickaxe`,
+           detailItem: (0, Jx.Yb)(Ex, xx.displayName(Ex))
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1671` → after: `L1671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1671) · [Before (L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1671)

```diff
-         detail: (0, Zf.Sd)(ff.description(tf)),
+         detail: (0, Jx.ce)(xx.description(Ex)),
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1686` → after: `L1686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1686) · [Before (L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1686)

```diff
-     const Vb = [...LI.I, "Belt Lift", "Belt Drop"];
+     const DK = [...HH.L, "Belt Lift", "Belt Drop"];
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1709` → after: `L1709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1709) · [Before (L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1709)

```diff
-       return 1 === tf && "" === If ? ff : `${ff}|meta|rot${tf}${If}`
+       return 1 === Ex && "" === Hx ? xx : `${xx}|meta|rot${Ex}${Hx}`
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1713` → after: `L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1713) · [Before (L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1713)

```diff
-       return Pb(ff) === LI.z ? (0, LI.P)(ff) ? "gateRight" : "gateLeft" : (0, LI.T)(ff)
+       return qK(xx) === HH.A ? (0, HH.R)(xx) ? "gateRight" : "gateLeft" : (0, HH.X)(xx)
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1719-L1723` → after: `L1719-L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1719-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1719-L1723) · [Before (L1719-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1719-L1723)

```diff
-       if (LI.I.includes(tf)) return (0, LI.J)(tf, mb(If), null);
-       if (tf === LI.j) return (0, LI.Z)(mb(If), (0, LI.S)(ff));
-       if (tf === LI.A) {
-         const bf = Rb[(0, LI.T)(ff)];
-         return null === bf ? hb(tf, mb(If)) : hb(tf, If, LI.D[bf])
+       if (HH.L.includes(Ex)) return (0, HH.O)(Ex, VK(Hx), null);
+       if (Ex === HH.h) return (0, HH.$)(VK(Hx), (0, HH.U)(xx));
+       if (Ex === HH.D) {
+         const Kx = XK[(0, HH.X)(xx)];
+         return null === Kx ? IK(Ex, VK(Hx)) : IK(Ex, Hx, HH.F[Kx])
```

#### 65. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1725` → after: `L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1725) · [Before (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1725)

```diff
-       return tf === LI.z ? (0, LI.P)(ff) ? hb(tf, mb(If)) : hb(tf, If, LI.o) : aI.e.includes(tf) && !jb.includes(tf) || II(tf) ? hb(tf, mb(If)) : null
+       return Ex === HH.A ? (0, HH.R)(xx) ? IK(Ex, VK(Hx)) : IK(Ex, Hx, HH.n) : vH.b.includes(Ex) && !FK.includes(Ex) || sE(Ex) ? IK(Ex, VK(Hx)) : null
```

#### 66. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1729` → after: `L1729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1729) · [Before (L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1729)

```diff
-       return aI.e.includes(ff) || II(ff) || null !== ob(ff)
+       return vH.b.includes(xx) || sE(xx) || null !== PK(xx)
```

#### 67. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1737-L1739` → after: `L1737-L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1737-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1737-L1739) · [Before (L1737-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1737-L1739)

```diff
-         leftFront: `${xb}lookSplitDetail_leftFront`,
-         frontRight: `${xb}lookSplitDetail_frontRight`,
-         gateRight: `${xb}lookGateDetail_gateRight`
+         leftFront: `${MK}lookSplitDetail_leftFront`,
+         frontRight: `${MK}lookSplitDetail_frontRight`,
+         gateRight: `${MK}lookGateDetail_gateRight`
```

#### 68. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1746-L1747` → after: `L1746-L1747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1746-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1746-L1747) · [Before (L1746-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1746-L1747)

```diff
-         Lf = null === ef ? null : `${xb}${ef.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${ef}`,
-         nf = null === ef ? null : null !== (If = ib[ef]) && void 0 !== If ? If : null;
+         vx = null === rx ? null : `${MK}${rx.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${rx}`,
+         Bx = null === rx ? null : null !== (Hx = JK[rx]) && void 0 !== Hx ? Hx : null;
```

#### 69. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1755` → after: `L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1755) · [Before (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1755)

```diff
-           next: `${xb}lookNovaWrenchRun`,
+           next: `${MK}lookNovaWrenchRun`,
```

#### 70. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1760` → after: `L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1760) · [Before (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1760)

```diff
-           next: Gb(If) && !Zb(If) ? `${xb}lookWrenchPickUp` : null,
+           next: UK(Hx) && !kK(Hx) ? `${MK}lookWrenchPickUp` : null,
```

#### 71. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1775` → after: `L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1775) · [Before (L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1775)

```diff
-         next: `${xb}lookWrenchTurn`,
+         next: `${MK}lookWrenchTurn`,
```

#### 72. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1780-L1781` → after: `L1780-L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1780-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1780-L1781) · [Before (L1780-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1780-L1781)

```diff
-         next: `${xb}lookWrenchNext`,
-         nextState: `${xb}lookWrenchState_${df}`
+         next: `${MK}lookWrenchNext`,
+         nextState: `${MK}lookWrenchState_${cx}`
```

#### 73. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1842-L1847` → after: `L1842-L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1842-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1842-L1847) · [Before (L1842-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1842-L1847)

```diff
-     var ee = If(40627),
-       Le = If(3984),
-       ne = If(3982),
-       Ee = If(22),
-       ae = If(1975),
-       de = If(1293),
+     var Er = Hx(40827),
+       Hr = Hx(4066),
+       Kr = Hx(4058),
+       rr = Hx(25),
+       vr = Hx(1987),
+       Br = Hx(1311),
```

#### 74. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1856` → after: `L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1856) · [Before (L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1856)

```diff
-       return De.has(ff) ? `buildAFactory2Game:itemPlural_${(0,Zf.Md)(ff)}` : null
+       return cr.has(xx) ? `buildAFactory2Game:itemPlural_${(0,Jx.Zd)(xx)}` : null
```

#### 75. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1858-L1866` → after: `L1858-L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1858-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1858-L1866) · [Before (L1858-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1858-L1866)

```diff
-     var ue = If(1379),
-       Xe = If(1686),
-       oe = If(2535),
-       Ce = If(2373),
-       we = If(1712),
-       Ue = If(40619),
-       Je = If(28),
-       re = If(40617),
-       Te = If(44205);
+     var pr = Hx(1391),
+       hr = Hx(1700),
+       Pr = Hx(2557),
+       Zr = Hx(2395),
+       jr = Hx(1724),
+       Yr = Hx(40823),
+       Sr = Hx(30),
+       dr = Hx(40815),
+       Gr = Hx(44395);
```

#### 76. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1901` → after: `L1901-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1901-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1901-L1902) · [Before (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1901)

```diff
-         let of = !1, Cf = 0;
+         let jx = !1,
+           Yx = 0;
```

#### 77. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1905` → after: `L1906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1906) · [Before (L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1905)

```diff
-             return tf.justFinished = If || sf && tf.done && zf.has(tf.id), of ||= If, tf
+             return Ex.justFinished = Hx || Tx && Ex.done && hx.has(Ex.id), jx ||= Hx, Ex
```

#### 78. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1911` → after: `L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1912) · [Before (L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1911)

```diff
-           Tf = rf === JSON.stringify(null !== (If = null === (bf = this.view.side) || void 0 === bf ? void 0 : bf.name) && void 0 !== If ? If : null),
+           ax = ux === JSON.stringify(null !== (Hx = null === (Kx = this.view.side) || void 0 === Kx ? void 0 : Kx.name) && void 0 !== Hx ? Hx : null),
```

#### 79. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1913` → after: `L1914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1914) · [Before (L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1913)

```diff
-         Of && this.sidesSeen.add(rf), this.serverTutorial = null !== (ef = ff.baf2QuestTutorial) && void 0 !== ef ? ef : "on", (null !== (Lf = ff.baf2QuestTutorialSeq) && void 0 !== Lf ? Lf : 0) >= this.pickSeq && this.endPick();
+         Rx && this.sidesSeen.add(ux), this.serverTutorial = null !== (rx = xx.baf2QuestTutorial) && void 0 !== rx ? rx : "on", (null !== (vx = xx.baf2QuestTutorialSeq) && void 0 !== vx ? vx : 0) >= this.pickSeq && this.endPick();
```

#### 80. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1920` → after: `L1921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1921) · [Before (L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1920)

```diff
-           pulse: this.view.pulse + (of || Jf ? 1 : 0),
+           pulse: this.view.pulse + (jx || Gx ? 1 : 0),
```

#### 81. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1928` → after: `L1929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1929) · [Before (L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1928)

```diff
-             goal: null !== (nf = uf[3]) && void 0 !== nf ? nf : null
+             goal: null !== (Bx = Px[3]) && void 0 !== Bx ? Bx : null
```

#### 82. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1934-L1936` → after: `L1935-L1937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1935-L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1935-L1937) · [Before (L1934-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1934-L1936)

```diff
-           also: null !== (Ef = ff.baf2QuestAlso) && void 0 !== Ef ? Ef : [],
-           depth: null !== (af = ff.baf2QuestDepth) && void 0 !== af ? af : null,
-           tutorial: null !== (df = this.pickedTutorial) && void 0 !== df ? df : this.serverTutorial,
+           also: null !== (ox = xx.baf2QuestAlso) && void 0 !== ox ? ox : [],
+           depth: null !== (fx = xx.baf2QuestDepth) && void 0 !== fx ? fx : null,
+           tutorial: null !== (cx = this.pickedTutorial) && void 0 !== cx ? cx : this.serverTutorial,
```

#### 83. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1938` → after: `L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1939) · [Before (L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1938)

```diff
-         }, this.Os(), of && this.scheduleClear(), kf && this.requestBook()
+         }, this.ap(), jx && this.scheduleClear(), tx && this.requestBook()
```

#### 84. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1945-L1946` → after: `L1946-L1947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1946-L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1946-L1947) · [Before (L1945-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1945-L1946)

```diff
-           }, this.Os()
-         }), Te.e), this.view = {
+           }, this.ap()
+         }), Gr.c), this.view = {
```

#### 85. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1949` → after: `L1950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1950) · [Before (L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1949)

```diff
-         }, this.Os(), this.pickSeq
+         }, this.ap(), this.pickSeq
```

#### 86. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1953` → after: `L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1954) · [Before (L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1953)

```diff
-         tf !== this.playerY && (this.playerY = tf, this.view.depth && Je.f.Os(ke, tf))
+         Ex !== this.playerY && (this.playerY = Ex, this.view.depth && Sr.l.ap(ar, Ex))
```

#### 87. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1962` → after: `L1963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1963) · [Before (L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1962)

```diff
-         }, this.Os()
+         }, this.ap()
```

#### 88. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1981` → after: `L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1982) · [Before (L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1981)

```diff
-           }, this.Os()
+           }, this.ap()
```

#### 89. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L1985` → after: `L1986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1986) · [Before (L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L1985)

```diff
-         Je.f.Os(Oe, this.view, !0)
+         Sr.l.ap(ur, this.view, !0)
```

#### 90. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2016` → after: `L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2017) · [Before (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2016)

```diff
-           for (const [ff, tf, bf] of null !== (ef = Lf.chips) && void 0 !== ef ? ef : []) {
+           for (const [xx, Ex, Kx] of null !== (rx = vx.chips) && void 0 !== rx ? rx : []) {
```

#### 91. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2025` → after: `L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2026) · [Before (L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2025)

```diff
-       return tf >= 0 ? tf : ff.findIndex((ff => !ff.done))
+       return Ex >= 0 ? Ex : xx.findIndex((xx => !xx.done))
```

#### 92. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2038` → after: `L2039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2039) · [Before (L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2038)

```diff
-         chips: null !== af && void 0 !== af ? af : null,
+         chips: null !== fx && void 0 !== fx ? fx : null,
```

#### 93. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2041-L2042` → after: `L2042-L2043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2042-L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2042-L2043) · [Before (L2041-L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2041-L2042)

```diff
-         madeFor: null !== sf && void 0 !== sf ? sf : [],
-         also: null !== Df && void 0 !== Df ? Df : [],
+         madeFor: null !== Tx && void 0 !== Tx ? Tx : [],
+         also: null !== px && void 0 !== px ? px : [],
```

#### 94. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2054` → after: `L2055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2055) · [Before (L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2054)

```diff
-       "inventory" === Ee.c.get("openInGameMenuName") ? (he = null, (0, re.r)(If)) : he = If;
+       "inventory" === rr.d.get("openInGameMenuName") ? (Ir = null, (0, dr.p)(Hx)) : Ir = Hx;
```

#### 95. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2056` → after: `L2057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2057) · [Before (L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2056)

```diff
-       (0, Ue.e)(bf, me) || (me = bf, Je.f.Os(Pe, me))
+       (0, Yr.c)(Kx, Vr) || (Vr = Kx, Sr.l.ap(qr, Vr))
```

#### 96. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2060` → after: `L2061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2061) · [Before (L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2060)

```diff
-       return (0, we.e)(Pe, (() => me))
+       return (0, jr.c)(qr, (() => Vr))
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2062` → after: `L2063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2063) · [Before (L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2062)

```diff
-     var Ge = If(64277);
+     var Ur = Hx(64270);
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2206-L2207` → after: `L2207-L2208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2207-L2208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2207-L2208) · [Before (L2206-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2206-L2207)

```diff
-       return [`Deposit Seed (${ff})`, {
-         item: Ht[`${ff} Deposit`],
+       return [`Deposit Seed (${xx})`, {
+         item: zE[`${xx} Deposit`],
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2221` → after: `L2222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2222) · [Before (L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2221)

```diff
-           return If >= ff.fromTier && If <= (null !== (tf = ff.untilTier) && void 0 !== tf ? tf : 1 / 0)
+           return Hx >= xx.fromTier && Hx <= (null !== (Ex = xx.untilTier) && void 0 !== Ex ? Ex : 1 / 0)
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2265` → after: `L2266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2266) · [Before (L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2265)

```diff
-       return 0 === If ? "0" : `${tf}${IL.format(If)}`
+       return 0 === Hx ? "0" : `${Ex}${sr.format(Hx)}`
```

#### 101. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2269` → after: `L2270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2270) · [Before (L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2269)

```diff
-       return ff < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? IL.format(ff) : ff < 1e6 ? `${ff<1e5?Math.floor(ff/100)/10:Math.floor(ff/1e3)}k` : Math.floor(ff / 1e5) / 10 + "M"
+       return xx < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? sr.format(xx) : xx < 1e6 ? `${xx<1e5?Math.floor(xx/100)/10:Math.floor(xx/1e3)}k` : Math.floor(xx / 1e5) / 10 + "M"
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2273` → after: `L2274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2274) · [Before (L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2273)

```diff
-       return ff < 0 ? "\u2212" + -ff : String(ff)
+       return xx < 0 ? "\u2212" + -xx : String(xx)
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2293-L2294` → after: `L2294-L2295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2294-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2294-L2295) · [Before (L2293-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2293-L2294)

```diff
-     var EL = If(64285),
-       aL = If(1474);
+     var rv = Hx(64276),
+       vv = Hx(1482);
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2314` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2315) · [Before (L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2314)

```diff
-           children: (0, aL.jsx)(oe.c, {
+           children: (0, vv.jsx)(Pr.e, {
```

#### 105. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2354` → after: `L2355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2355) · [Before (L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2354)

```diff
-       } = (0, ue.B)(), {
+       } = (0, pr.J)(), {
```

#### 106. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2361` → after: `L2362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2362) · [Before (L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2361)

```diff
-       }), Lf = If(`buildAFactory2Game:${bf}`, ef);
+       }), vx = Hx(`buildAFactory2Game:${Kx}`, rx);
```

#### 107. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2364` → after: `L2365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2365) · [Before (L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2364)

```diff
-         children: [(0, aL.jsx)(Xe.b, {
+         children: [(0, vv.jsx)(hr.c, {
```

#### 108. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2374` → after: `L2375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2375) · [Before (L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2374)

```diff
-       } = (0, ue.B)(), tf = (0, bf.useContext)(uL);
+       } = (0, pr.J)(), Ex = (0, Kx.useContext)(pv);
```

#### 109. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2393` → after: `L2394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2394) · [Before (L2393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2393)

```diff
-       } = (0, ue.B)(), [Ef, af] = (0, bf.useState)((() => Lf && !(0, EL.d)())), [df, sf] = (0, bf.useState)(0), Df = (0, bf.useCallback)((() => (sf((ff => ff + 1)), () => {
+       } = (0, pr.J)(), [ox, fx] = (0, Kx.useState)((() => vx && !(0, rv.b)())), [cx, Tx] = (0, Kx.useState)(0), px = (0, Kx.useCallback)((() => (Tx((xx => xx + 1)), () => {
```

#### 110. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2443` → after: `L2444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2444) · [Before (L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2443)

```diff
-       return null !== (tf = JL[ff]) && void 0 !== tf ? tf : Math.max(Lt(ff), UL[ff] ? Lt(UL[ff]) : 1, function(ff) {
+       return null !== (Ex = Sv[xx]) && void 0 !== Ex ? Ex : Math.max(KE(xx), Yv[xx] ? KE(Yv[xx]) : 1, function(xx) {
```

#### 111. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2445` → after: `L2446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2446) · [Before (L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2445)

```diff
-         return tf > Lf ? tf : 1
+         return Ex > vx ? Ex : 1
```

#### 112. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2497` → after: `L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2498) · [Before (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2497)

```diff
-           translationKey: `${CL}${If?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
+           translationKey: `${Zv}${Hx?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
```

#### 113. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2500` → after: `L2501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2501) · [Before (L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2500)

```diff
-           translationKey: `${CL}recipeLockedAtomicTeaser`
+           translationKey: `${Zv}recipeLockedAtomicTeaser`
```

#### 114. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2516` → after: `L2517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2517) · [Before (L2516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2516)

```diff
-           translationKey: `${CL}${ef.key}`,
+           translationKey: `${Zv}${rx.key}`,
```

#### 115. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2520` → after: `L2521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2521) · [Before (L2520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2520)

```diff
-           translationKey: `${CL}${Lf.key}`,
+           translationKey: `${Zv}${vx.key}`,
```

#### 116. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2536` → after: `L2537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2537) · [Before (L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2536)

```diff
-       } = (0, ue.B)();
+       } = (0, pr.J)();
```

#### 117. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2567` → after: `L2568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2568) · [Before (L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2567)

```diff
-       } = (0, ue.B)();
+       } = (0, pr.J)();
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2611-L2612` → after: `L2612-L2613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2612-L2613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2612-L2613) · [Before (L2611-L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2611-L2612)

```diff
-       } = (0, ue.B)(), ef = function(ff) {
-         return ff >= 5 ? ot : Xt
+       } = (0, pr.J)(), rx = function(xx) {
+         return xx >= 5 ? PE : hE
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2651` → after: `L2652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2652) · [Before (L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2651)

```diff
-       } = (0, ue.B)(), Lf = Ne(), nf = fL(tf, bf ? QL : void 0), Ef = bf && fL(tf).length > nf.length, af = ge(tf);
+       } = (0, pr.J)(), vx = yr(), Bx = Nr(Ex, Kx ? bv : void 0), ox = Kx && Nr(Ex).length > Bx.length, fx = Or(Ex);
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2702` → after: `L2703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2703) · [Before (L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2702)

```diff
-       } = (0, ue.B)(), ef = Object.entries(ie).filter((ff => {
+       } = (0, pr.J)(), rx = Object.entries(Jr).filter((xx => {
```

#### 121. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2745` → after: `L2746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2746) · [Before (L2745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2745)

```diff
-       } = (0, ue.B)(), ef = Ne(), Lf = lL(Object.entries(Ht).filter((ff => {
+       } = (0, pr.J)(), rx = yr(), vx = tv(Object.entries(zE).filter((xx => {
```

#### 122. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2760` → after: `L2761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2761) · [Before (L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2760)

```diff
-             Ef = nf > tf ? nf : null,
+             ox = Bx > Ex ? Bx : null,
```

#### 123. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2801` → after: `L2802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2802) · [Before (L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2801)

```diff
-       } = (0, ue.B)();
+       } = (0, pr.J)();
```

#### 124. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2806` → after: `L2807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2807) · [Before (L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2806)

```diff
-           children: [(null !== (tf = If.fuels) && void 0 !== tf ? tf : []).map((ff => (0, aL.jsx)(sL, {
+           children: [(null !== (Ex = Hx.fuels) && void 0 !== Ex ? Ex : []).map((xx => (0, vv.jsx)(fv, {
```

#### 125. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2814` → after: `L2815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2815) · [Before (L2814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2814)

```diff
-             children: [(0, aL.jsx)(Xe.b, {
+             children: [(0, vv.jsx)(hr.c, {
```

#### 126. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2831` → after: `L2832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2832) · [Before (L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2831)

```diff
-       } = (0, ue.B)();
+       } = (0, pr.J)();
```

#### 127. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2838` → after: `L2839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2839) · [Before (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2838)

```diff
-             children: [(0, aL.jsx)(Xe.b, {
+             children: [(0, vv.jsx)(hr.c, {
```

#### 128. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2841` → after: `L2842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2842) · [Before (L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2841)

```diff
-               cryo: bL((0, Et.y)(tf, tf.cryoMade), "")
+               cryo: xv((0, vE.A)(Ex, Ex.cryoMade), "")
```

#### 129. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2854` → after: `L2855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2855) · [Before (L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2854)

```diff
-       } = (0, ue.B)();
+       } = (0, pr.J)();
```

#### 130. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2861` → after: `L2862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2862) · [Before (L2861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2861)

```diff
-             children: [(0, aL.jsx)(Xe.b, {
+             children: [(0, vv.jsx)(hr.c, {
```

#### 131. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2864-L2865` → after: `L2865-L2866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2865-L2866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2865-L2866) · [Before (L2864-L2865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2864-L2865)

```diff
-               power: bL((0, Et.y)(tf, tf.powerPerOp), ""),
-               water: bL((0, Et.y)(tf, tf.fluidMade), "")
+               power: xv((0, vE.A)(Ex, Ex.powerPerOp), ""),
+               water: xv((0, vE.A)(Ex, Ex.fluidMade), "")
```

#### 132. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2924` → after: `L2925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2925) · [Before (L2924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2924)

```diff
-       } = (0, ue.B)(), nf = Ne(), Ef = lL(function(ff) {
+       } = (0, pr.J)(), Bx = yr(), ox = tv(function(xx) {
```

#### 133. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2947` → after: `L2948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2948) · [Before (L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2947)

```diff
-             ef = ff.inputs.length > 3 ? [tf ? If : ff.inputs[0]] : ff.inputs,
+             rx = xx.inputs.length > 3 ? [Ex ? Hx : xx.inputs[0]] : xx.inputs,
```

#### 134. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2990` → after: `L2991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2991) · [Before (L2990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2990)

```diff
-           }, `${ff.output}|${ff.inputs[0]}`)
+           }, `${xx.output}|${xx.inputs[0]}`)
```

#### 135. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3002` → after: `L3003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3003) · [Before (L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3002)

```diff
-       } = (0, ue.B)(), ef = Ne(), Lf = lL(Object.values(Nt), (ff => ff.tier)).filter((ff => KL(ff.tier, If)));
+       } = (0, pr.J)(), rx = yr(), vx = tv(Object.values(yE), (xx => xx.tier)).filter((xx => Rv(xx.tier, Hx)));
```

#### 136. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3038-L3039` → after: `L3039-L3040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3039-L3040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3039-L3040) · [Before (L3038-L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3038-L3039)

```diff
-       gL = 1e3 * (null !== (GL = WL.powerMade) && void 0 !== GL ? GL : 0) / WL.opMs,
-       pL = Math.min(...(null !== (ZL = WL.fuels) && void 0 !== ZL ? ZL : []).map((ff => Ft[ff]))) / 1e3,
+       Ov = 1e3 * (null !== (Uv = mv.powerMade) && void 0 !== Uv ? Uv : 0) / mv.opMs,
+       Wv = Math.min(...(null !== (kv = mv.fuels) && void 0 !== kv ? kv : []).map((xx => iE[xx]))) / 1e3,
```

#### 137. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3041-L3042` → after: `L3042-L3043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3042-L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3042-L3043) · [Before (L3041-L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3041-L3042)

```diff
-       HL = 1e3 * (null !== (xL = FL.powerMade) && void 0 !== xL ? xL : 0) / FL.opMs,
-       fn = Ft[null !== (iL = null === (ML = FL.fuels) || void 0 === ML ? void 0 : ML[0]) && void 0 !== iL ? iL : ""] / 1e3;
+       zv = 1e3 * (null !== (Mv = iv.powerMade) && void 0 !== Mv ? Mv : 0) / iv.opMs,
+       Nv = iE[null !== (Jv = null === (ev = iv.fuels) || void 0 === ev ? void 0 : ev[0]) && void 0 !== Jv ? Jv : ""] / 1e3;
```

#### 138. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3058` → after: `L3059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3059) · [Before (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3058)

```diff
-           children: (0, aL.jsx)(oe.c, {
+           children: (0, vv.jsx)(Pr.e, {
```

#### 139. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3090` → after: `L3091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3091) · [Before (L3090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3090)

```diff
-       return 1e3 * (null !== (ef = nf.powerPerOp) && void 0 !== ef ? ef : 0) / nf.opMs
+       return 1e3 * (null !== (rx = Bx.powerPerOp) && void 0 !== rx ? rx : 0) / Bx.opMs
```

#### 140. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3100` → after: `L3101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3101) · [Before (L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3100)

```diff
-       } = (0, ue.B)(), Df = (ff, tf) => sf("buildAFactory2Game:powerPerSecond", {
+       } = (0, pr.J)(), px = (xx, Ex) => Tx("buildAFactory2Game:powerPerSecond", {
```

#### 141. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3102` → after: `L3103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3103) · [Before (L3102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3102)

```diff
-       }), [zf, uf] = df.baf2PowerGenerators, Xf = df.baf2PowerGeneratorFuel, of = df.baf2PowerSunPanels, Cf = null !== (tf = df.baf2PowerSunShare) && void 0 !== tf ? tf : 1, wf = df.baf2PowerVaults, Uf = df.baf2PowerUsers, [Jf, rf] = null !== (If = df.baf2PowerEngines) && void 0  … [truncated]
+       }), [hx, Px] = cx.baf2PowerGenerators, Zx = cx.baf2PowerGeneratorFuel, jx = cx.baf2PowerSunPanels, Yx = null !== (Ex = cx.baf2PowerSunShare) && void 0 !== Ex ? Ex : 1, Sx = cx.baf2PowerVaults, dx = cx.baf2PowerUsers, [Gx, ux] = null !== (Hx = cx.baf2PowerEngines) && void 0  … [truncated]
```

#### 142. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3117` → after: `L3118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3118) · [Before (L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3117)

```diff
-       const Sf = zf + Jf + of + Kf;
+       const Fx = hx + Gx + jx + Ax;
```

#### 143. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3131-L3132` → after: `L3132-L3133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3132-L3133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3132-L3133) · [Before (L3131-L3132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3131-L3132)

```diff
-               label: `${(0,Ge.e)(sf,"Generator")} \xd7${zf}`,
-               note: `${sf("buildAFactory2Game:powerRunning",{amount:String(uf)})} \xb7 ${Af}`,
+               label: `${(0,Ur.e)(Tx,"Generator")} \xd7${hx}`,
+               note: `${Tx("buildAFactory2Game:powerRunning",{amount:String(Px)})} \xb7 ${Dx}`,
```

#### 144. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3137-L3138` → after: `L3138-L3139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3138-L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3138-L3139) · [Before (L3137-L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3137-L3138)

```diff
-               label: `${(0,Ge.e)(sf,"Volt Engine")} \xd7${Jf}`,
-               note: `${sf("buildAFactory2Game:powerRunning",{amount:String(rf)})} \xb7 ${Yf}`,
+               label: `${(0,Ur.e)(Tx,"Volt Engine")} \xd7${Gx}`,
+               note: `${Tx("buildAFactory2Game:powerRunning",{amount:String(ux)})} \xb7 ${wx}`,
```

#### 145. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3141` → after: `L3142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3142) · [Before (L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3141)

```diff
-             }), of > 0 && (0, aL.jsx)(tn, {
+             }), jx > 0 && (0, vv.jsx)(Cv, {
```

#### 146. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3143` → after: `L3144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3144) · [Before (L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3143)

```diff
-               label: `${(0,Ge.e)(sf,"Solar Panel")} \xd7${of}`,
+               label: `${(0,Ur.e)(Tx,"Solar Panel")} \xd7${jx}`,
```

#### 147. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3148` → after: `L3149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3149) · [Before (L3148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3148)

```diff
-               value: Df(4 * of * Cf, "+")
+               value: px(4 * jx * Yx, "+")
```

#### 148. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3151` → after: `L3152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3152) · [Before (L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3151)

```diff
-               label: `${sf("buildAFactory2Game:powerReactors")} \xd7${Kf}`,
+               label: `${Tx("buildAFactory2Game:powerReactors")} \xd7${Ax}`,
```

#### 149. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3155` → after: `L3156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3156) · [Before (L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3155)

```diff
-               value: Df(null !== (af = df.baf2PowerReactorPerS) && void 0 !== af ? af : 0, "+"),
+               value: px(null !== (fx = cx.baf2PowerReactorPerS) && void 0 !== fx ? fx : 0, "+"),
```

#### 150. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3167-L3168` → after: `L3168-L3169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3168-L3169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3168-L3169) · [Before (L3167-L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3167-L3168)

```diff
-               label: `${(0,Ge.e)(sf,"Charge Vault")} \xd7${wf}`,
-               value: `+${nt(8e3*wf)}`
+               label: `${(0,Ur.e)(Tx,"Charge Vault")} \xd7${Sx}`,
+               value: `+${rE(8e3*Sx)}`
```

#### 151. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3171-L3172` → after: `L3172-L3173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3172-L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3172-L3173) · [Before (L3171-L3172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3171-L3172)

```diff
-               label: `${sf("buildAFactory2Game:powerBatteries")} \xd7${Bf}`,
-               value: `+${nt(Qf)}`
+               label: `${Tx("buildAFactory2Game:powerBatteries")} \xd7${Qx}`,
+               value: `+${rE(nx)}`
```

#### 152. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3193` → after: `L3194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3194) · [Before (L3193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3193)

```diff
-                 label: `${Ef} \xd7${bf}`,
+                 label: `${ox} \xd7${Kx}`,
```

#### 153. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3199` → after: `L3200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3200) · [Before (L3199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3199)

```diff
-               }, `${tf}|${If}|${Lf}|${nf}`)
+               }, `${Ex}|${Hx}|${vx}|${Bx}`)
```

#### 154. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3202` → after: `L3203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3203) · [Before (L3202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3202)

```diff
-               label: `${(0,Ge.e)(sf,"Charging Pad")} \xd7${Of}`,
+               label: `${(0,Ur.e)(Tx,"Charging Pad")} \xd7${Rx}`,
```

#### 155. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3212` → after: `L3213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3213) · [Before (L3212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3212)

```diff
-               children: [(0, aL.jsx)(Xe.b, {
+               children: [(0, vv.jsx)(hr.c, {
```

#### 156. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3222-L3225` → after: `L3223-L3226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3223-L3226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3223-L3226) · [Before (L3222-L3225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3222-L3225)

```diff
-     var en = If(6271),
-       Ln = If(1768),
-       nn = If(40070);
-     class En extends nn.d {}
+     var EB = Hx(6412),
+       HB = Hx(1772),
+       KB = Hx(40256);
+     class rB extends KB.e {}
```

#### 157. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3232` → after: `L3233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3233) · [Before (L3232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3232)

```diff
-           return bf === tf[0] && ef === tf[1] && Lf === tf[2] ? If : null
+           return Kx === Ex[0] && rx === Ex[1] && vx === Ex[2] ? Hx : null
```

#### 158. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3237` → after: `L3238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3238) · [Before (L3237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3237)

```diff
-       })))), [ff, ...null !== tf && void 0 !== tf ? tf : []]), ef
+       })))), [xx, ...null !== Ex && void 0 !== Ex ? Ex : []]), rx
```

#### 159. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3258` → after: `L3259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3259) · [Before (L3258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3258)

```diff
-             width: `${Math.min(100,100*tf/Math.max(1,If))}%`
+             width: `${Math.min(100,100*Ex/Math.max(1,Hx))}%`
```

#### 160. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3271` → after: `L3272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3272) · [Before (L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3271)

```diff
-       } = (0, ue.B)(), ef = tf.madePerS - tf.usedPerS, {
+       } = (0, pr.J)(), rx = Ex.madePerS - Ex.usedPerS, {
```

#### 161. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3332` → after: `L3333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3333) · [Before (L3332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3332)

```diff
-       } = (0, ue.B)();
+       } = (0, pr.J)();
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3371-L3372` → after: `L3372-L3373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3372-L3373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3372-L3373) · [Before (L3371-L3372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3371-L3372)

```diff
-       } = (0, ue.B)(), ef = an(tf);
-       return (0, aL.jsx)(en.e, {
+       } = (0, pr.J)(), rx = vB(Ex);
+       return (0, vv.jsx)(EB.b, {
```

#### 163. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3390` → after: `L3391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3391) · [Before (L3390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3390)

```diff
-             }), (0, aL.jsx)(Ln.o, {
+             }), (0, vv.jsx)(HB.k, {
```

#### 164. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3410` → after: `L3411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3411) · [Before (L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3410)

```diff
-         jt: Lf,
+         pH: vx,
```

#### 165. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3417` → after: `L3418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3418) · [Before (L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3417)

```diff
-       } = (0, ue.B)(), sf = an(nf, Lf), [Df, zf] = (0, bf.useState)(!1);
+       } = (0, pr.J)(), Tx = vB(Bx, vx), [px, hx] = (0, Kx.useState)(!1);
```

#### 166. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3424` → after: `L3425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3425) · [Before (L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3424)

```diff
-           tier: null !== (tf = null === sf || void 0 === sf ? void 0 : sf.baf2PowerTier) && void 0 !== tf ? tf : 1
+           tier: null !== (Ex = null === Tx || void 0 === Tx ? void 0 : Tx.baf2PowerTier) && void 0 !== Ex ? Ex : 1
```

#### 167. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3465` → after: `L3466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3466) · [Before (L3465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3465)

```diff
-         } = this, bf = tf - If.lastAtMs < Te.e;
+         } = this, Kx = Ex - Hx.lastAtMs < Gr.c;
```

#### 168. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3478` → after: `L3479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3479) · [Before (L3478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3478)

```diff
-       return null !== tf && void 0 !== tf ? tf : 1 === ff
+       return null !== Ex && void 0 !== Ex ? Ex : 1 === xx
```

#### 169. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3485` → after: `L3486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3486) · [Before (L3485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3485)

```diff
-         return !Un(ef, null === (If = tf.get(bf)) || void 0 === If ? void 0 : If.ls)
+         return !jB(rx, null === (Hx = Ex.get(Kx)) || void 0 === Hx ? void 0 : Hx.Ap)
```

#### 170. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3497` → after: `L3498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3498) · [Before (L3497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3497)

```diff
-         (!ff || Lf.ls === (1 === ff[2]) || Lf.atMs < If) && bf.delete(ef)
+         (!xx || vx.Ap === (1 === xx[2]) || vx.atMs < Hx) && Kx.delete(rx)
```

#### 171. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3505` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3506) · [Before (L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3505)

```diff
-         jt: If,
+         pH: Hx,
```

#### 172. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3512` → after: `L3513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3513) · [Before (L3512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3512)

```diff
-       } = (0, ue.B)(), af = wn(), [df, sf] = (0, bf.useState)(new Map);
+       } = (0, pr.J)(), fx = ZB(), [cx, Tx] = (0, Kx.useState)(new Map);
```

#### 173. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3514` → after: `L3515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3515) · [Before (L3514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3514)

```diff
-         Lf && sf((ff => rn(ff, Lf, Date.now() - Te.e)))
+         vx && Tx((xx => SB(xx, vx, Date.now() - Gr.c)))
```

#### 174. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3521` → after: `L3522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3522) · [Before (L3521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3521)

```diff
-             of ff.values()) If = null === If ? bf : Math.min(If, bf);
+             of xx.values()) Hx = null === Hx ? Kx : Math.min(Hx, Kx);
```

#### 175. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3523` → after: `L3524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3524) · [Before (L3523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3523)

```diff
-         }(df, Te.e);
+         }(cx, Gr.c);
```

#### 176. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3526` → after: `L3527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3527) · [Before (L3526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3526)

```diff
-           sf((ff => rn(ff, Lf, Date.now() - Te.e)))
+           Tx((xx => SB(xx, vx, Date.now() - Gr.c)))
```

#### 177. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3541` → after: `L3542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3542) · [Before (L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3541)

```diff
-         count: null !== (tf = null === Lf || void 0 === Lf ? void 0 : Lf.length) && void 0 !== tf ? tf : 0,
+         count: null !== (Ex = null === vx || void 0 === vx ? void 0 : vx.length) && void 0 !== Ex ? Ex : 0,
```

#### 178. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3557` → after: `L3558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3558) · [Before (L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3557)

```diff
-             Df = Un(Lf, null === (tf = df.get(bf)) || void 0 === tf ? void 0 : tf.ls);
+             px = jB(vx, null === (Ex = cx.get(Kx)) || void 0 === Ex ? void 0 : Ex.Ap);
```

#### 179. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3581` → after: `L3582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3582) · [Before (L3581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3581)

```diff
-                   ls: !Df,
+                   Ap: !px,
```

#### 180. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3595` → after: `L3596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3596) · [Before (L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3595)

```diff
-     const kn = String(null !== (On = lt.Synthesizer.waterPerOp) && void 0 !== On ? On : 0);
+     const uB = String(null !== (GB = tE.Synthesizer.waterPerOp) && void 0 !== GB ? GB : 0);
```

#### 181. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3599` → after: `L3600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3600) · [Before (L3599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3599)

```diff
-         jt: tf,
+         pH: Ex,
```

#### 182. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3604` → after: `L3605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3605) · [Before (L3604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3604)

```diff
-       } = (0, ue.B)(), Lf = wn(), [nf, Ef] = (0, bf.useState)(null);
+       } = (0, pr.J)(), vx = ZB(), [Bx, ox] = (0, Kx.useState)(null);
```

#### 183. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3608` → after: `L3609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3609) · [Before (L3608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3608)

```diff
-       const af = null !== nf && void 0 !== nf ? nf : If;
+       const fx = null !== Bx && void 0 !== Bx ? Bx : Hx;
```

#### 184. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3641` → after: `L3642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3642) · [Before (L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3641)

```diff
-                 children: (0, aL.jsx)(oe.c, {
+                 children: (0, vv.jsx)(Pr.e, {
```

#### 185. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3663` → after: `L3664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3664) · [Before (L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3663)

```diff
-       } = (0, ue.B)(), af = Lt(Qt);
+       } = (0, pr.J)(), fx = KE(bE);
```

#### 186. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3668` → after: `L3669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3669) · [Before (L3668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3668)

```diff
-           children: (0, aL.jsx)(Xe.b, {
+           children: (0, vv.jsx)(hr.c, {
```

#### 187. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3722` → after: `L3723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3723) · [Before (L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3722)

```diff
-             children: (0, aL.jsx)(oe.c, {
+             children: (0, vv.jsx)(Pr.e, {
```

#### 188. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3742` → after: `L3743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3743) · [Before (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3742)

```diff
-               children: (0, aL.jsx)(Xe.b, {
+               children: (0, vv.jsx)(hr.c, {
```

#### 189. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3763-L3764` → after: `L3764-L3765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3764-L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3764-L3765) · [Before (L3763-L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3763-L3764)

```diff
-     var An = If(41059);
-     const Sn = (0, Et.y)(lt.Condenser, lt.Condenser.fluidMade),
+     var bB = Hx(41257);
+     const QB = (0, vE.A)(tE.Condenser, tE.Condenser.fluidMade),
```

#### 190. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3766` → after: `L3767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3767) · [Before (L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3766)

```diff
-     class jn extends nn.d {}
+     class wB extends KB.e {}
```

#### 191. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3799` → after: `L3800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3800) · [Before (L3799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3799)

```diff
-       } = (0, ue.B)(), Ef = function(ff, tf, If, bf) {
+       } = (0, pr.J)(), ox = function(xx, Ex, Hx, Kx) {
```

#### 192. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3805` → after: `L3806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3806) · [Before (L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3805)

```diff
-       }(nf, tf, If, bf), af = If > 0 && tf < If && Math.abs(bf) <= Vn, df = nf(Lf ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), sf = null !== ef ? `${ef} \xb7 ${Ef}` : af ? df : `${df} \xb7 ${Ef}`;
+       }(Bx, Ex, Hx, Kx), fx = Hx > 0 && Ex < Hx && Math.abs(Kx) <= nB, cx = Bx(vx ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), Tx = null !== rx ? `${rx} \xb7 ${ox}` : fx ? cx : `${cx} \xb7 ${ox}`;
```

#### 193. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3811` → after: `L3812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3812) · [Before (L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3811)

```diff
-               width: `${mn(tf,If)}%`
+               width: `${qB(Ex,Hx)}%`
```

#### 194. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3818-L3819` → after: `L3819-L3820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3819-L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3819-L3820) · [Before (L3818-L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3818-L3819)

```diff
-               stored: (0, Et.H)(tf),
-               cap: (0, Et.H)(If)
+               stored: (0, vE.P)(Ex),
+               cap: (0, vE.P)(Hx)
```

#### 195. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3839` → after: `L3840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3840) · [Before (L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3839)

```diff
-       } = (0, ue.B)(), Lf = wn(), [nf, Ef, af] = tf;
+       } = (0, pr.J)(), vx = ZB(), [Bx, ox, fx] = Ex;
```

#### 196. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3846` → after: `L3847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3847) · [Before (L3846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3846)

```diff
-             children: ef(null === bf ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${bf}`)
+             children: rx(null === Kx ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${Kx}`)
```

#### 197. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3872` → after: `L3873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3873) · [Before (L3872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3872)

```diff
-         nf = null !== (If = null === (bf = tf.baf2WaterMakers.find((ff => ff[0] === (Lf ? Et.d : "Condenser")))) || void 0 === bf ? void 0 : bf[1]) && void 0 !== If ? If : 0,
+         Bx = null !== (Hx = null === (Kx = Ex.baf2WaterMakers.find((xx => xx[0] === (vx ? vE.b : "Condenser")))) || void 0 === Kx ? void 0 : Kx[1]) && void 0 !== Hx ? Hx : 0,
```

#### 198. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3875` → after: `L3876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3876) · [Before (L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3875)

```diff
-           tf > 0 && Ef.push(ff(1 === tf ? If : bf, {
+           Ex > 0 && ox.push(xx(1 === Ex ? Hx : Kx, {
```

#### 199. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3879` → after: `L3880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3880) · [Before (L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3879)

```diff
-       return Lf ? af(nf, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : af(nf, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), af(null !== (ef = tf.baf2WaterPipes) && void 0 !== ef ? ef : 0, "buildAFactory2Game:waterPipe", "buildAFa … [truncated]
+       return vx ? fx(Bx, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : fx(Bx, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), fx(null !== (rx = Ex.baf2WaterPipes) && void 0 !== rx ? rx : 0, "buildAFactory2Game:waterPipe", "buildAFa … [truncated]
```

#### 200. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3884` → after: `L3885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3885) · [Before (L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3884)

```diff
-         const If = lt[Et.d];
+         const Hx = tE[vE.b];
```

#### 201. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3916` → after: `L3917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3917) · [Before (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3916)

```diff
-             const [ef, Lf] = null !== (bf = tf.baf2WaterThisRates) && void 0 !== bf ? bf : [(0, Et.y)(If, If.cryoMade), (0, Et.y)(If, If.powerPerOp)];
+             const [rx, vx] = null !== (Kx = Ex.baf2WaterThisRates) && void 0 !== Kx ? Kx : [(0, vE.A)(Hx, Hx.cryoMade), (0, vE.A)(Hx, Hx.powerPerOp)];
```

#### 202. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3958-L3959` → after: `L3959-L3960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3959-L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3959-L3960) · [Before (L3958-L3959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3958-L3959)

```diff
-               tank: (0, Et.H)(Et.p),
-               cap: (0, Et.H)(tf.baf2WaterCap)
+               tank: (0, vE.P)(vE.n),
+               cap: (0, vE.P)(Ex.baf2WaterCap)
```

#### 203. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3964` → after: `L3965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3965) · [Before (L3964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3964)

```diff
-           const [Lf, nf] = null !== (ef = tf.baf2WaterThisRates) && void 0 !== ef ? ef : [Sn, (0, Et.y)(bf, bf.powerPerOp)];
+           const [vx, Bx] = null !== (rx = Ex.baf2WaterThisRates) && void 0 !== rx ? rx : [QB, (0, vE.A)(Kx, Kx.powerPerOp)];
```

#### 204. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3989` → after: `L3990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3990) · [Before (L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3989)

```diff
-           ef = If || bf <= Vn ? 0 : (0, Et.x)(bf);
+           rx = Hx || Kx <= nB ? 0 : (0, vE.w)(Kx);
```

#### 205. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4019` → after: `L4020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4020) · [Before (L4019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4019)

```diff
-           children: (0, aL.jsx)(oe.c, {
+           children: (0, vv.jsx)(Pr.e, {
```

#### 206. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4040` → after: `L4041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4041) · [Before (L4040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4040)

```diff
-       return An.l[ff] ? ff : "Reactor Port"
+       return bB.o[xx] ? xx : "Reactor Port"
```

#### 207. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4049` → after: `L4050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4050) · [Before (L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4049)

```diff
-       } = (0, ue.B)(), bf = !0 === tf.baf2WaterCryo, ef = (ff, tf) => Pn(If, bf, bL(ff, tf));
+       } = (0, pr.J)(), Kx = !0 === Ex.baf2WaterCryo, rx = (xx, Ex) => FB(Hx, Kx, xv(xx, Ex));
```

#### 208. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4072` → after: `L4073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4073) · [Before (L4072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4072)

```diff
-                 label: `${(0,Ge.e)(If,tf)} \xd7${bf}`,
+                 label: `${(0,Ur.e)(Hx,Ex)} \xd7${Kx}`,
```

#### 209. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4091` → after: `L4092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4092) · [Before (L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4091)

```diff
-               const Ef = An.l[tf] ? (0, Ge.e)(If, tf) : tf;
+               const ox = bB.o[Ex] ? (0, Ur.e)(Hx, Ex) : Ex;
```

#### 210. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4094` → after: `L4095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4095) · [Before (L4094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4094)

```diff
-                 label: bf > 1 ? `${Ef} \xd7${bf}` : Ef,
+                 label: Kx > 1 ? `${ox} \xd7${Kx}` : ox,
```

#### 211. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4113-L4114` → after: `L4114-L4115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4114-L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4114-L4115) · [Before (L4113-L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4113-L4114)

```diff
-       } = (0, ue.B)(), df = (0, nn.g)(nf), sf = null !== (tf = null === df || void 0 === df ? void 0 : df.baf2WaterStored) && void 0 !== tf ? tf : 0, Df = null !== (If = null === df || void 0 === df ? void 0 : df.baf2WaterCap) && void 0 !== If ? If : 0, zf = null !== (bf = null = … [truncated]
-       return (0, aL.jsx)(en.e, {
+       } = (0, pr.J)(), cx = (0, KB.i)(Bx), Tx = null !== (Ex = null === cx || void 0 === cx ? void 0 : cx.baf2WaterStored) && void 0 !== Ex ? Ex : 0, px = null !== (Hx = null === cx || void 0 === cx ? void 0 : cx.baf2WaterCap) && void 0 !== Hx ? Hx : 0, hx = null !== (Kx = null = … [truncated]
+       return (0, vv.jsx)(EB.b, {
```

#### 212. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4131-L4132` → after: `L4132-L4133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4132-L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4132-L4133) · [Before (L4131-L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4131-L4132)

```diff
-                 children: (0, aL.jsx)(oe.c, {
-                   itemName: wf ? EI.h : Et.j,
+                 children: (0, vv.jsx)(Pr.e, {
+                   itemName: Sx ? rH.e : vE.i,
```

#### 213. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4143` → after: `L4144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4144) · [Before (L4143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4143)

```diff
-             }), (0, aL.jsx)(Ln.o, {
+             }), (0, vv.jsx)(HB.k, {
```

#### 214. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4146` → after: `L4147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4147) · [Before (L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4146)

```diff
-           }), df && of && (0, aL.jsxs)("div", {
+           }), cx && jx && (0, vv.jsxs)("div", {
```

#### 215. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4159` → after: `L4160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4160) · [Before (L4159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4159)

```diff
-                 Bad: of.bad
+                 Bad: jx.bad
```

#### 216. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4161` → after: `L4162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4162) · [Before (L4161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4161)

```diff
-               children: of.text
+               children: jx.text
```

#### 217. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4164` → after: `L4165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4165) · [Before (L4164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4164)

```diff
-               children: [(0, aL.jsx)(Xe.b, {
+               children: [(0, vv.jsx)(hr.c, {
```

#### 218. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4230` → after: `L4231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4231) · [Before (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4230)

```diff
-         if (If.mobFarm && ("noInput" === tf || "badInput" === tf)) return `buildAFactory2Game:machineStatus_${tf}MobFarm`;
+         if (Hx.mobFarm && ("noInput" === Ex || "badInput" === Ex)) return `buildAFactory2Game:machineStatus_${Ex}MobFarm`;
```

#### 219. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4233-L4234` → after: `L4234-L4235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4234-L4235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4234-L4235) · [Before (L4233-L4234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4233-L4234)

```diff
-         if (void 0 !== If.cryoMade && ("noInput" === tf || "noOutlet" === tf || "fluidFull" === tf)) return `buildAFactory2Game:machineStatus_${tf}Mixer`;
-         return `buildAFactory2Game:machineStatus_${tf}`
+         if (void 0 !== Hx.cryoMade && ("noInput" === Ex || "noOutlet" === Ex || "fluidFull" === Ex)) return `buildAFactory2Game:machineStatus_${Ex}Mixer`;
+         return `buildAFactory2Game:machineStatus_${Ex}`
```

#### 220. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4250-L4251` → after: `L4251-L4252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4251-L4252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4251-L4252) · [Before (L4250-L4251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4250-L4251)

```diff
-       const tf = (0, Zf.Md)(ff);
-       return `Baf2Pane Baf2Pane${tf.charAt(0).toUpperCase()}${tf.slice(1)}`
+       const Ex = (0, Jx.Zd)(xx);
+       return `Baf2Pane Baf2Pane${Ex.charAt(0).toUpperCase()}${Ex.slice(1)}`
```

#### 221. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4272` → after: `L4273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4273) · [Before (L4272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4272)

```diff
-           return null !== (If = null !== tf && Wt(ff) ? fI[tf] : void 0) && void 0 !== If ? If : ff.opMs
+           return null !== (Hx = null !== Ex && mE(xx) ? NE[Ex] : void 0) && void 0 !== Hx ? Hx : xx.opMs
```

#### 222. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4274` → after: `L4275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4275) · [Before (L4274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4274)

```diff
-       return nf === Lf.opMs ? Lf : {
+       return Bx === vx.opMs ? vx : {
```

#### 223. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4310` → after: `L4311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4311) · [Before (L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4310)

```diff
-       } = (0, ue.B)(), nf = Math.min(Math.max(null !== If && void 0 !== If ? If : 0, 0), bf), Ef = tf && nf > 0, af = Lf("buildAFactory2Game:machineBarFuel");
+       } = (0, pr.J)(), Bx = Math.min(Math.max(null !== Hx && void 0 !== Hx ? Hx : 0, 0), Kx), ox = Ex && Bx > 0, fx = vx("buildAFactory2Game:machineBarFuel");
```

#### 224. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4324` → after: `L4325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4325) · [Before (L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4324)

```diff
-             transform: `scaleY(${nf/bf})`
+             transform: `scaleY(${Bx/Kx})`
```

#### 225. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4345` → after: `L4346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4346) · [Before (L4345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4345)

```diff
-       var tf, If, bf, ef, Lf, nf, Ef, af, df, sf, Df, zf, uf, Xf, of, Cf, wf, Uf, Jf;
+       var Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx, px, hx, Px, Zx, jx, Yx, Sx, dx, Gx;
```

#### 226. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4348` → after: `L4349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4349) · [Before (L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4348)

```diff
-         jt: Tf,
+         pH: ax,
```

#### 227. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4355` → after: `L4356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4356) · [Before (L4355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4355)

```diff
-       } = (0, ue.B)(), Bf = IE(Of, Tf), Qf = lt[rf], Yf = null !== (tf = null === Bf || void 0 === Bf ? void 0 : Bf.coupled) && void 0 !== tf && tf, Af = null !== (If = null === Bf || void 0 === Bf ? void 0 : Bf.couplerLevel) && void 0 !== If ? If : 1, Sf = bE(rf, Yf, Af, null != … [truncated]
+       } = (0, pr.J)(), Qx = zB(Rx, ax), nx = tE[ux], wx = null !== (Ex = null === Qx || void 0 === Qx ? void 0 : Qx.coupled) && void 0 !== Ex && Ex, Dx = null !== (Hx = null === Qx || void 0 === Qx ? void 0 : Qx.couplerLevel) && void 0 !== Hx ? Hx : 1, Fx = NB(ux, wx, Dx, null != … [truncated]
```

#### 228. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4358-L4359` → after: `L4359-L4360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4359-L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4359-L4360) · [Before (L4358-L4359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4358-L4359)

```diff
-         return Math.max(null !== (bf = null !== ef && void 0 !== ef ? ef : If) && void 0 !== bf ? bf : 0, ff.opMs)
-       }(Sf, null !== (uf = null === Bf || void 0 === Bf ? void 0 : Bf.burning) && void 0 !== uf ? uf : null, qf), pf = null !== (Xf = null === Bf || void 0 === Bf ? void 0 : Bf.fuelKeep) && void 0 !== Xf ? Xf : null, Ff = null === Vf ? null : Fn(rf, Vf, Bf, xf), Hf = null === Vf  … [truncated]
+         return Math.max(null !== (Kx = null !== rx && void 0 !== rx ? rx : Hx) && void 0 !== Kx ? Kx : 0, xx.opMs)
+       }(Fx, null !== (Px = null === Qx || void 0 === Qx ? void 0 : Qx.burning) && void 0 !== Px ? Px : null, Ox), ix = null !== (Zx = null === Qx || void 0 === Qx ? void 0 : Qx.fuelKeep) && void 0 !== Zx ? Zx : null, zx = null === Xx ? null : LB(ux, Xx, Qx, ex), Nx = null === Xx  … [truncated]
```

#### 229. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4371` → after: `L4372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4372) · [Before (L4371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4371)

```diff
-               children: (0, aL.jsx)(oe.c, {
+               children: (0, vv.jsx)(Pr.e, {
```

#### 230. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4375` → after: `L4376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4376) · [Before (L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4375)

```diff
-             }), (0, aL.jsx)(Ce.d, {
+             }), (0, vv.jsx)(Zr.c, {
```

#### 231. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4387` → after: `L4388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4388) · [Before (L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4387)

```diff
-               children: (0, aL.jsx)(oe.c, {
+               children: (0, vv.jsx)(Pr.e, {
```

#### 232. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4413` → after: `L4414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4414) · [Before (L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4413)

```diff
-                   children: [xf && (0, aL.jsx)(Xe.b, {
+                   children: [ex && (0, vv.jsx)(hr.c, {
```

#### 233. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4435` → after: `L4436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4436) · [Before (L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4435)

```diff
-                   children: (0, aL.jsx)(Xe.b, {
+                   children: (0, vv.jsx)(hr.c, {
```

#### 234. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4472` → after: `L4473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4473) · [Before (L4472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4472)

```diff
-             children: [(0, aL.jsx)(Xe.b, {
+             children: [(0, vv.jsx)(hr.c, {
```

#### 235. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4479` → after: `L4480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4480) · [Before (L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4479)

```diff
-             children: [(0, aL.jsx)(Xe.b, {
+             children: [(0, vv.jsx)(hr.c, {
```

#### 236. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4487` → after: `L4488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4488) · [Before (L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4487)

```diff
-             slot: Zf === Qf.fuelSlot ? Gf : null !== Zf ? Kf(Zf) : null
+             slot: Jx === nx.fuelSlot ? Mx : null !== Jx ? Ax(Jx) : null
```

#### 237. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4494` → after: `L4495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4495) · [Before (L4494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4494)

```diff
-             rates: null !== (of = null === Bf || void 0 === Bf ? void 0 : Bf.powerRates) && void 0 !== of ? of : null
+             rates: null !== (jx = null === Qx || void 0 === Qx ? void 0 : Qx.powerRates) && void 0 !== jx ? jx : null
```

#### 238. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4519-L4520` → after: `L4520-L4521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4520-L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4520-L4521) · [Before (L4519-L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4519-L4520)

```diff
-             jt: Tf,
-             taught: null !== (Cf = null === Bf || void 0 === Bf ? void 0 : Bf.taught) && void 0 !== Cf ? Cf : null
+             pH: ax,
+             taught: null !== (Yx = null === Qx || void 0 === Qx ? void 0 : Qx.taught) && void 0 !== Yx ? Yx : null
```

#### 239. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4524` → after: `L4525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4525) · [Before (L4524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4524)

```diff
-             jt: Tf,
+             pH: ax,
```

#### 240. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4526` → after: `L4527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4527) · [Before (L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4526)

```diff
-             stored: null !== jf && void 0 !== jf ? jf : 0,
+             stored: null !== qx && void 0 !== qx ? qx : 0,
```

#### 241. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4529-L4531` → after: `L4530-L4532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4530-L4532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4530-L4532) · [Before (L4529-L4531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4529-L4531)

```diff
-             jt: Tf,
-             input: null !== (wf = null === Bf || void 0 === Bf ? void 0 : Bf.input) && void 0 !== wf ? wf : null,
-             drops: null !== (Uf = null === Bf || void 0 === Bf ? void 0 : Bf.farm) && void 0 !== Uf ? Uf : null,
+             pH: ax,
+             input: null !== (Sx = null === Qx || void 0 === Qx ? void 0 : Qx.input) && void 0 !== Sx ? Sx : null,
+             drops: null !== (dx = null === Qx || void 0 === Qx ? void 0 : Qx.farm) && void 0 !== dx ? dx : null,
```

#### 242. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4536-L4537` → after: `L4537-L4538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4537-L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4537-L4538) · [Before (L4536-L4537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4536-L4537)

```diff
-             input: null !== (Jf = null === Bf || void 0 === Bf ? void 0 : Bf.input) && void 0 !== Jf ? Jf : null,
-             tier: null !== vf && void 0 !== vf ? vf : 1,
+             input: null !== (Gx = null === Qx || void 0 === Qx ? void 0 : Qx.input) && void 0 !== Gx ? Gx : null,
+             tier: null !== Ux && void 0 !== Ux ? Ux : 1,
```

#### 243. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4547` → after: `L4548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4548) · [Before (L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4547)

```diff
-         nf = [Lf.inputSlot, Lf.fuelSlot, ...null !== (ef = Lf.inputSlots) && void 0 !== ef ? ef : []].filter((ff => null !== ff));
+         Bx = [vx.inputSlot, vx.fuelSlot, ...null !== (rx = vx.inputSlots) && void 0 !== rx ? rx : []].filter((xx => null !== xx));
```

#### 244. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4551` → after: `L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4552) · [Before (L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4551)

```diff
-             jt: Lf,
+             pH: vx,
```

#### 245. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4558` → after: `L4559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4559) · [Before (L4558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4558)

```diff
-               jt: Lf,
+               pH: vx,
```

#### 246. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4574` → after: `L4575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4575) · [Before (L4574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4574)

```diff
-         jt: sf,
+         pH: Tx,
```

#### 247. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4580` → after: `L4581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4581) · [Before (L4580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4580)

```diff
-       } = (0, ue.B)(), Xf = IE(Df, sf), of = null !== (tf = null === Xf || void 0 === Xf ? void 0 : Xf.tier) && void 0 !== tf ? tf : 1, Cf = null !== (If = null === Xf || void 0 === Xf ? void 0 : Xf.taught) && void 0 !== If ? If : null, wf = Zt(cE, {
+       } = (0, pr.J)(), Zx = zB(px, Tx), jx = null !== (Ex = null === Zx || void 0 === Zx ? void 0 : Zx.tier) && void 0 !== Ex ? Ex : 1, Yx = null !== (Hx = null === Zx || void 0 === Zx ? void 0 : Zx.taught) && void 0 !== Hx ? Hx : null, Sx = kE(ro, {
```

#### 248. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4583` → after: `L4584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4584) · [Before (L4583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4583)

```diff
-       }), Uf = null !== (bf = wf.bench) && void 0 !== bf ? bf : null, Jf = null !== (ef = null === Xf || void 0 === Xf ? void 0 : Xf.status) && void 0 !== ef ? ef : null, rf = null !== (Lf = null === Xf || void 0 === Xf ? void 0 : Xf.power) && void 0 !== Lf ? Lf : null, Tf = null … [truncated]
+       }), dx = null !== (Kx = Sx.bench) && void 0 !== Kx ? Kx : null, Gx = null !== (rx = null === Zx || void 0 === Zx ? void 0 : Zx.status) && void 0 !== rx ? rx : null, ux = null !== (vx = null === Zx || void 0 === Zx ? void 0 : Zx.power) && void 0 !== vx ? vx : null, ax = null … [truncated]
```

#### 249. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4595` → after: `L4596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4596) · [Before (L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4595)

```diff
-               children: (0, aL.jsx)(oe.c, {
+               children: (0, vv.jsx)(Pr.e, {
```

#### 250. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4599` → after: `L4600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4600) · [Before (L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4599)

```diff
-             }), (null === Xf || void 0 === Xf ? void 0 : Xf.taughtName) && (0, aL.jsx)(Ce.d, {
+             }), (null === Zx || void 0 === Zx ? void 0 : Zx.taughtName) && (0, vv.jsx)(Zr.c, {
```

#### 251. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4611` → after: `L4612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4612) · [Before (L4611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4611)

```diff
-               children: (null !== (Ef = wf.inputSlots) && void 0 !== Ef ? Ef : []).map(((ff, tf) => {
+               children: (null !== (ox = Sx.inputSlots) && void 0 !== ox ? ox : []).map(((xx, Ex) => {
```

#### 252. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4621` → after: `L4622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4622) · [Before (L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4621)

```diff
-                       children: (0, aL.jsx)(oe.c, {
+                       children: (0, vv.jsx)(Pr.e, {
```

#### 253. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4628` → after: `L4629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4629) · [Before (L4628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4628)

```diff
-                     children: If ? `\xd7${If.amount}` : "\xa0"
+                     children: Hx ? `\xd7${Hx.amount}` : "\xa0"
```

#### 254. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4635` → after: `L4636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4636) · [Before (L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4635)

```diff
-               opLeftMs: null !== (af = null === Xf || void 0 === Xf ? void 0 : Xf.opLeftMs) && void 0 !== af ? af : null,
+               opLeftMs: null !== (fx = null === Zx || void 0 === Zx ? void 0 : Zx.opLeftMs) && void 0 !== fx ? fx : null,
```

#### 255. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4652` → after: `L4653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4653) · [Before (L4652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4652)

```diff
-             rates: null !== (df = null === Xf || void 0 === Xf ? void 0 : Xf.powerRates) && void 0 !== df ? df : null
+             rates: null !== (cx = null === Zx || void 0 === Zx ? void 0 : Zx.powerRates) && void 0 !== cx ? cx : null
```

#### 256. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4666` → after: `L4667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4667) · [Before (L4666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4666)

```diff
-             tier: of
+             tier: jx
```

#### 257. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4677` → after: `L4678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4678) · [Before (L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4677)

```diff
-       const If = null !== (tf = lt[cE].inputSlots) && void 0 !== tf ? tf : [];
+       const Hx = null !== (Ex = tE[ro].inputSlots) && void 0 !== Ex ? Ex : [];
```

#### 258. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4681` → after: `L4682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4682) · [Before (L4681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4681)

```diff
-             jt: If,
+             pH: Hx,
```

#### 259. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4685` → after: `L4686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4686) · [Before (L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4685)

```diff
-             jt: If,
+             pH: Hx,
```

#### 260. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4694-L4696` → after: `L4695-L4697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4695-L4697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4695-L4697) · [Before (L4694-L4696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4694-L4696)

```diff
-     var zE = If(99),
-       uE = If(1299),
-       XE = If(3658);
+     var oo = Hx(113),
+       fo = Hx(1326),
+       co = Hx(3722);
```

#### 261. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4780` → after: `L4781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4781) · [Before (L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4780)

```diff
-         of = Ef > 0 ? sf * rE / Ef : 0;
+         jx = ox > 0 ? Tx * jo / ox : 0;
```

#### 262. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4790-L4792` → after: `L4791-L4793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4791-L4793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4791-L4793) · [Before (L4790-L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4790-L4792)

```diff
-         powerPerUnit: of,
-         pelletsPerMin: of > 0 ? Xf / of * 60 : 0,
-         waterPerS: Xf * Et.l,
+         powerPerUnit: jx,
+         pelletsPerMin: jx > 0 ? Zx / jx * 60 : 0,
+         waterPerS: Zx * vE.k,
```

#### 263. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4821` → after: `L4822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4822) · [Before (L4821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4821)

```diff
-               Lf[af] = tf ? yE : mE
+               vx[fx] = Ex ? Xo : qo
```

#### 264. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4837` → after: `L4838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4838) · [Before (L4837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4837)

```diff
-       return Math.max(0, Math.min(Et.e, ff))
+       return Math.max(0, Math.min(vE.c, xx))
```

#### 265. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4846` → after: `L4847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4847) · [Before (L4846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4846)

```diff
-       const If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? lE : 1;
+       const Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? ao : 1;
```

#### 266. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4857` → after: `L4858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4858) · [Before (L4857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4857)

```diff
-       return null !== (tf = ff.baf2RxMood) && void 0 !== tf ? tf : function(ff) {
+       return null !== (Ex = xx.baf2RxMood) && void 0 !== Ex ? Ex : function(xx) {
```

#### 267. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4874` → after: `L4875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4875) · [Before (L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4874)

```diff
-         label: `${qE}rxState_tooHot`,
+         label: `${mo}rxState_tooHot`,
```

#### 268. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4876` → after: `L4877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4877) · [Before (L4876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4876)

```diff
-         fix: `${qE}rxFix_tooHot`
+         fix: `${mo}rxFix_tooHot`
```

#### 269. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4881` → after: `L4882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4882) · [Before (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4881)

```diff
-             label: `${qE}rxState_running`, tone: "good", fix: null
+             label: `${mo}rxState_running`, tone: "good", fix: null
```

#### 270. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4885` → after: `L4886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4886) · [Before (L4885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4885)

```diff
-             label: `${qE}rxState_idle`, tone: "off", fix: `${qE}rxFix_idle`
+             label: `${mo}rxState_idle`, tone: "off", fix: `${mo}rxFix_idle`
```

#### 271. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4889` → after: `L4890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4890) · [Before (L4889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4889)

```diff
-             label: `${qE}rxState_scram`, tone: "off", fix: ff.baf2RxHeat < BE ? `${qE}rxFix_scramCool` : `${qE}rxFix_scram`
+             label: `${mo}rxState_scram`, tone: "off", fix: xx.baf2RxHeat < Ro ? `${mo}rxFix_scramCool` : `${mo}rxFix_scram`
```

#### 272. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4894` → after: `L4895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4895) · [Before (L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4894)

```diff
-             label: `${qE}rxState_${tf}`, tone: "off", fix: `${qE}rxFix_${tf}`
+             label: `${mo}rxState_${Ex}`, tone: "off", fix: `${mo}rxFix_${Ex}`
```

#### 273. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4898` → after: `L4899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4899) · [Before (L4898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4898)

```diff
-             label: `${qE}rxState_melted`, tone: "bad", fix: `${qE}rxFix_melted`
+             label: `${mo}rxState_melted`, tone: "bad", fix: `${mo}rxFix_melted`
```

#### 274. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4902` → after: `L4903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4903) · [Before (L4902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4902)

```diff
-             label: `${qE}rxState_${tf}`, tone: "warn", fix: `${qE}rxFix_${tf}`
+             label: `${mo}rxState_${Ex}`, tone: "warn", fix: `${mo}rxFix_${Ex}`
```

#### 275. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4928` → after: `L4929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4929) · [Before (L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4928)

```diff
-       }), af = "cooling" === Ef && !0 === ff.baf2RxCryoOpen && !ff.baf2RxCryo, df = null !== (tf = ff.baf2RxCells) && void 0 !== tf ? tf : "", sf = ("fuel" === Ef || "cooling" === Ef && !0 === ff.baf2RxCryo) && df.length > 0 && !df.includes(String(0)), Df = af ? "Cryo" : "scram"  … [truncated]
+       }), fx = "cooling" === ox && !0 === xx.baf2RxCryoOpen && !xx.baf2RxCryo, cx = null !== (Ex = xx.baf2RxCells) && void 0 !== Ex ? Ex : "", Tx = ("fuel" === ox || "cooling" === ox && !0 === xx.baf2RxCryo) && cx.length > 0 && !cx.includes(String(0)), px = fx ? "Cryo" : "scram"  … [truncated]
```

#### 276. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4930` → after: `L4931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4931) · [Before (L4930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4930)

```diff
-         key: `${qE}rxGrow_${sf?"full":Ef}${Df}`,
+         key: `${mo}rxGrow_${Tx?"full":ox}${px}`,
```

#### 277. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4951` → after: `L4952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4952) · [Before (L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4951)

```diff
-       const bf = ff.baf2RxFuel - ff.baf2RxPu > 0 ? If : 0;
+       const Kx = xx.baf2RxFuel - xx.baf2RxPu > 0 ? Hx : 0;
```

#### 278. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4954` → after: `L4955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4955) · [Before (L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4954)

```diff
-         fullInS: bf > 0 ? Math.max(0, tf - ff.baf2RxWaste) / bf : null
+         fullInS: Kx > 0 ? Math.max(0, Ex - xx.baf2RxWaste) / Kx : null
```

#### 279. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5009` → after: `L5010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5010) · [Before (L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5009)

```diff
-       return Math.ceil(SE(tf, If, bf) * Et.l)
+       return Math.ceil(Qo(Ex, Hx, Kx) * vE.k)
```

#### 280. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5023` → after: `L5024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5024) · [Before (L5023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5023)

```diff
-       if (tf < 1e6) return `${tf<1e5?(Math.floor(tf/100)/10).toFixed(1):Math.floor(tf/1e3)}k`;
+       if (Ex < 1e6) return `${Ex<1e5?(Math.floor(Ex/100)/10).toFixed(1):Math.floor(Ex/1e3)}k`;
```

#### 281. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5025` → after: `L5026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5026) · [Before (L5025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5025)

```diff
-       return `${If<10?(Math.floor(100*If)/100).toFixed(2):If<100?(Math.floor(10*If)/10).toFixed(1):Math.floor(If)}M`
+       return `${Hx<10?(Math.floor(100*Hx)/100).toFixed(2):Hx<100?(Math.floor(10*Hx)/10).toFixed(1):Math.floor(Hx)}M`
```

#### 282. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5028` → after: `L5029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5029) · [Before (L5028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5028)

```diff
-     function sa(ff) {
+     function of(xx) {
```

#### 283. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5041` → after: `L5042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5042) · [Before (L5041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5041)

```diff
-       ua = [`${za}colNorth`, `${za}colEast`, `${za}colSouth`, `${za}colWest`];
+       pf = [`${Tf}colNorth`, `${Tf}colEast`, `${Tf}colSouth`, `${Tf}colWest`];
```

#### 284. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5047` → after: `L5048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5048) · [Before (L5047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5047)

```diff
-         if (tf < 60) return `${tf}s`;
+         if (Ex < 60) return `${Ex}s`;
```

#### 285. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5049` → after: `L5050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5050) · [Before (L5049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5049)

```diff
-         return 0 === If ? tf / 60 + "m" : `${Math.floor(tf/60)}m ${If}s`
+         return 0 === Hx ? Ex / 60 + "m" : `${Math.floor(Ex/60)}m ${Hx}s`
```

#### 286. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5052` → after: `L5053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5053) · [Before (L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5052)

```diff
-         return tf > 0 ? HI.NOVA_FOCUS / tf : 1 / 0
+         return Ex > 0 ? zH.NOVA_FOCUS / Ex : 1 / 0
```

#### 287. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5058` → after: `L5059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5059) · [Before (L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5058)

```diff
-       return tf < 1e3 ? Math.round(ff).toLocaleString("en-US") : tf < 1e6 ? `${tf<1e5?(ff/1e3).toFixed(1).replace(/\.0$/,""):Math.round(ff/1e3)}k` : `${(ff/1e6).toFixed(tf<1e7?2:1).replace(/\.?0+$/,"")}M`
+       return Ex < 1e3 ? Math.round(xx).toLocaleString("en-US") : Ex < 1e6 ? `${Ex<1e5?(xx/1e3).toFixed(1).replace(/\.0$/,""):Math.round(xx/1e3)}k` : `${(xx/1e6).toFixed(Ex<1e7?2:1).replace(/\.?0+$/,"")}M`
```

#### 288. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5087` → after: `L5088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5088) · [Before (L5087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5087)

```diff
-           key: `${za}lookColNoLasers`
+           key: `${Tf}lookColNoLasers`
```

#### 289. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5090` → after: `L5091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5091) · [Before (L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5090)

```diff
-           key: `${za}lookColOff_blocked`
+           key: `${Tf}lookColOff_blocked`
```

#### 290. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5093` → after: `L5094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5094) · [Before (L5093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5093)

```diff
-           key: `${za}lookColOff_${tf.state}`
+           key: `${Tf}lookColOff_${Ex.state}`
```

#### 291. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5096` → after: `L5097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5097) · [Before (L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5096)

```diff
-           key: `${za}lookColLasersSome`,
+           key: `${Tf}lookColLasersSome`,
```

#### 292. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5104` → after: `L5105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5105) · [Before (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5104)

```diff
-           key: `${za}lookColLasersSpots`,
+           key: `${Tf}lookColLasersSpots`,
```

#### 293. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5111` → after: `L5112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5112) · [Before (L5111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5111)

```diff
-           key: `${za}lookColLasers`,
+           key: `${Tf}lookColLasers`,
```

#### 294. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5123` → after: `L5124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5124) · [Before (L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5123)

```diff
-           if (ff && ff.Od === HI.LASER_D && If.lasers[ff.dir]) return {
+           if (xx && xx.aB === zH.LASER_D && Hx.lasers[xx.dir]) return {
```

#### 295. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5131` → after: `L5132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5132) · [Before (L5131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5131)

```diff
-         key: `${za}lookLaserNoCollider`
+         key: `${Tf}lookLaserNoCollider`
```

#### 296. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5138` → after: `L5139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5139) · [Before (L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5138)

```diff
-         key: Lf.on ? `${za}lookLaserFiring` : `${za}lookLaserReady`
+         key: vx.on ? `${Tf}lookLaserFiring` : `${Tf}lookLaserReady`
```

#### 297. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5140` → after: `L5141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5141) · [Before (L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5140)

```diff
-         key: `${za}lookLaserBlocked`
+         key: `${Tf}lookLaserBlocked`
```

#### 298. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5142` → after: `L5143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5143) · [Before (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5142)

```diff
-         key: `${za}lookLaserClosed`
+         key: `${Tf}lookLaserClosed`
```

#### 299. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5152-L5156` → after: `L5153-L5157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5153-L5157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5153-L5157) · [Before (L5152-L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5152-L5156)

```diff
-       firing: `${za}colSlotFiring`,
-       ready: `${za}colSlotReady`,
-       blocked: `${za}colSlotBlocked`,
-       empty: `${za}colSlotEmpty`,
-       closed: `${za}colSlotClosed`
+       firing: `${Tf}colSlotFiring`,
+       ready: `${Tf}colSlotReady`,
+       blocked: `${Tf}colSlotBlocked`,
+       empty: `${Tf}colSlotEmpty`,
+       closed: `${Tf}colSlotClosed`
```

#### 300. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5171` → after: `L5172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5172) · [Before (L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5171)

```diff
-           key: `${za}colSlotClear`
+           key: `${Tf}colSlotClear`
```

#### 301. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5173` → after: `L5174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5174) · [Before (L5173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5173)

```diff
-           key: `${za}colSlotAdd`,
+           key: `${Tf}colSlotAdd`,
```

#### 302. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5182` → after: `L5183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5183) · [Before (L5182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5182)

```diff
-             key: "blocked" !== ff || Lf[tf] ? Ua[ff] : `${za}colSlotGap`,
+             key: "blocked" !== xx || vx[Ex] ? Yf[xx] : `${Tf}colSlotGap`,
```

#### 303. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5197` → after: `L5198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5198) · [Before (L5197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5197)

```diff
-         baf2RxHeat: null !== (tf = ff.baf2ColRxHeat) && void 0 !== tf ? tf : 0
+         baf2RxHeat: null !== (Ex = xx.baf2ColRxHeat) && void 0 !== Ex ? Ex : 0
```

#### 304. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5209` → after: `L5210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5210) · [Before (L5209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5209)

```diff
-         key: `${za}colSubSome`,
+         key: `${Tf}colSubSome`,
```

#### 305. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5215` → after: `L5216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5216) · [Before (L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5215)

```diff
-         key: `${za}colSubSpots`,
+         key: `${Tf}colSubSpots`,
```

#### 306. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5221` → after: `L5222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5222) · [Before (L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5221)

```diff
-         key: `${za}colSub`,
+         key: `${Tf}colSub`,
```

#### 307. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5231` → after: `L5232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5232) · [Before (L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5231)

```diff
-         key: `${za}colState_noPowerIdle`
+         key: `${Tf}colState_noPowerIdle`
```

#### 308. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5234` → after: `L5235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5235) · [Before (L5234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5234)

```diff
-         key: `${za}colState_noPowerReactor`,
+         key: `${Tf}colState_noPowerReactor`,
```

#### 309. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5240` → after: `L5241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5241) · [Before (L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5240)

```diff
-         key: `${za}colState_${ff.baf2ColState}`
+         key: `${Tf}colState_${xx.baf2ColState}`
```

#### 310. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5245` → after: `L5246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5246) · [Before (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5245)

```diff
-         key: `${za}colState_noInput`,
+         key: `${Tf}colState_noInput`,
```

#### 311. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5251` → after: `L5252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5252) · [Before (L5251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5251)

```diff
-         key: `${za}colState_noStarAlloy`,
+         key: `${Tf}colState_noStarAlloy`,
```

#### 312. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5256` → after: `L5257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5257) · [Before (L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5256)

```diff
-         key: `${za}colState_noGlowDust`,
+         key: `${Tf}colState_noGlowDust`,
```

#### 313. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5261` → after: `L5262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5262) · [Before (L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5261)

```diff
-         key: `${za}colState_running`
+         key: `${Tf}colState_running`
```

#### 314. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5266` → after: `L5267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5267) · [Before (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5266)

```diff
-       return ff.baf2ColP < 0 ? `${za}colNext` : function(ff) {
+       return xx.baf2ColP < 0 ? `${Tf}colNext` : function(xx) {
```

#### 315. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5269` → after: `L5270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5270) · [Before (L5269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5269)

```diff
-       }(ff) ? `${za}colStalled` : null === Ka(ff) ? `${za}colMaking` : `${za}colNovaIn`
+       }(xx) ? `${Tf}colStalled` : null === Rf(xx) ? `${Tf}colMaking` : `${Tf}colNovaIn`
```

#### 316. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5275` → after: `L5276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5276) · [Before (L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5275)

```diff
-       return tf > 0 ? Math.max(0, HI.NOVA_FOCUS - ff.baf2ColP) / tf : null
+       return Ex > 0 ? Math.max(0, zH.NOVA_FOCUS - xx.baf2ColP) / Ex : null
```

#### 317. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5343` → after: `L5344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5344) · [Before (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5343)

```diff
-       for (const [ef, Lf] of Object.entries(null !== (bf = tf.keys) && void 0 !== bf ? bf : {})) {
+       for (const [rx, vx] of Object.entries(null !== (Kx = Ex.keys) && void 0 !== Kx ? Kx : {})) {
```

#### 318. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5354` → after: `L5355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5355) · [Before (L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5354)

```diff
-       return ff(`${Pa}colFocusTip`, {
+       return xx(`${qf}colFocusTip`, {
```

#### 319. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5393` → after: `L5394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5394) · [Before (L5393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5393)

```diff
-             bf = ff + tf > 0 ? 100 * (ma + 1) / ya : 100 * (ma - (Ef - 1)) / ya,
+             Kx = xx + Ex > 0 ? 100 * (Vf + 1) / gf : 100 * (Vf - (ox - 1)) / gf,
```

#### 320. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5397-L5400` → after: `L5398-L5401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5398-L5401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5398-L5401) · [Before (L5397-L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5397-L5400)

```diff
-               left: `${bf}%`,
-               width: `${If}%`,
-               top: `${ef}%`,
-               height: `${Lf}%`
+               left: `${Kx}%`,
+               width: `${Hx}%`,
+               top: `${rx}%`,
+               height: `${vx}%`
```

#### 321. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5402-L5405` → after: `L5403-L5406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5403-L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5403-L5406) · [Before (L5402-L5405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5402-L5405)

```diff
-               top: `${bf}%`,
-               height: `${If}%`,
-               left: `${ef}%`,
-               width: `${Lf}%`
+               top: `${Kx}%`,
+               height: `${Hx}%`,
+               left: `${rx}%`,
+               width: `${vx}%`
```

#### 322. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5412` → after: `L5413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5413) · [Before (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5412)

```diff
-           }, `beam${uf}`))
+           }, `beam${Px}`))
```

#### 323. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5418` → after: `L5419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5419) · [Before (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5418)

```diff
-         }, `spot${uf}`))
+         }, `spot${Px}`))
```

#### 324. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5423` → after: `L5424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5424) · [Before (L5423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5423)

```diff
-         for (const bf of wa(null !== (df = tf.baf2ColGaps) && void 0 !== df ? df : 0, uf)) {
+         for (const Kx of jf(null !== (cx = Ex.baf2ColGaps) && void 0 !== cx ? cx : 0, Px)) {
```

#### 325. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5428` → after: `L5429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5429) · [Before (L5428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5428)

```diff
-           }, `gap${uf},${bf}`))
+           }, `gap${Px},${Kx}`))
```

#### 326. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5431` → after: `L5432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5432) · [Before (L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5431)

```diff
-       for (const [uf, , Xf] of null !== (sf = null === If || void 0 === If ? void 0 : If.blockers) && void 0 !== sf ? sf : []) {
+       for (const [Px, , Zx] of null !== (Tx = null === Hx || void 0 === Hx ? void 0 : Hx.blockers) && void 0 !== Tx ? Tx : []) {
```

#### 327. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5433-L5434` → after: `L5434-L5435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5434-L5435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5434-L5435) · [Before (L5433-L5434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5433-L5434)

```diff
-         const ff = uf - (null !== (Df = null === If || void 0 === If ? void 0 : If.focus[0]) && void 0 !== Df ? Df : 0),
-           tf = Xf - (null !== (zf = null === If || void 0 === If ? void 0 : If.focus[2]) && void 0 !== zf ? zf : 0);
+         const xx = Px - (null !== (px = null === Hx || void 0 === Hx ? void 0 : Hx.focus[0]) && void 0 !== px ? px : 0),
+           Ex = Zx - (null !== (hx = null === Hx || void 0 === Hx ? void 0 : Hx.focus[2]) && void 0 !== hx ? hx : 0);
```

#### 328. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5438` → after: `L5439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5439) · [Before (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5438)

```diff
-         }, `block${ff},${tf}`))
+         }, `block${xx},${Ex}`))
```

#### 329. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5455` → after: `L5456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5456) · [Before (L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5455)

```diff
-       } = (0, ue.B)(), bf = Dt(tf.baf2ColLive).filter(Boolean).length;
+       } = (0, pr.J)(), Kx = cE(Ex.baf2ColLive).filter(Boolean).length;
```

#### 330. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5461` → after: `L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5462) · [Before (L5461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5461)

```diff
-           children: If(`${Pa}colLadder`)
+           children: Hx(`${qf}colLadder`)
```

#### 331. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5467` → after: `L5468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5468) · [Before (L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5467)

```diff
-             children: If(`${Pa}colLadderChip`, {
+             children: Hx(`${qf}colLadderChip`, {
```

#### 332. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5485` → after: `L5486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5486) · [Before (L5485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5485)

```diff
-       } = (0, ue.B)(), nf = Math.min(If, bf);
+       } = (0, pr.J)(), Bx = Math.min(Hx, Kx);
```

#### 333. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5494` → after: `L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5495) · [Before (L5494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5494)

```diff
-           children: Lf(`${Pa}colOutOf`, {
+           children: vx(`${qf}colOutOf`, {
```

#### 334. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5507` → after: `L5508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5508) · [Before (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5507)

```diff
-           children: Lf(`${Pa}colIntakeHeld`, {
+           children: vx(`${qf}colIntakeHeld`, {
```

#### 335. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5521` → after: `L5522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5522) · [Before (L5521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5521)

```diff
-       } = (0, ue.B)();
+       } = (0, pr.J)();
```

#### 336. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5526` → after: `L5527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5527) · [Before (L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5526)

```diff
-           children: (0, aL.jsx)(oe.c, {
+           children: (0, vv.jsx)(Pr.e, {
```

#### 337. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5556` → after: `L5557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5557) · [Before (L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5556)

```diff
-       } = (0, ue.B)(), af = wn(), {
+       } = (0, pr.J)(), fx = ZB(), {
```

#### 338. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5572-L5573` → after: `L5573-L5574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5573-L5574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5573-L5574) · [Before (L5572-L5573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5572-L5573)

```diff
-         of = null !== (tf = null === df || void 0 === df ? void 0 : df.baf2ColP) && void 0 !== tf ? tf : -1;
-       of < Xf.current.p && Xf.current.n++, Xf.current.p = of;
+         jx = null !== (Ex = null === cx || void 0 === cx ? void 0 : cx.baf2ColP) && void 0 !== Ex ? Ex : -1;
+       jx < Zx.current.p && Zx.current.n++, Zx.current.p = jx;
```

#### 339. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5577` → after: `L5578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5578) · [Before (L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5577)

```diff
-             key: `${za}colBeltItIn`,
+             key: `${Tf}colBeltItIn`,
```

#### 340. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5603` → after: `L5604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5604) · [Before (L5603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5603)

```diff
-       Cf.current = rf.draw > 0 ? rf : null;
+       Yx.current = ux.draw > 0 ? ux : null;
```

#### 341. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5606` → after: `L5607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5607) · [Before (L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5606)

```diff
-         kf = null !== Df && void 0 !== Df ? Df : df.baf2ColHold,
+         tx = null !== px && void 0 !== px ? px : cx.baf2ColHold,
```

#### 342. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5609` → after: `L5610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5610) · [Before (L5609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5609)

```diff
-           return "idle" === ff.baf2ColRxState ? null : null !== (tf = null === (If = ra(ff)) || void 0 === If ? void 0 : If.fix) && void 0 !== tf ? tf : null
+           return "idle" === xx.baf2ColRxState ? null : null !== (Ex = null === (Hx = df(xx)) || void 0 === Hx ? void 0 : Hx.fix) && void 0 !== Ex ? Ex : null
```

#### 343. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5615` → after: `L5616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5616) · [Before (L5615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5615)

```diff
-           const bf = null !== (tf = ff.baf2ColSentHeld) && void 0 !== tf ? tf : null;
+           const Kx = null !== (Ex = xx.baf2ColSentHeld) && void 0 !== Ex ? Ex : null;
```

#### 344. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5617` → after: `L5618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5618) · [Before (L5617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5617)

```diff
-             key: null === bf ? `${za}colNovaSentToMachine` : `${za}colNovaSentTo`,
+             key: null === Kx ? `${Tf}colNovaSentToMachine` : `${Tf}colNovaSentTo`,
```

#### 345. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5622` → after: `L5623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5623) · [Before (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5622)

```diff
-         Bf = Jf ? Ef(`${Pa}colFocusOf`, {
+         Qx = Gx ? ox(`${qf}colFocusOf`, {
```

#### 346. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5626` → after: `L5627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5627) · [Before (L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5626)

```diff
-       return (0, aL.jsx)(en.e, {
+       return (0, vv.jsx)(EB.b, {
```

#### 347. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5641` → after: `L5642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5642) · [Before (L5641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5641)

```diff
-                 children: (0, aL.jsx)(oe.c, {
+                 children: (0, vv.jsx)(Pr.e, {
```

#### 348. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5653` → after: `L5654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5654) · [Before (L5653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5653)

```diff
-             }), (0, aL.jsx)(Ln.o, {
+             }), (0, vv.jsx)(HB.k, {
```

#### 349. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5680` → after: `L5681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5681) · [Before (L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5680)

```diff
-                     }), " ", Ef(`${Pa}colFocusPerS`)]
+                     }), " ", ox(`${qf}colFocusPerS`)]
```

#### 350. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5685` → after: `L5686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5686) · [Before (L5685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5685)

```diff
-                     children: [(0, aL.jsx)(Xe.b, {
+                     children: [(0, vv.jsx)(hr.c, {
```

#### 351. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5687` → after: `L5688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5688) · [Before (L5687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5687)

```diff
-                     }), Tf ? Ef(`${Pa}colDrawOf`, {
+                     }), ax ? ox(`${qf}colDrawOf`, {
```

#### 352. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5690` → after: `L5691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5691) · [Before (L5690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5690)

```diff
-                     }) : Ef(`${Pa}colPowerPerS`, {
+                     }) : ox(`${qf}colPowerPerS`, {
```

#### 353. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5713` → after: `L5714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5714) · [Before (L5713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5713)

```diff
-                   amount: String(null !== (If = lf.held) && void 0 !== If ? If : 0)
+                   amount: String(null !== (Hx = bx.held) && void 0 !== Hx ? Hx : 0)
```

#### 354. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5733` → after: `L5734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5734) · [Before (L5733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5733)

```diff
-                     children: Ef(`${Pa}colNovaHeld`, {
+                     children: ox(`${qf}colNovaHeld`, {
```

#### 355. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5737` → after: `L5738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5738) · [Before (L5737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5737)

```diff
-                   }), Uf && (0, aL.jsx)(Ln.q, {
+                   }), dx && (0, vv.jsx)(HB.m, {
```

#### 356. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5746` → after: `L5747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5747) · [Before (L5746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5746)

```diff
-                     children: Ef(`${Pa}colTake`)
+                     children: ox(`${qf}colTake`)
```

#### 357. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5768` → after: `L5769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5769) · [Before (L5768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5768)

```diff
-                     children: Ef(`${Pa}colHold`)
+                     children: ox(`${qf}colHold`)
```

#### 358. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5770` → after: `L5771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5771) · [Before (L5770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5770)

```diff
-                     children: Ef(`${Pa}colHoldNote`)
+                     children: ox(`${qf}colHoldNote`)
```

#### 359. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5781` → after: `L5782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5782) · [Before (L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5781)

```diff
-                 children: Ja(df.baf2ColLasers, df.baf2ColSpots, df.baf2ColLive, rf.beamsOn, null !== (ef = df.baf2ColGaps) && void 0 !== ef ? ef : 0).map((ff => (0, aL.jsxs)("li", {
+                 children: Sf(cx.baf2ColLasers, cx.baf2ColSpots, cx.baf2ColLive, ux.beamsOn, null !== (rx = cx.baf2ColGaps) && void 0 !== rx ? rx : 0).map((xx => (0, vv.jsxs)("li", {
```

#### 360. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5820` → after: `L5821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5821) · [Before (L5820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5820)

```diff
-         return `Island ${tf+1}`
+         return `Island ${Ex+1}`
```

#### 361. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5826` → after: `L5827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5827) · [Before (L5826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5826)

```diff
-         return `${ga}islandsBlocked${ff[0].toUpperCase()}${ff.slice(1)}`
+         return `${Of}islandsBlocked${xx[0].toUpperCase()}${xx.slice(1)}`
```

#### 362. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5853` → after: `L5854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5854) · [Before (L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5853)

```diff
-     const dd = Te.e + 15e3;
+     const Bc = Gr.c + 15e3;
```

#### 363. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5860` → after: `L5861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5861) · [Before (L5860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5860)

```diff
-       return void 0 !== ff && If - ff.atMs < Te.e && tf.baf2IslandName === ff.from
+       return void 0 !== xx && Hx - xx.atMs < Gr.c && Ex.baf2IslandName === xx.from
```

#### 364. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5868` → after: `L5869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5869) · [Before (L5868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5868)

```diff
-       return `\0${ff}\0`
+       return `\0${xx}\0`
```

#### 365. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5886-L5889` → after: `L5887-L5890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5887-L5890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5887-L5890) · [Before (L5886-L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5886-L5889)

```diff
-       removed: `${ga}islandsCoopRemoved`,
-       deleted: `${ga}islandsCoopDeleted`,
-       notReady: `${ga}islandsCoopNotReady`,
-       gone: `${ga}islandsCoopGone`
+       removed: `${Of}islandsCoopRemoved`,
+       deleted: `${Of}islandsCoopDeleted`,
+       notReady: `${Of}islandsCoopNotReady`,
+       gone: `${Of}islandsCoopGone`
```

#### 366. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5928` → after: `L5929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5929) · [Before (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5928)

```diff
-           key: `${ga}islandsCoopKeepOwn`
+           key: `${Of}islandsCoopKeepOwn`
```

#### 367. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5933` → after: `L5934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5934) · [Before (L5933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5933)

```diff
-         of = {
+         jx = {
```

#### 368. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5942` → after: `L5943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5943) · [Before (L5942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5942)

```diff
-         ...of,
+         ...jx,
```

#### 369. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5953` → after: `L5954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5954) · [Before (L5953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5953)

```diff
-           key: `${ga}islandsCoopOwnLost`
+           key: `${Of}islandsCoopOwnLost`
```

#### 370. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5956` → after: `L5957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5957) · [Before (L5956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5956)

```diff
-           key: `${ga}islandsCoopDeleteMembers`
+           key: `${Of}islandsCoopDeleteMembers`
```

#### 371. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5958` → after: `L5959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5959) · [Before (L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5958)

```diff
-           key: `${ga}islandsCoopKeepOwn`
+           key: `${Of}islandsCoopKeepOwn`
```

#### 372. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5960` → after: `L5961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5961) · [Before (L5960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5960)

```diff
-           ...of,
+           ...jx,
```

#### 373. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5978` → after: `L5979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5979) · [Before (L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5978)

```diff
-         key: `${ga}islandsCoopDeleteMembers`
+         key: `${Of}islandsCoopDeleteMembers`
```

#### 374. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5980` → after: `L5981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5981) · [Before (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5980)

```diff
-         key: `${ga}islandsCoopKeepOwn`
+         key: `${Of}islandsCoopKeepOwn`
```

#### 375. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5982` → after: `L5983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5983) · [Before (L5982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5982)

```diff
-         key: null !== (Uf = af.baf2CoopLeft) && void 0 !== Uf && Uf.length ? `${ga}islandsCoopManageThereClaim` : `${ga}islandsCoopManageThere`
+         key: null !== (dx = fx.baf2CoopLeft) && void 0 !== dx && dx.length ? `${Of}islandsCoopManageThereClaim` : `${Of}islandsCoopManageThere`
```

#### 376. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6014` → after: `L6015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6015) · [Before (L6014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6014)

```diff
-       return void 0 !== ff && tf < ff.answer && If - ff.atMs < Te.e
+       return void 0 !== xx && Ex < xx.answer && Hx - xx.atMs < Gr.c
```

#### 377. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6066` → after: `L6067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6067) · [Before (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6066)

```diff
-           If((ff => (null === ff || void 0 === ff ? void 0 : ff.marginTop) === (null === Ef || void 0 === Ef ? void 0 : Ef.marginTop) && (null === ff || void 0 === ff ? void 0 : ff.maxHeight) === (null === Ef || void 0 === Ef ? void 0 : Ef.maxHeight) ? ff : Ef))
+           Hx((xx => (null === xx || void 0 === xx ? void 0 : xx.marginTop) === (null === ox || void 0 === ox ? void 0 : ox.marginTop) && (null === xx || void 0 === xx ? void 0 : xx.maxHeight) === (null === ox || void 0 === ox ? void 0 : ox.maxHeight) ? xx : ox))
```

#### 378. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6109` → after: `L6110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6110) · [Before (L6109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6109)

```diff
-       } = Cf(tf), Lf = uf(tf, Xf), nf = If(`${rd}${Lf.key}`, {
+       } = Yx(Ex), vx = Px(Ex, Zx), Bx = Hx(`${dc}${vx.key}`, {
```

#### 379. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6111` → after: `L6112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6112) · [Before (L6111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6111)

```diff
-         name: If(`${rd}${wf(tf).nameKey}`)
+         name: Hx(`${dc}${Sx(Ex).nameKey}`)
```

#### 380. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6148` → after: `L6149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6149) · [Before (L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6148)

```diff
-         } = (0, ue.B)(),
+         } = (0, pr.J)(),
```

#### 381. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6167` → after: `L6168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6168) · [Before (L6167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6167)

```diff
-         of = tf.baf2TransferIsland,
+         jx = Ex.baf2TransferIsland,
```

#### 382. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6169` → after: `L6170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6170) · [Before (L6169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6169)

```diff
-       return (0, aL.jsx)(en.e, {
+       return (0, vv.jsx)(EB.b, {
```

#### 383. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6185-L6188` → after: `L6186-L6189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6186-L6189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6186-L6189) · [Before (L6185-L6188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6185-L6188)

```diff
-                 children: void 0 === Cf ? zd(Ef, `${Vd}islandsTransferOwn`, {
-                   island: of
-                 }) : zd(Ef, `${Vd}islandsTransfer`, {
-                   island: of,
+                 children: void 0 === Yx ? Tc(ox, `${Dc}islandsTransferOwn`, {
+                   island: jx
+                 }) : Tc(ox, `${Dc}islandsTransfer`, {
+                   island: jx,
```

#### 384. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6192` → after: `L6193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6193) · [Before (L6192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6192)

```diff
-                 children: Xf ? Ef(`${Vd}islandsTransferNow`) : Ef(`${Vd}islandsTransferIn`, {
+                 children: Zx ? ox(`${Dc}islandsTransferNow`) : ox(`${Dc}islandsTransferIn`, {
```

#### 385. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6196-L6197` → after: `L6197-L6198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6197-L6198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6197-L6198) · [Before (L6196-L6197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6196-L6197)

```diff
-             }), (0, aL.jsx)(Ln.o, {
-               ariaLabel: Ef(`${Vd}islandsClose`),
+             }), (0, vv.jsx)(HB.k, {
+               ariaLabel: ox(`${Dc}islandsClose`),
```

#### 386. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6204` → after: `L6205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6205) · [Before (L6204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6204)

```diff
-               children: Ef(`${Vd}islandsTransferNote`)
+               children: ox(`${Dc}islandsTransferNote`)
```

#### 387. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6207` → after: `L6208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6208) · [Before (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6207)

```diff
-               children: (0, aL.jsx)(Ln.i, {
+               children: (0, vv.jsx)(HB.f, {
```

#### 388. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6213` → after: `L6214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6214) · [Before (L6213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6213)

```diff
-                 children: Ef(`${Vd}islandsTransferStay`)
+                 children: ox(`${Dc}islandsTransferStay`)
```

#### 389. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6220-L6221` → after: `L6221-L6222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6221-L6222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6221-L6222) · [Before (L6220-L6221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6220-L6221)

```diff
-     var Rd = If(1761),
-       Pd = If(1312),
+     var Xc = Hx(1766),
+       qc = Hx(1333),
```

#### 390. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6231` → after: `L6232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6232) · [Before (L6231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6231)

```diff
-       return void 0 === tf ? If : "string" === typeof tf ? tf : Array.isArray(tf) ? tf.map((tf => "string" === typeof tf ? tf : "translationKey" in tf ? ff(tf.translationKey) : "")).join("") : ff(tf.translationKey)
+       return void 0 === Ex ? Hx : "string" === typeof Ex ? Ex : Array.isArray(Ex) ? Ex.map((Ex => "string" === typeof Ex ? Ex : "translationKey" in Ex ? xx(Ex.translationKey) : "")).join("") : xx(Ex.translationKey)
```

#### 391. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6236` → after: `L6237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6237) · [Before (L6236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6236)

```diff
-       for (const [If, bf] of Object.entries(null !== ff && void 0 !== ff ? ff : {})) tf[If] = bf < 0 ? LL(bf) : bf.toLocaleString("en-US");
+       for (const [Hx, Kx] of Object.entries(null !== xx && void 0 !== xx ? xx : {})) Ex[Hx] = Kx < 0 ? Hv(Kx) : Kx.toLocaleString("en-US");
```

#### 392. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6243-L6244` → after: `L6244-L6245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6244-L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6244-L6245) · [Before (L6243-L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6243-L6244)

```diff
-         use: ff(`${hd}lookUse_${If}`),
-         Use: ff(`${hd}lookUseStart_${If}`)
+         use: xx(`${Ic}lookUse_${Hx}`),
+         Use: xx(`${Ic}lookUseStart_${Hx}`)
```

#### 393. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6254` → after: `L6255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6255) · [Before (L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6254)

```diff
-         children: (0, aL.jsx)(oe.c, {
+         children: (0, vv.jsx)(Pr.e, {
```

#### 394. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6272` → after: `L6273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6273) · [Before (L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6272)

```diff
-           "aria-label": `${tf}: ${bf}`,
+           "aria-label": `${Ex}: ${Kx}`,
```

#### 395. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6279` → after: `L6280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6280) · [Before (L6279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6279)

```diff
-               width: `${If}%`
+               width: `${Hx}%`
```

#### 396. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6306` → after: `L6307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6307) · [Before (L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6306)

```diff
-               children: ef ? `\u2713${bf}` : `${If}/${bf}`
+               children: rx ? `\u2713${Kx}` : `${Hx}/${Kx}`
```

#### 397. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6322` → after: `L6323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6323) · [Before (L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6322)

```diff
-       return ff(`${hd}${If}`, {
+       return xx(`${Ic}${Hx}`, {
```

#### 398. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6324` → after: `L6325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6325) · [Before (L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6324)

```diff
-         name: ff(`${hd}${wf(tf).nameKey}`)
+         name: xx(`${Ic}${Sx(Ex).nameKey}`)
```

#### 399. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6337` → after: `L6338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6338) · [Before (L6337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6337)

```diff
-         "aria-label": If(`${hd}questCoreLabel`, {
+         "aria-label": Hx(`${Ic}questCoreLabel`, {
```

#### 400. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6346` → after: `L6347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6347) · [Before (L6346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6346)

```diff
-           children: If(`${hd}questCore`, {
+           children: Hx(`${Ic}questCore`, {
```

#### 401. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6354` → after: `L6355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6355) · [Before (L6354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6354)

```diff
-               width: `${Lf}%`
+               width: `${vx}%`
```

#### 402. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6370` → after: `L6371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6371) · [Before (L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6370)

```diff
-         "aria-label": If(`${hd}questStepsProgress`, {
+         "aria-label": Hx(`${Ic}questStepsProgress`, {
```

#### 403. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6401` → after: `L6402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6402) · [Before (L6401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6401)

```diff
-       } = (0, Ee.m)(["isTouchScreen"]), nf = tf.item ? function(ff, tf, If) {
+       } = (0, rr.j)(["isTouchScreen"]), Bx = Ex.item ? function(xx, Ex, Hx) {
```

#### 404. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6405-L6406` → after: `L6406-L6407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6406-L6407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6406-L6407) · [Before (L6405-L6406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6405-L6406)

```diff
-         return tf.length < 2 ? null !== (If = tf[0]) && void 0 !== If ? If : "" : ff(`${hd}listAnd`, {
-           rest: tf.slice(0, -1).join(ff(`${hd}listComma`)),
+         return Ex.length < 2 ? null !== (Hx = Ex[0]) && void 0 !== Hx ? Hx : "" : xx(`${Ic}listAnd`, {
+           rest: Ex.slice(0, -1).join(xx(`${Ic}listComma`)),
```

#### 405. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6409` → after: `L6410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6410) · [Before (L6409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6409)

```diff
-       }(bf, [Ef, ...af]), Df = bf(`${hd}${tf.key}`, {
+       }(Kx, [ox, ...fx]), px = Kx(`${Ic}${Ex.key}`, {
```

#### 406. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6445` → after: `L6446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6446) · [Before (L6445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6445)

```diff
-             progress: `${tf.amount.toLocaleString("en-US")}/${tf.total.toLocaleString("en-US")}`
+             progress: `${Ex.amount.toLocaleString("en-US")}/${Ex.total.toLocaleString("en-US")}`
```

#### 407. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6459-L6461` → after: `L6460-L6462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6460-L6462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6460-L6462) · [Before (L6459-L6461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6459-L6461)

```diff
-         on: `${tc}tutorialButtonOn`,
-         hud: `${tc}tutorialButtonHud`,
-         off: `${tc}tutorialButtonOff`
+         on: `${Nc}tutorialButtonOn`,
+         hud: `${Nc}tutorialButtonHud`,
+         off: `${Nc}tutorialButtonOff`
```

#### 408. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6464-L6466` → after: `L6465-L6467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6465-L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6465-L6467) · [Before (L6464-L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6464-L6466)

```diff
-         on: `${tc}tutorialPickedOn`,
-         hud: `${tc}tutorialPickedHud`,
-         off: `${tc}tutorialPickedOff`
+         on: `${Nc}tutorialPickedOn`,
+         hud: `${Nc}tutorialPickedHud`,
+         off: `${Nc}tutorialPickedOff`
```

#### 409. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6481` → after: `L6482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6482) · [Before (L6481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6481)

```diff
-           baf2ToastText: [(0, Zf.ud)({
+           baf2ToastText: [(0, Jx.Hd)({
```

#### 410. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6483` → after: `L6484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6484) · [Before (L6483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6483)

```diff
-           }, Zf.z.whiteUiText)],
+           }, Jx.A.whiteUiText)],
```

#### 411. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6492` → after: `L6493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6493) · [Before (L6492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6492)

```diff
-       return ff(`${hd}${If}`, Gd(bf))
+       return xx(`${Ic}${Hx}`, Uc(Kx))
```

#### 412. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6507` → after: `L6508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6508) · [Before (L6507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6507)

```diff
-         children: If(`${hd}${tf}`)
+         children: Hx(`${Ic}${Ex}`)
```

#### 413. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6522` → after: `L6523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6523) · [Before (L6522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6522)

```diff
-           children: If(`${hd}currentQuest`)
+           children: Hx(`${Ic}currentQuest`)
```

#### 414. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6541` → after: `L6542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6542) · [Before (L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6541)

```diff
-           children: [If(`${hd}questReward`), (0, aL.jsx)(xd, {
+           children: [Hx(`${Ic}questReward`), (0, vv.jsx)(Mc, {
```

#### 415. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6583` → after: `L6584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6584) · [Before (L6583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6583)

```diff
-         Lf = bf(`${hd}questBookChapterProgress`, {
+         vx = Kx(`${Ic}questBookChapterProgress`, {
```

#### 416. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6599` → after: `L6600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6600) · [Before (L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6599)

```diff
-               width: `${ef}%`
+               width: `${rx}%`
```

#### 417. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6617-L6618` → after: `L6618-L6619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6618-L6619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6618-L6619) · [Before (L6617-L6618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6617-L6618)

```diff
-         nf = (null !== bf && void 0 !== bf ? bf : []).filter((ff => !ff[4])),
-         Ef = (null !== bf && void 0 !== bf ? bf : []).filter((ff => ff[4])),
+         Bx = (null !== Kx && void 0 !== Kx ? Kx : []).filter((xx => !xx[4])),
+         ox = (null !== Kx && void 0 !== Kx ? Kx : []).filter((xx => xx[4])),
```

#### 418. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6653` → after: `L6654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6654) · [Before (L6653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6653)

```diff
-             children: ef(`${hd}questSide`)
+             children: rx(`${Ic}questSide`)
```

#### 419. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6671` → after: `L6672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6672) · [Before (L6671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6671)

```diff
-             children: ef(`${hd}questBookSidesDone`)
+             children: rx(`${Ic}questBookSidesDone`)
```

#### 420. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6693` → after: `L6694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6694) · [Before (L6693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6693)

```diff
-       } = (0, ue.B)(), Df = (0, Rd.f)(Oe, nf.get()), zf = null !== (tf = Df.tier) && void 0 !== tf ? tf : 1, [uf, Xf] = (0, bf.useState)(null), wf = (null === uf || void 0 === uf ? void 0 : uf.at) === zf ? uf.tier : zf, Uf = (0, bf.useRef)(null), Jf = null !== Df.chapters;
+       } = (0, pr.J)(), px = (0, Xc.j)(ur, Bx.get()), hx = null !== (Ex = px.tier) && void 0 !== Ex ? Ex : 1, [Px, Zx] = (0, Kx.useState)(null), Sx = (null === Px || void 0 === Px ? void 0 : Px.at) === hx ? Px.tier : hx, dx = (0, Kx.useRef)(null), Gx = null !== px.chapters;
```

#### 421. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6707` → after: `L6708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6708) · [Before (L6707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6707)

```diff
-       return (0, aL.jsx)(en.e, {
+       return (0, vv.jsx)(EB.b, {
```

#### 422. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6721-L6722` → after: `L6722-L6723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6722-L6723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6722-L6723) · [Before (L6721-L6722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6721-L6722)

```diff
-               children: df(`${hd}questBookTitle`)
-             }), (0, aL.jsx)(Ln.q, {
+               children: cx(`${Ic}questBookTitle`)
+             }), (0, vv.jsx)(HB.m, {
```

#### 423. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6730` → after: `L6731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6731) · [Before (L6730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6730)

```diff
-               children: (0, aL.jsx)(Xe.b, {
+               children: (0, vv.jsx)(hr.c, {
```

#### 424. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6733` → after: `L6734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6734) · [Before (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6733)

```diff
-             }), (0, aL.jsx)(Ln.o, {
+             }), (0, vv.jsx)(HB.k, {
```

#### 425. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6738` → after: `L6739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6739) · [Before (L6738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6738)

```diff
-             "aria-label": df(`${hd}questBookChapters`),
+             "aria-label": cx(`${Ic}questBookChapters`),
```

#### 426. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6746-L6747` → after: `L6747-L6748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6747-L6748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6747-L6748) · [Before (L6746-L6747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6746-L6747)

```diff
-                 Lf = of(If, zf),
-                 nf = Lf ? df(`${hd}coreAtomicHidden`) : qd(df, If);
+                 vx = jx(Hx, hx),
+                 Bx = vx ? cx(`${Ic}coreAtomicHidden`) : mc(cx, Hx);
```

#### 427. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6776` → after: `L6777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6777) · [Before (L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6776)

```diff
-               children: df(`${hd}questBookAllDone`)
+               children: cx(`${Ic}questBookAllDone`)
```

#### 428. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6780` → after: `L6781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6781) · [Before (L6780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6780)

```diff
-               quests: null !== (Lf = null === rf || void 0 === rf ? void 0 : rf[1]) && void 0 !== Lf ? Lf : null,
+               quests: null !== (vx = null === ux || void 0 === ux ? void 0 : ux[1]) && void 0 !== vx ? vx : null,
```

#### 429. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6795` → after: `L6796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6796) · [Before (L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6795)

```diff
-         wz: Lf
+         PP: vx
```

#### 430. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6799` → after: `L6800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6800) · [Before (L6799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6799)

```diff
-       } = (0, ue.B)(), Ef = tf.map(((ff, tf) => {
+       } = (0, pr.J)(), ox = Ex.map(((xx, Ex) => {
```

#### 431. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6805` → after: `L6806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6806) · [Before (L6805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6805)

```diff
-           sf = of(Ef, bf);
+           Tx = jx(ox, Kx);
```

#### 432. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6819-L6820` → after: `L6820-L6821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6820-L6821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6820-L6821) · [Before (L6819-L6820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6819-L6820)

```diff
-             "aria-label": sf ? nf(`${uc}coreAtomicHidden`) : void 0,
-             title: sf ? void 0 : nf(`${uc}${ff.nameKey}`),
+             "aria-label": Tx ? Bx(`${TT}coreAtomicHidden`) : void 0,
+             title: Tx ? void 0 : Bx(`${TT}${xx.nameKey}`),
```

#### 433. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6861` → after: `L6862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6862) · [Before (L6861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6861)

```diff
-       } = (0, ue.B)(), If = ef.findIndex((ff => void 0 !== ff.stage)), bf = ef.findIndex((ff => void 0 !== ff.reactorTier)), Lf = If < 0 ? ef : ef.slice(0, If), nf = If < 0 ? [] : ef.slice(If, bf < 0 ? void 0 : bf), af = bf < 0 || !Ef() ? [] : ef.slice(bf);
+       } = (0, pr.J)(), Hx = rx.findIndex((xx => void 0 !== xx.stage)), Kx = rx.findIndex((xx => void 0 !== xx.reactorTier)), vx = Hx < 0 ? rx : rx.slice(0, Hx), Bx = Hx < 0 ? [] : rx.slice(Hx, Kx < 0 ? void 0 : Kx), fx = Kx < 0 || !ox() ? [] : rx.slice(Kx);
```

#### 434. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6867` → after: `L6868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6868) · [Before (L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6867)

```diff
-           label: tf(`${uc}coreTiersLabel`),
+           label: Ex(`${TT}coreTiersLabel`),
```

#### 435. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6873` → after: `L6874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6874) · [Before (L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6873)

```diff
-           label: tf(`${uc}coreStagesLabel`),
+           label: Ex(`${TT}coreStagesLabel`),
```

#### 436. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6879` → after: `L6880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6880) · [Before (L6879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6879)

```diff
-           label: tf(`${uc}coreAtomicLabel`),
+           label: Ex(`${TT}coreAtomicLabel`),
```

#### 437. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6897` → after: `L6898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6898) · [Before (L6897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6897)

```diff
-           children: (0, aL.jsx)(oe.c, {
+           children: (0, vv.jsx)(Pr.e, {
```

#### 438. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6901` → after: `L6902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6902) · [Before (L6901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6901)

```diff
-         }), (0, aL.jsx)(Ce.d, {
+         }), (0, vv.jsx)(Zr.c, {
```

#### 439. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6914` → after: `L6915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6915) · [Before (L6914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6914)

```diff
-         tf.set(bf, (null !== (If = tf.get(bf)) && void 0 !== If ? If : 0) + 1)
+         Ex.set(Kx, (null !== (Hx = Ex.get(Kx)) && void 0 !== Hx ? Hx : 0) + 1)
```

#### 440. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6943` → after: `L6944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6944) · [Before (L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6943)

```diff
-       } = (0, ue.B)(), [Lf, nf] = (0, bf.useState)(null), Ef = null !== Lf && tf.includes(Lf) ? Lf : null;
+       } = (0, pr.J)(), [vx, Bx] = (0, Kx.useState)(null), ox = null !== vx && Ex.includes(vx) ? vx : null;
```

#### 441. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6948` → after: `L6949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6949) · [Before (L6948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6948)

```diff
-           children: ef(`${wc}coreRewardUnlocks`)
+           children: rx(`${ZT}coreRewardUnlocks`)
```

#### 442. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6962` → after: `L6963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6963) · [Before (L6962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6962)

```diff
-               children: (0, aL.jsx)(oe.c, {
+               children: (0, vv.jsx)(Pr.e, {
```

#### 443. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6971` → after: `L6972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6972) · [Before (L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6971)

```diff
-             children: [(0, aL.jsx)(Ce.d, {
+             children: [(0, vv.jsx)(Zr.c, {
```

#### 444. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6973` → after: `L6974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6974) · [Before (L6973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6973)

```diff
-             }), " \xb7 ", (0, aL.jsx)(Ce.d, {
+             }), " \xb7 ", (0, vv.jsx)(Zr.c, {
```

#### 445. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6976` → after: `L6977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6977) · [Before (L6976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6976)

```diff
-           }), null === Ef && ef(`${wc}coreRecipeTap`)]
+           }), null === ox && rx(`${ZT}coreRecipeTap`)]
```

#### 446. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6990` → after: `L6991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6991) · [Before (L6990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6990)

```diff
-       } = (0, ue.B)(), Ef = ef > 1 ? wf(ef - 1) : void 0, af = Math.round(2 * bf.islandRadius), df = Ef ? Math.round(2 * Ef.islandRadius) : af, sf = ef >= 3 ? ub(ef) : null;
+       } = (0, pr.J)(), ox = rx > 1 ? Sx(rx - 1) : void 0, fx = Math.round(2 * Kx.islandRadius), cx = ox ? Math.round(2 * ox.islandRadius) : fx, Tx = rx >= 3 ? pK(rx) : null;
```

#### 447. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6998-L6999` → after: `L6999-L7000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6999-L7000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6999-L7000) · [Before (L6998-L6999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6998-L6999)

```diff
-             value: `${af}\xd7${af}`,
-             label: nf(`${wc}coreStatIsland`),
+             value: `${fx}\xd7${fx}`,
+             label: Bx(`${ZT}coreStatIsland`),
```

#### 448. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7003-L7004` → after: `L7004-L7005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7004-L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7004-L7005) · [Before (L7003-L7004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7003-L7004)

```diff
-             label: nf(`${wc}coreStatMachines`),
-             more: bf.machineAllowance - (null !== (tf = null === Ef || void 0 === Ef ? void 0 : Ef.machineAllowance) && void 0 !== tf ? tf : bf.machineAllowance)
+             label: Bx(`${ZT}coreStatMachines`),
+             more: Kx.machineAllowance - (null !== (Ex = null === ox || void 0 === ox ? void 0 : ox.machineAllowance) && void 0 !== Ex ? Ex : Kx.machineAllowance)
```
