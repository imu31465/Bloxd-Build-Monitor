# Changed — Bundle Modifications Report (Part 088 / 133)

- **Updated at**: `2026-12-10T00:50 JST`
- **Part**: `88 / 133` (**397** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 087](part-087.md) · [Part 089 →](part-089.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (i61msn.7a9e44af → 8wx45.6e265ffb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (354 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91)

#### 96. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L725` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L725) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L725)

```diff
-           case fP: {
+           case Rt: {
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L729) · [Before (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L729)

```diff
-               startsAt: "lobby" === PP[0] ? (0, XP.b)(PP[2], this.get("lobby").startsAt) : 0
+               startsAt: "lobby" === tt[0] ? (0, Wt.e)(tt[2], this.get("lobby").startsAt) : 0
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L755-L756` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L755-L756) · [Before (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L755-L756)

```diff
-           endsAt: (0, XP.b)(PP[4], AP ? RP.endsAt : 0),
-           spawnProtectionEndsAt: 0 === PP[13] ? 0 : (0, XP.b)(PP[13], RP.spawnProtectionEndsAt)
+           endsAt: (0, Wt.e)(tt[4], Lt ? ht.endsAt : 0),
+           spawnProtectionEndsAt: 0 === tt[13] ? 0 : (0, Wt.e)(tt[13], ht.spawnProtectionEndsAt)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L772-L774` → after: `L772-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L772-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L772-L774) · [Before (L772-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L772-L774)

```diff
-     var cP = RP(43364),
-       FP = RP(43366),
-       kP = RP(43370);
+     var gt = ht(43674),
+       Ft = ht(43677),
+       nt = ht(43686);
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L785` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L785) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L785)

```diff
-       } = (0, yP.A)(), SP = (0, YP.e)(RP, "lobby");
+       } = (0, rt.A)(), bt = (0, Ct.g)(ht, "lobby");
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L788` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L788) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L788)

```diff
-       return (0, iP.jsx)(cP.c, {
+       return (0, jt.jsx)(gt.e, {
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L794` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L794) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L794)

```diff
-         cards: GP[9].length > 0 && (0, iP.jsx)(kP.e, {
+         cards: Ut[9].length > 0 && (0, jt.jsx)(nt.c, {
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L796` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L796) · [Before (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L796)

```diff
-           myVoteWeight: null !== (JP = GP[10]) && void 0 !== JP ? JP : 1,
+           myVoteWeight: null !== (pt = Ut[10]) && void 0 !== pt ? pt : 1,
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L813` → after: `L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L813) · [Before (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L813)

```diff
-       return (0, iP.jsxs)(FP.h, {
+       return (0, jt.jsxs)(Ft.j, {
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L817` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L817) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L817)

```diff
-           children: [(0, iP.jsx)(FP.c, {
+           children: [(0, jt.jsx)(Ft.e, {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L823` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L823) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L823)

```diff
-           }), (0, iP.jsx)(FP.j, {
+           }), (0, jt.jsx)(Ft.m, {
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L825` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L825) · [Before (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L825)

```diff
-           }), (0, iP.jsx)(FP.c, {
+           }), (0, jt.jsx)(Ft.e, {
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L832` → after: `L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L832) · [Before (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L832)

```diff
-         }), "ffa" === AP && (0, iP.jsx)(FP.d, {
+         }), "ffa" === Lt && (0, jt.jsx)(Ft.g, {
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L838-L843` → after: `L838-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L838-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L838-L843) · [Before (L838-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L838-L843)

```diff
-     var dP = RP(16),
-       KP = RP(1781),
-       BP = RP(40250),
-       QP = RP(37305),
-       CP = RP(2537),
-       MP = RP(43377);
+     var yt = ht(22),
+       Nt = ht(1760),
+       wt = ht(40585),
+       xt = ht(37614),
+       Ht = ht(2509),
+       Vt = ht(43692);
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L854` → after: `L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L854) · [Before (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L854)

```diff
-       } = (0, dP.q)(["isTouchScreen"]), [GP, lP] = (0, AP.useState)(null), [wP, IP] = (0, AP.useState)(null), {
+       } = (0, yt.l)(["isTouchScreen"]), [Ut, Gt] = (0, Lt.useState)(null), [et, kt] = (0, Lt.useState)(null), {
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L856-L857` → after: `L856-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L856-L857) · [Before (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L856-L857)

```diff
-       } = (0, QP.s)(wP, GP, SP);
-       (0, MP.c)(GP, gP);
+       } = (0, xt.r)(et, Ut, bt);
+       (0, Vt.d)(Ut, mt);
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L875` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L875) · [Before (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L875)

```diff
-             target: "diamonds" === vP ? zP : 0,
+             target: "diamonds" === Ot ? ft : 0,
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L909` → after: `L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L909) · [Before (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L909)

```diff
-               children: (0, iP.jsx)(CP.d, {
+               children: (0, jt.jsx)(Ht.e, {
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L920` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L920) · [Before (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L920)

```diff
-             children: (0, iP.jsx)(CP.d, {
+             children: (0, jt.jsx)(Ht.e, {
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L943` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L943) · [Before (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L943)

```diff
-       const AP = (0, vP.g)(JP);
+       const Lt = (0, Ot.l)(pt);
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L950` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L950) · [Before (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L950)

```diff
-           children: (0, vP.b)(AP)
+           children: (0, Ot.e)(Lt)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L972` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L972) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L972)

```diff
-         className: gP()("CubeWarfareSide", AP, `Team-${RP.team}`, {
+         className: mt()("CubeWarfareSide", Lt, `Team-${ht.team}`, {
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L987` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L987) · [Before (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L987)

```diff
-               children: (0, iP.jsx)(pP.e, {
+               children: (0, jt.jsx)(Kt.b, {
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1018` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1018) · [Before (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1018)

```diff
-       } = (0, yP.A)(), AP = (0, pP.o)(), fP = null !== (JP = PP.second) && void 0 !== JP ? JP : PP.spectating || PP.playerCount > 1 ? PP.leader : null;
+       } = (0, rt.A)(), Lt = (0, Kt.k)(), Rt = null !== (pt = tt.second) && void 0 !== pt ? pt : tt.spectating || tt.playerCount > 1 ? tt.leader : null;
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1023` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1023) · [Before (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1023)

```diff
-             "--team": (0, xP.xb)(PP.myTeam)
+             "--team": (0, it.vb)(tt.myTeam)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1082` → after: `L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1082) · [Before (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1082)

```diff
-             transform: `scaleX(${Math.min(1,JP/RP)})`
+             transform: `scaleX(${Math.min(1,pt/ht)})`
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1087` → after: `L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1087) · [Before (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1087)

```diff
-     var uP = RP(40473);
+     var tp = ht(40774);
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1094` → after: `L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1094) · [Before (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1094)

```diff
-       } = (0, dP.q)(["isTouchScreen"]);
+       } = (0, yt.l)(["isTouchScreen"]);
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1101` → after: `L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1101) · [Before (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1101)

```diff
-       }) : (0, iP.jsx)(uP.f, {
+       }) : (0, jt.jsx)(tp.i, {
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1124` → after: `L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1124) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1124)

```diff
-           children: [(0, iP.jsx)(jP.b, {
+           children: [(0, jt.jsx)(Tt.e, {
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1143` → after: `L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1143) · [Before (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1143)

```diff
-                   transform: `scaleY(${pP})`
+                   transform: `scaleY(${Kt})`
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1145` → after: `L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1145) · [Before (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1145)

```diff
-               }), (0, iP.jsx)(jP.b, {
+               }), (0, jt.jsx)(Tt.e, {
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1159` → after: `L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1159) · [Before (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1159)

```diff
-                   children: [(0, iP.jsx)(jP.b, {
+                   children: [(0, jt.jsx)(Tt.e, {
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1169` → after: `L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1169) · [Before (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1169)

```diff
-     var RJ = RP(43393);
+     var Lp = ht(43698);
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1176-L1177` → after: `L1176-L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1176-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1176-L1177) · [Before (L1176-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1176-L1177)

```diff
-       const RP = lJ((0, YP.e)(JP, "kill"), 2500),
-         AP = (0, pP.o)();
+       const ht = ep((0, Ct.g)(pt, "kill"), 2500),
+         Lt = (0, Kt.k)();
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1190` → after: `L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1190) · [Before (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1190)

```diff
-       const RP = lJ((0, YP.e)(JP, "tier"), 3500);
+       const ht = ep((0, Ct.g)(pt, "tier"), 3500);
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1226` → after: `L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1226) · [Before (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1226)

```diff
-             children: [`+${fP}`, (0, iP.jsx)(jP.b, {
+             children: [`+${Rt}`, (0, jt.jsx)(Tt.e, {
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1232` → after: `L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1232) · [Before (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1232)

```diff
-             children: [(0, iP.jsx)(jP.b, {
+             children: [(0, jt.jsx)(Tt.e, {
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1253` → after: `L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1253) · [Before (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1253)

```diff
-           children: (0, iP.jsx)(jP.b, {
+           children: (0, jt.jsx)(Tt.e, {
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1273` → after: `L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1273) · [Before (L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1273)

```diff
-       return (0, RJ.e)(PP ? PP.at + JP : 0), PP && performance.now() - PP.at < JP ? PP : null
+       return (0, Lp.c)(tt ? tt.at + pt : 0), tt && performance.now() - tt.at < pt ? tt : null
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1275` → after: `L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1275) · [Before (L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1275)

```diff
-     var wJ = RP(3867);
+     var kp = ht(3941);
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1284` → after: `L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1284) · [Before (L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1284)

```diff
-       }), [RP]), void 0 === RP ? null : (0, iP.jsx)(uP.f, {
+       }), [ht]), void 0 === ht ? null : (0, jt.jsx)(tp.i, {
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1290` → after: `L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1290) · [Before (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1290)

```diff
-           children: [(0, iP.jsx)(jP.b, {
+           children: [(0, jt.jsx)(Tt.e, {
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1311` → after: `L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1311) · [Before (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1311)

```diff
-       return (0, RJ.e)(JP), JP <= performance.now() ? null : (0, iP.jsx)("div", {
+       return (0, Lp.c)(pt), pt <= performance.now() ? null : (0, jt.jsx)("div", {
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1323` → after: `L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1323) · [Before (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1323)

```diff
-       return (0, RJ.e)(JP), JP <= performance.now() ? null : (0, iP.jsxs)("div", {
+       return (0, Lp.c)(pt), pt <= performance.now() ? null : (0, jt.jsxs)("div", {
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1325` → after: `L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1325) · [Before (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1325)

```diff
-         children: [(0, iP.jsx)(jP.b, {
+         children: [(0, jt.jsx)(Tt.e, {
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1336` → after: `L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1336) · [Before (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1336)

```diff
-             "--cubeWarfareDrainMs": `${fP}ms`
+             "--cubeWarfareDrainMs": `${Rt}ms`
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1341-L1342` → after: `L1341-L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1341-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1341-L1342) · [Before (L1341-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1341-L1342)

```diff
-     var yJ = RP(43384),
-       zJ = RP(2367);
+     var fp = ht(43694),
+       Kp = ht(2357);
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1363` → after: `L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1363) · [Before (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1363)

```diff
-         return (0, KP.h)("middleScreenBarInitiate", (PP => {
+         return (0, Nt.e)("middleScreenBarInitiate", (tt => {
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1371` → after: `L1371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1371) · [Before (L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1371)

```diff
-         })), (0, KP.h)("middleScreenBarRemove", (() => {
+         })), (0, Nt.e)("middleScreenBarRemove", (() => {
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1388` → after: `L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1388) · [Before (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1388)

```diff
-       return (0, iP.jsx)(uP.f, {
+       return (0, jt.jsx)(tp.i, {
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1401` → after: `L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1401) · [Before (L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1401)

```diff
-               children: `/ ${fP}`
+               children: `/ ${Rt}`
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1408` → after: `L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1408) · [Before (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1408)

```diff
-                 "--cubeWarfareReloadMs": `${SP.ms}ms`
+                 "--cubeWarfareReloadMs": `${bt.ms}ms`
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1413` → after: `L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1413) · [Before (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1413)

```diff
-             children: (0, iP.jsx)(CP.d, {
+             children: (0, jt.jsx)(Ht.e, {
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1418` → after: `L1418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1418) · [Before (L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1418)

```diff
-           }), GP && null === SP && (0, iP.jsx)(zJ.b, {
+           }), Ut && null === bt && (0, jt.jsx)(Kp.e, {
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1431-L1433` → after: `L1431-L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1431-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1431-L1433) · [Before (L1431-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1431-L1433)

```diff
-       const RP = (0, YP.e)(JP, "hud"),
-         fP = (0, YP.e)(JP, "leaderboard"),
-         sP = (0, pP.m)();
+       const ht = (0, Ct.g)(pt, "hud"),
+         Rt = (0, Ct.g)(pt, "leaderboard"),
+         At = (0, Kt.g)();
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1436` → after: `L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1436) · [Before (L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1436)

```diff
-           const JP = (0, BP.q)({
+           const pt = (0, wt.r)({
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1449` → after: `L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1449) · [Before (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1449)

```diff
-               streakLabel: PP => `\xd7${PP}`
+               streakLabel: tt => `\xd7${tt}`
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1451` → after: `L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1451) · [Before (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1451)

```diff
-             RP = (0, BP.n)(pJ);
+             ht = (0, wt.o)(ip);
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1486` → after: `L1486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1486) · [Before (L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1486)

```diff
-       } = (0, dP.q)(["isTouchScreen"]), fP = (0, KP.l)("aimingOverlay", "none"), sP = (0, iP.jsx)(gJ, {
+       } = (0, yt.l)(["isTouchScreen"]), Rt = (0, Nt.i)("aimingOverlay", "none"), At = (0, jt.jsx)(Tp, {
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1493` → after: `L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1493) · [Before (L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1493)

```diff
-       if (!AP) return (0, iP.jsxs)(yJ.d, {
+       if (!Lt) return (0, jt.jsxs)(fp.b, {
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1499` → after: `L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1499) · [Before (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1499)

```diff
-         children: [(0, iP.jsxs)(yJ.d, {
+         children: [(0, jt.jsxs)(fp.b, {
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1503` → after: `L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1503) · [Before (L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1503)

```diff
-         }), (0, iP.jsx)(yJ.d, {
+         }), (0, jt.jsx)(fp.b, {
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1510-L1514` → after: `L1510-L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1510-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1510-L1514) · [Before (L1510-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1510-L1514)

```diff
-     var ZJ = RP(43402),
-       nJ = RP(445),
-       DJ = RP(1784),
-       TJ = RP(43405),
-       hJ = RP(43398);
+     var Qp = ht(43714),
+       Yp = ht(424),
+       Bp = ht(1762),
+       Dp = ht(43723),
+       Mp = ht(43706);
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1525` → after: `L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1525) · [Before (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1525)

```diff
-       } = (0, yP.A)(), SP = (0, YP.e)(RP, "death"), GP = (0, YP.e)(RP, "leaderboard"), lP = (0, pP.o)(), wP = (0, hJ.e)(SP, fP.alive), [, IP, gP, vP, zP, xP, ZP, nP, DP] = null !== wP && void 0 !== wP ? wP : [], TP = "player" === IP && "" !== gP, hP = null === (JP = GP.find((PP = … [truncated]
+       } = (0, rt.A)(), bt = (0, Ct.g)(ht, "death"), Ut = (0, Ct.g)(ht, "leaderboard"), Gt = (0, Kt.k)(), et = (0, Mp.g)(bt, Rt.alive), [, kt, mt, Ot, ft, it, It, Qt, Yt] = null !== et && void 0 !== et ? et : [], Bt = "player" === kt && "" !== mt, Dt = null === (pt = Ut.find((tt = … [truncated]
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1532-L1534` → after: `L1532-L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1532-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1532-L1534) · [Before (L1532-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1532-L1534)

```diff
-           killerId: TP && null !== gP && void 0 !== gP ? gP : null,
-           eyebrow: TP && sP(`${LP}killedBy`),
-           title: TP ? lP(null !== vP && void 0 !== vP ? vP : "") : sP(YJ(IP)),
+           killerId: Bt && null !== mt && void 0 !== mt ? mt : null,
+           eyebrow: Bt && At(`${qt}killedBy`),
+           title: Bt ? Gt(null !== Ot && void 0 !== Ot ? Ot : "") : At(jp(kt)),
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1538` → after: `L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1538) · [Before (L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1538)

```diff
-               children: (0, iP.jsx)(CP.d, {
+               children: (0, jt.jsx)(Ht.e, {
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1547` → after: `L1547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1547) · [Before (L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1547)

```diff
-               children: [(0, iP.jsx)(jP.b, {
+               children: [(0, jt.jsx)(Tt.e, {
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1549` → after: `L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1549) · [Before (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1549)

```diff
-               }), " ", sP(`${LP}headshot`)]
+               }), " ", At(`${qt}headshot`)]
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1555` → after: `L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1555) · [Before (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1555)

```diff
-           children: [(0, iP.jsx)(pP.i, {
+           children: [(0, jt.jsx)(Kt.d, {
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1557-L1559` → after: `L1557-L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1557-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1557-L1559) · [Before (L1557-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1557-L1559)

```diff
-             label: sP(`${LP}killsThisLife`)
-           }), (0, iP.jsx)(pP.i, {
-             icon: (0, iP.jsx)(jP.b, {
+             label: At(`${qt}killsThisLife`)
+           }), (0, jt.jsx)(Kt.d, {
+             icon: (0, jt.jsx)(Tt.e, {
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1563-L1565` → after: `L1563-L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1563-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1563-L1565) · [Before (L1563-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1563-L1565)

```diff
-             label: sP(`${LP}streakPoints`)
-           }), (0, iP.jsx)(pP.i, {
-             icon: (0, iP.jsx)(jP.b, {
+             label: At(`${qt}streakPoints`)
+           }), (0, jt.jsx)(Kt.d, {
+             icon: (0, jt.jsx)(Tt.e, {
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1568-L1569` → after: `L1568-L1569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1568-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1568-L1569) · [Before (L1568-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1568-L1569)

```diff
-             value: `+${DP}`,
-             label: sP(`${LP}goldEarned`),
+             value: `+${Yt}`,
+             label: At(`${qt}goldEarned`),
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1574` → after: `L1574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1574) · [Before (L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1574)

```diff
-           children: [(0, iP.jsx)(DJ.c, {
+           children: [(0, jt.jsx)(Bp.e, {
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1577-L1578` → after: `L1577-L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1577-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1577-L1578) · [Before (L1577-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1577-L1578)

```diff
-               dP.e.set({
-                 openEverythingMenuName: nJ.r.SHOP
+               yt.b.set({
+                 openEverythingMenuName: Yp.q.SHOP
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1584` → after: `L1584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1584) · [Before (L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1584)

```diff
-               children: [sP(`${LP}changeLoadout`), (0, iP.jsx)(zJ.b, {
+               children: [At(`${qt}changeLoadout`), (0, jt.jsx)(Kp.e, {
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1600` → after: `L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1600) · [Before (L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1600)

```diff
-           return `${LP}diedSelf`;
+           return `${qt}diedSelf`;
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1602` → after: `L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1602) · [Before (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1602)

```diff
-           return `${LP}diedVoid`;
+           return `${qt}diedVoid`;
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1607` → after: `L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1607) · [Before (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1607)

```diff
-     var iJ = RP(2460);
+     var lp = ht(2444);
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1609-L1610` → after: `L1609-L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1609-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1609-L1610) · [Before (L1609-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1609-L1610)

```diff
-       mJ = [`${LP}place1`, `${LP}place2`, `${LP}place3`],
-       OJ = [`${LP}place1Short`, `${LP}place2Short`, `${LP}place3Short`],
+       sp = [`${qt}place1`, `${qt}place2`, `${qt}place3`],
+       dp = [`${qt}place1Short`, `${qt}place2Short`, `${qt}place3Short`],
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1612-L1614` → after: `L1612-L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1612-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1612-L1614) · [Before (L1612-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1612-L1614)

```diff
-         streak: `${LP}reasonTimeUp_streak`,
-         diamonds: `${LP}reasonTimeUp_diamonds`,
-         kills: `${LP}reasonTimeUp_kills`
+         streak: `${qt}reasonTimeUp_streak`,
+         diamonds: `${qt}reasonTimeUp_diamonds`,
+         kills: `${qt}reasonTimeUp_kills`
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1618-L1619` → after: `L1618-L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1618-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1618-L1619) · [Before (L1618-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1618-L1619)

```diff
-         diamonds: `${LP}reasonTarget_diamonds`,
-         kills: `${LP}reasonTarget_kills`
+         diamonds: `${qt}reasonTarget_diamonds`,
+         kills: `${qt}reasonTarget_kills`
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1626-L1630` → after: `L1626-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1626-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1626-L1630) · [Before (L1626-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1626-L1630)

```diff
-       const RP = (0, YP.e)(JP, "roundEnd"),
-         AP = (0, YP.e)(JP, "hud").wire,
-         fP = (0, iJ.l)("localPlayerAlive"),
-         sP = (0, vP.g)(RP.lobbyAt),
-         SP = (0, pP.m)();
+       const ht = (0, Ct.g)(pt, "roundEnd"),
+         Lt = (0, Ct.g)(pt, "hud").wire,
+         Rt = (0, lp.i)("localPlayerAlive"),
+         At = (0, Ot.l)(ht.lobbyAt),
+         bt = (0, Kt.g)();
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1647` → after: `L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1647) · [Before (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1647)

```diff
-       } = (0, yP.A)(), [GP] = (0, AP.useState)((() => Math.max(0, fP - performance.now()))), lP = (0, pP.o)(), [, wP, IP, vP, , zP, xP, HP, DP, TP, , hP, YP, WP, mP, OP, rP, XP] = JP, [, , oP, NP, , cP, FP, kP] = RP, qP = "tdm" === oP, eP = PP => PP === FP ? SP(`${LP}teamYours`,  … [truncated]
+       } = (0, rt.A)(), [Ut] = (0, Lt.useState)((() => Math.max(0, Rt - performance.now()))), Gt = (0, Kt.k)(), [, et, kt, Ot, , ft, it, ot, Yt, Bt, , Dt, Ct, lt, Xt, st, dt, Wt] = pt, [, , ut, Pt, , gt, Ft, nt] = ht, vt = "tdm" === ut, Zt = tt => tt === Ft ? bt(`${qt}teamYours`,  … [truncated]
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1653-L1654` → after: `L1653-L1654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1653-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1653-L1654) · [Before (L1653-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1653-L1654)

```diff
-           "--lobbyMs": `${XP}ms`,
-           "--lobbyElapsedMs": `${Math.max(0,XP-GP)}ms`
+           "--lobbyMs": `${Wt}ms`,
+           "--lobbyElapsedMs": `${Math.max(0,Wt-Ut)}ms`
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1656` → after: `L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1656) · [Before (L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1656)

```diff
-         children: [(0, iP.jsx)(pP.h, {
+         children: [(0, jt.jsx)(Kt.c, {
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1680` → after: `L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1680) · [Before (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1680)

```diff
-               children: "win" === wP ? SP(`${LP}youWonWith`) : SP(`${LP}playerWonWith`, {
+               children: "win" === et ? bt(`${qt}youWonWith`) : bt(`${qt}playerWonWith`, {
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1701` → after: `L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1701) · [Before (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1701)

```diff
-           children: [(0, iP.jsx)(pP.i, {
+           children: [(0, jt.jsx)(Kt.d, {
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1703-L1704` → after: `L1703-L1704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1703-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1703-L1704) · [Before (L1703-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1703-L1704)

```diff
-             label: SP(`${LP}kills`)
-           }), (0, iP.jsx)(pP.i, {
+             label: bt(`${qt}kills`)
+           }), (0, jt.jsx)(Kt.d, {
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1706-L1708` → after: `L1706-L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1706-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1706-L1708) · [Before (L1706-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1706-L1708)

```diff
-             label: SP(`${LP}deaths`)
-           }), (0, iP.jsx)(pP.i, {
-             icon: (0, iP.jsx)(jP.b, {
+             label: bt(`${qt}deaths`)
+           }), (0, jt.jsx)(Kt.d, {
+             icon: (0, jt.jsx)(Tt.e, {
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1712-L1714` → after: `L1712-L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1712-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1712-L1714) · [Before (L1712-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1712-L1714)

```diff
-             label: SP(`${LP}bestStreak`)
-           }), (0, iP.jsx)(pP.i, {
-             icon: (0, iP.jsx)(jP.b, {
+             label: bt(`${qt}bestStreak`)
+           }), (0, jt.jsx)(Kt.d, {
+             icon: (0, jt.jsx)(Tt.e, {
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1717-L1718` → after: `L1717-L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1717-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1717-L1718) · [Before (L1717-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1717-L1718)

```diff
-             value: `+${rP}`,
-             label: SP(`${LP}goldEarned`),
+             value: `+${dt}`,
+             label: bt(`${qt}goldEarned`),
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1724` → after: `L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1724) · [Before (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1724)

```diff
-             children: SP(`${LP}backToLobby`, {
+             children: bt(`${qt}backToLobby`, {
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1737` → after: `L1737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1737) · [Before (L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1737)

```diff
-       return AP && RP ? PP(`${LP}teamWins`, {
+       return Lt && ht ? tt(`${qt}teamWins`, {
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1739` → after: `L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1739) · [Before (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1739)

```diff
-       }) : AP ? "" === lP ? PP(`${LP}matchOver`) : PP(`${LP}playerWins`, {
+       }) : Lt ? "" === Gt ? tt(`${qt}matchOver`) : tt(`${qt}playerWins`, {
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1741` → after: `L1741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1741) · [Before (L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1741)

```diff
-       }) : "win" === sP ? PP(`${LP}victory`) : RP || 0 === SP ? PP(`${LP}defeat`) : SP <= mJ.length ? PP(mJ[SP - 1]) : PP(`${LP}placeNth`, {
+       }) : "win" === At ? tt(`${qt}victory`) : ht || 0 === bt ? tt(`${qt}defeat`) : bt <= sp.length ? tt(sp[bt - 1]) : tt(`${qt}placeNth`, {
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1754` → after: `L1754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1754) · [Before (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1754)

```diff
-           }) : PP(`${LP}reasonTarget`)
+           }) : tt(`${qt}reasonTarget`)
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1757` → after: `L1757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1757) · [Before (L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1757)

```diff
-           return PP(RP ? `${LP}reasonLastTeam` : `${LP}reasonLastPlayer`)
+           return tt(ht ? `${qt}reasonLastTeam` : `${qt}reasonLastPlayer`)
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1770` → after: `L1770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1770) · [Before (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1770)

```diff
-       } = (0, yP.A)(), SP = (0, pP.o)(), [GP, lP, wP, IP, vP] = JP, zP = (0, pP.l)();
+       } = (0, rt.A)(), bt = (0, Kt.k)(), [Ut, Gt, et, kt, Ot] = pt, ft = (0, Kt.e)();
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1772` → after: `L1772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1772) · [Before (L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1772)

```diff
-         className: gP()("ShootingPodiumCard", `Place${RP+1}`, {
+         className: mt()("ShootingPodiumCard", `Place${ht+1}`, {
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1780` → after: `L1780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1780) · [Before (L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1780)

```diff
-           children: (0, iP.jsx)(jP.b, {
+           children: (0, jt.jsx)(Tt.e, {
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1785` → after: `L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1785) · [Before (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1785)

```diff
-           children: (0, iP.jsx)(pP.e, {
+           children: (0, jt.jsx)(Kt.b, {
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1790` → after: `L1790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1790) · [Before (L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1790)

```diff
-           children: [sP(OJ[RP]), AP && ` \xb7 ${sP(`${LP}mvp`)}`]
+           children: [At(dp[ht]), Lt && ` \xb7 ${At(`${qt}mvp`)}`]
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1796` → after: `L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1796) · [Before (L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1796)

```diff
-           children: sP(`${LP}podiumStats`, {
+           children: At(`${qt}podiumStats`, {
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1810-L1811` → after: `L1810-L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1810-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1810-L1811) · [Before (L1810-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1810-L1811)

```diff
-       const GP = "lobby" !== (null !== (JP = null === (RP = (0, YP.e)(fP, "hud").wire) || void 0 === RP ? void 0 : RP[1]) && void 0 !== JP ? JP : "lobby");
-       return (0, ZJ.c)(GP), (0, AP.useEffect)((() => (0, SP.Q)((PP => (0, iP.jsx)(aJ, {
+       const Ut = "lobby" !== (null !== (pt = null === (ht = (0, Ct.g)(Rt, "hud").wire) || void 0 === ht ? void 0 : ht[1]) && void 0 !== pt ? pt : "lobby");
+       return (0, Qp.e)(Ut), (0, Lt.useEffect)((() => (0, bt.I)((tt => (0, jt.jsx)(Cp, {
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1844` → after: `L1844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1844) · [Before (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1844)

```diff
-             document.body.classList.add(dJ), document.body.classList.toggle(KJ, "ffa" === jP), yP = new lP.b(PP, IP), zP = (0, wP.e)(PP), vP = (0, SP.R)((0, AP.createElement)(AP.Fragment, null, (0, AP.createElement)(GP.b, {
+             document.body.classList.add(wp), document.body.classList.toggle(xp, "ffa" === Tt), rt = new Gt.b(tt, kt), ft = (0, et.h)(tt), Ot = (0, bt.L)((0, Lt.createElement)(Lt.Fragment, null, (0, Lt.createElement)(Ut.b, {
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1866` → after: `L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1866) · [Before (L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1866)

```diff
-             if (gP.Xg(PP, JP), PP === fP) {
+             if (mt.dm(tt, pt), tt === Rt) {
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1875` → after: `L1875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1875) · [Before (L1875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1875)

```diff
-   43384: (PP, JP, RP) => {
+   43694: (tt, pt, ht) => {
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1877` → after: `L1877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1877) · [Before (L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1877)

```diff
-       d: () => GP
+       b: () => Ut
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1879` → after: `L1879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1879) · [Before (L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1879)

```diff
-     var AP = RP(1337),
+     var Lt = ht(1330),
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1881-L1882` → after: `L1881-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1881-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1881-L1882) · [Before (L1881-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1881-L1882)

```diff
-       sP = RP(40473),
-       SP = RP(1536);
+       At = ht(40774),
+       bt = ht(1504);
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1895` → after: `L1895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1895) · [Before (L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1895)

```diff
-       }) : (0, SP.jsx)(sP.f, {
+       }) : (0, bt.jsx)(At.i, {
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1906` → after: `L1906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1906) · [Before (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1906)

```diff
-   43620: (PP, JP, RP) => {
+   43914: (tt, pt, ht) => {
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1910-L1911` → after: `L1910-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1910-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1910-L1911) · [Before (L1910-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1910-L1911)

```diff
-     var AP = RP(71),
-       fP = RP(1536);
+     var Lt = ht(64),
+       Rt = ht(1504);
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1930` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1930) · [Before (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1930)

```diff
-   43615: (PP, JP, RP) => {
+   43910: (tt, pt, ht) => {
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1934-L1935` → after: `L1934-L1935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1934-L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1934-L1935) · [Before (L1934-L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1934-L1935)

```diff
-     var AP = RP(3884),
-       fP = RP(23);
+     var Lt = ht(3953),
+       Rt = ht(26);
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1950` → after: `L1950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1950) · [Before (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1950)

```diff
-         }, this.maxHealth = null, this.Zs = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = PP => {
+         }, this.maxHealth = null, this.Ih = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = tt => {
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1952` → after: `L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1952) · [Before (L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1952)

```diff
-           this.clearHits(), this.root = PP, this.lowLayer = null !== (JP = null === PP || void 0 === PP ? void 0 : PP.querySelector(".DamageFeedbackLow")) && void 0 !== JP ? JP : null, this.arcLayer = null !== (RP = null === PP || void 0 === PP ? void 0 : PP.querySelector(".Damag … [truncated]
+           this.clearHits(), this.root = tt, this.lowLayer = null !== (pt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".DamageFeedbackLow")) && void 0 !== pt ? pt : null, this.arcLayer = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.querySelector(".Damag … [truncated]
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1960` → after: `L1960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1960) · [Before (L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1960)

```diff
-             Ls: RP
+             ih: ht
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1984` → after: `L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1984) · [Before (L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1984)

```diff
-           RP = null !== (PP = null === JP || void 0 === JP ? void 0 : JP.watchingId) && void 0 !== PP ? PP : null;
+           ht = null !== (tt = null === pt || void 0 === pt ? void 0 : pt.watchingId) && void 0 !== tt ? tt : null;
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1993-L1994` → after: `L1993-L1994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1993-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1993-L1994) · [Before (L1993-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1993-L1994)

```diff
-         if (this.readHealth = fP, this.readShield = sP, this.readMaxHealth = SP, null === fP || void 0 === fP || !SP) return this.lastHealthPool = null, this.maxHealth = null, this.Zs = 1, this.dead = !1, void this.drawLow();
-         const GP = fP + (null !== sP && void 0 !== sP ? sP : 0);
+         if (this.readHealth = Rt, this.readShield = At, this.readMaxHealth = bt, null === Rt || void 0 === Rt || !bt) return this.lastHealthPool = null, this.maxHealth = null, this.Ih = 1, this.dead = !1, void this.drawLow();
+         const Ut = Rt + (null !== At && void 0 !== At ? At : 0);
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2006` → after: `L2006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2006) · [Before (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2006)

```diff
-         this.dead = fP <= 0, this.dead && this.clearHits(), this.lastHealthPool = GP, this.maxHealth = SP, this.Zs = fP > 0 ? fP / SP : 1, this.drawLow()
+         this.dead = Rt <= 0, this.dead && this.clearHits(), this.lastHealthPool = Ut, this.maxHealth = bt, this.Ih = Rt > 0 ? Rt / bt : 1, this.drawLow()
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2026-L2029` → after: `L2026-L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2026-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2026-L2029) · [Before (L2026-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2026-L2029)

```diff
-         const PP = IP((SP - this.Zs) / .25),
-           JP = IP((GP - this.Zs) / .15000000000000002),
-           RP = this.Zs < SP;
-         this.lowLayer.classList.toggle("Active", RP), this.lowLayer.classList.toggle("Critical", this.Zs < GP), this.lowLayer.style.opacity = String(RP ? .55 + .3 * PP + .15 * JP : 0)
+         const tt = kt((bt - this.Ih) / .25),
+           pt = kt((Ut - this.Ih) / .15000000000000002),
+           ht = this.Ih < bt;
+         this.lowLayer.classList.toggle("Active", ht), this.lowLayer.classList.toggle("Critical", this.Ih < Ut), this.lowLayer.style.opacity = String(ht ? .55 + .3 * tt + .15 * pt : 0)
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2081` → after: `L2081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2081) · [Before (L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2081)

```diff
-         (null === PP.drawnAngle || Math.abs(JP - PP.drawnAngle) > .005) && (PP.drawnAngle = JP, PP.element.style.rotate = `${JP}rad`)
+         (null === tt.drawnAngle || Math.abs(pt - tt.drawnAngle) > .005) && (tt.drawnAngle = pt, tt.element.style.rotate = `${pt}rad`)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2086` → after: `L2086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2086) · [Before (L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2086)

```diff
-         let sP = this.flashes.find((JP => null === JP.angle || null === PP ? JP.angle === PP : wP(JP.angle, PP) < .5));
+         let At = this.flashes.find((pt => null === pt.angle || null === tt ? pt.angle === tt : et(pt.angle, tt) < .5));
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2136` → after: `L2136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2136) · [Before (L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2136)

```diff
-         sP.glow.classList.toggle("Everywhere", null === PP), yP.setProperty("--glowX", `${lP}px`), yP.setProperty("--glowY", `${IP}px`), yP.setProperty("--glowRx", `${jP}px`), yP.setProperty("--glowRy", `${vP}px`), sP.element.style.transformOrigin = `${lP}px ${IP}px`, null === (f … [truncated]
+         At.glow.classList.toggle("Everywhere", null === tt), rt.setProperty("--glowX", `${Gt}px`), rt.setProperty("--glowY", `${kt}px`), rt.setProperty("--glowRx", `${Tt}px`), rt.setProperty("--glowRy", `${Ot}px`), At.element.style.transformOrigin = `${Gt}px ${kt}px`, null === (R … [truncated]
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2188` → after: `L2188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2188) · [Before (L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2188)

```diff
-   43364: (PP, JP, RP) => {
+   43674: (tt, pt, ht) => {
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2190` → after: `L2190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2190) · [Before (L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2190)

```diff
-       c: () => SP
+       e: () => bt
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2192-L2194` → after: `L2192-L2194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2192-L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2192-L2194) · [Before (L2192-L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2192-L2194)

```diff
-     var AP = RP(2460),
-       fP = RP(43350),
-       sP = RP(1536);
+     var Lt = ht(2444),
+       Rt = ht(43656),
+       At = ht(1504);
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2201-L2202` → after: `L2201-L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2201-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2201-L2202) · [Before (L2201-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2201-L2202)

```diff
-       const SP = (0, AP.l)("localPlayerAlive");
-       return (0, fP.m)() ? null : (0, sP.jsxs)(sP.Fragment, {
+       const bt = (0, Lt.i)("localPlayerAlive");
+       return (0, Rt.g)() ? null : (0, At.jsxs)(At.Fragment, {
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2207` → after: `L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2207) · [Before (L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2207)

```diff
-   43366: (PP, JP, RP) => {
+   43677: (tt, pt, ht) => {
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2209-L2212` → after: `L2209-L2212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2209-L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2209-L2212) · [Before (L2209-L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2209-L2212)

```diff
-       c: () => zP,
-       d: () => xP,
-       h: () => vP,
-       j: () => pP
+       e: () => ft,
+       g: () => it,
+       j: () => Ot,
+       m: () => Kt
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2214-L2215` → after: `L2214-L2215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2214-L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2214-L2215) · [Before (L2214-L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2214-L2215)

```diff
-     var AP = RP(71),
-       fP = RP(1337),
+     var Lt = ht(64),
+       Rt = ht(1330),
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2217-L2222` → after: `L2217-L2222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2217-L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2217-L2222) · [Before (L2217-L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2217-L2222)

```diff
-       SP = RP(1706),
-       GP = RP(37305),
-       lP = RP(40511),
-       wP = RP(16),
-       IP = RP(1442),
-       gP = RP(1536);
+       bt = ht(1679),
+       Ut = ht(37614),
+       Gt = ht(40803),
+       et = ht(22),
+       kt = ht(1418),
+       mt = ht(1504);
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2233` → after: `L2235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2235) · [Before (L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2233)

```diff
-       } = (0, GP.s)(sP, lP);
+       } = (0, Ut.r)(Gt, kt);
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2245` → after: `L2247-L2249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2247-L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2247-L2249) · [Before (L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2245)

```diff
-             startsAt: RP
+             waitingFor: ht,
+             startsAt: Rt,
+             lead: At
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2257` → after: `L2261-L2263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2261-L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2261-L2263) · [Before (L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2257)

```diff
-         startsAt: RP
+         waitingFor: ht,
+         startsAt: Lt,
+         lead: Rt
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2261` → after: `L2267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2267) · [Before (L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2261)

```diff
-       } = (0, IP.A)(), fP = (0, lP.g)(JP ? 0 : RP);
+       } = (0, kt.A)(), Ut = (0, Gt.l)(pt ? 0 : Lt);
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2264` → after: `L2270-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2270-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2270-L2273) · [Before (L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2264)

```diff
-         children: [JP && (0, gP.jsx)("span", {
+         children: [void 0 !== Rt && (0, mt.jsx)("span", {
+           className: "LobbyCountdownLead",
+           children: Rt
+         }), pt && (0, mt.jsx)("span", {
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2266` → after: `L2275-L2277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2275-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2275-L2277) · [Before (L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2266)

```diff
-           children: AP("clientGameLobby:waiting")
+           children: void 0 === ht ? bt("clientGameLobby:waiting") : bt(1 === ht ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
+             count: ht
+           })
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2275` → after: `L2286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2286) · [Before (L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2275)

```diff
-             children: (0, lP.b)(fP)
+             children: (0, Gt.e)(Ut)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2319` → after: `L2330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2330) · [Before (L2319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2319)

```diff
-       } = (0, wP.q)(["isTouchScreen"]);
+       } = (0, et.l)(["isTouchScreen"]);
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2336` → after: `L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2347) · [Before (L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2336)

```diff
-         children: [(0, gP.jsx)(SP.b, {
+         children: [(0, mt.jsx)(bt.e, {
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2345` → after: `L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2356) · [Before (L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2345)

```diff
-   43338: (PP, JP, RP) => {
+   43637: (tt, pt, ht) => {
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2347-L2348` → after: `L2358-L2359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2358-L2359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2358-L2359) · [Before (L2347-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2347-L2348)

```diff
-       d: () => SP,
-       e: () => lP
+       e: () => bt,
+       h: () => Gt
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2350-L2352` → after: `L2361-L2363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2361-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2361-L2363) · [Before (L2350-L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2350-L2352)

```diff
-     var AP = RP(43340),
-       fP = RP(42420),
-       sP = RP(23);
+     var Lt = ht(43641),
+       Rt = ht(42693),
+       At = ht(26);
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2356` → after: `L2367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2367) · [Before (L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2356)

```diff
-         this.lg = PP, this.api = JP, this.view = {
+         this.bm = tt, this.api = pt, this.view = {
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2365` → after: `L2376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2376) · [Before (L2365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2365)

```diff
-           this.api.sendMessageToServer(AP.g, {
+           this.api.sendMessageToServer(Lt.h, {
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2370` → after: `L2381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2381) · [Before (L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2370)

```diff
-           this.api.sendMessageToServer(AP.k, {
+           this.api.sendMessageToServer(Lt.i, {
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2402` → after: `L2413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2413) · [Before (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2402)

```diff
-         this.unsent && null !== PP && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(AP.l, {
+         this.unsent && null !== tt && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(Lt.k, {
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2417` → after: `L2428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2428) · [Before (L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2417)

```diff
-         this.view = PP, this.lg(PP)
+         this.view = tt, this.bm(tt)
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2423` → after: `L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2434) · [Before (L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2423)

```diff
-         sP.m.lg(SP, PP, !0)
+         At.m.bm(bt, tt, !0)
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2427` → after: `L2438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2438) · [Before (L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2427)

```diff
-   43370: (PP, JP, RP) => {
+   43686: (tt, pt, ht) => {
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2429` → after: `L2440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2440) · [Before (L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2429)

```diff
-       e: () => jJ
+       c: () => Op
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2431-L2432` → after: `L2442-L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2442-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2442-L2443) · [Before (L2431-L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2431-L2432)

```diff
-     var AP = RP(71),
-       fP = RP(1337),
+     var Lt = ht(64),
+       Rt = ht(1330),
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2434-L2454` → after: `L2445-L2465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2445-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2445-L2465) · [Before (L2434-L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2434-L2454)

```diff
-       SP = RP(43340),
-       GP = RP(40473),
-       lP = RP(1706),
-       wP = RP(37115),
-       IP = RP(2486),
-       gP = RP(2475),
-       jP = RP(6957),
-       vP = RP(3816),
-       yP = RP(2367),
-       zP = RP(6177),
-       pP = RP(4739),
-       xP = RP(1781),
-       LP = RP(1548),
-       HP = RP(1554),
-       ZP = RP(16),
-       nP = RP(2460),
- ... (5 more removed lines; see GitHub link above)
+       bt = ht(43641),
+       Ut = ht(40774),
+       Gt = ht(1679),
+       et = ht(37449),
+       kt = ht(2468),
+       mt = ht(2456),
+       Tt = ht(7235),
+       Ot = ht(3896),
+       rt = ht(2357),
+       ft = ht(6450),
+       Kt = ht(4837),
+       it = ht(1760),
+       qt = ht(1516),
+       ot = ht(1526),
+       It = ht(22),
+       Qt = ht(2444),
+ ... (5 more added lines; see GitHub link above)
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2456` → after: `L2467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2467) · [Before (L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2456)

```diff
-       [SP.c]: {
+       [bt.d]: {
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2459` → after: `L2470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2470) · [Before (L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2459)

```diff
-         liveFlag: aP.s
+         liveFlag: Mt.r
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2467-L2477` → after: `L2478-L2488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2478-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2478-L2488) · [Before (L2467-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2467-L2477)

```diff
-       return null !== (JP = (0, YP.b)(RP, PP)) && void 0 !== JP ? JP : null
-     }
-     var mP = RP(42420),
-       OP = RP(2060),
-       rP = RP(4278);
-     var XP = RP(3825),
-       oP = RP(2404),
-       NP = RP(1600),
-       cP = RP(1500),
-       FP = RP(4214),
-       kP = RP(1536);
+       return null !== (pt = (0, Ct.b)(ht, tt)) && void 0 !== pt ? pt : null
+     }
+     var Xt = ht(42693),
+       st = ht(2066),
+       dt = ht(4344);
+     var Wt = ht(3907),
+       ut = ht(2391),
+       Pt = ht(1565),
+       gt = ht(1472),
+       Ft = ht(4269),
+       nt = ht(1504);
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2484` → after: `L2495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2495) · [Before (L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2484)

```diff
-       return null !== (PP = null === (JP = WP(SP.c)) || void 0 === JP ? void 0 : JP.price) && void 0 !== PP ? PP : null
+       return null !== (tt = null === (pt = lt(bt.d)) || void 0 === pt ? void 0 : pt.price) && void 0 !== tt ? tt : null
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2520` → after: `L2531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2531) · [Before (L2520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2520)

```diff
-           (0, OP.i)({
+           (0, st.g)({
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2525` → after: `L2536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2536) · [Before (L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2525)

```diff
-           (0, OP.i)({
+           (0, st.g)({
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2531` → after: `L2542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2542) · [Before (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2531)

```diff
-           (0, OP.i)({
+           (0, st.g)({
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2537` → after: `L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2548) · [Before (L2537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2537)

```diff
-             const RP = null !== (PP = null === (JP = FP.premiumCurrencyWalletStore.getState().data) || void 0 === JP ? void 0 : JP.balance) && void 0 !== PP ? PP : null,
+             const ht = null !== (tt = null === (pt = Ft.premiumCurrencyWalletStore.getState().data) || void 0 === pt ? void 0 : pt.balance) && void 0 !== tt ? tt : null,
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2544-L2545` → after: `L2555-L2556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2555-L2556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2555-L2556) · [Before (L2544-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2544-L2545)

```diff
-             return null === AP ? null : await (0, rP.i)(JP, RP, AP.price, `inGameItem:${PP}`) ? AP.price : null
-           })(SP.c, sP("mapPick:confirmTitle", {
+             return null === Lt ? null : await (0, dt.h)(pt, ht, Lt.price, `inGameItem:${tt}`) ? Lt.price : null
+           })(bt.d, At("mapPick:confirmTitle", {
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2549` → after: `L2560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2560) · [Before (L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2549)

```diff
-             src: `/textures/games/${RP}/${GP}`
+             src: `/textures/games/${ht}/${Ut}`
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2551` → after: `L2562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2562) · [Before (L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2551)

```diff
-             (0, OP.i)({
+             (0, st.g)({
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2553` → after: `L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2564) · [Before (L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2553)

```diff
-               value: null !== PP ? "buy" : null !== wP && void 0 !== wP ? wP : "unknown"
+               value: null !== tt ? "buy" : null !== et && void 0 !== et ? et : "unknown"
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2589` → after: `L2600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2600) · [Before (L2589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2589)

```diff
-         children: [(0, kP.jsx)(XP.g, {}), JP]
+         children: [(0, nt.jsx)(Wt.f, {}), pt]
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2606-L2607` → after: `L2617-L2618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2617-L2618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2617-L2618) · [Before (L2606-L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2606-L2607)

```diff
-         ...(0, TP.f)(AP, "pointerup"),
-         children: [(0, kP.jsx)(lP.b, {
+         ...(0, Bt.g)(Lt, "pointerup"),
+         children: [(0, nt.jsx)(Gt.e, {
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2635-L2636` → after: `L2646-L2647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2646-L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2646-L2647) · [Before (L2635-L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2635-L2636)

```diff
-             ...(0, TP.f)(fP, "pointerup"),
-             children: [(0, kP.jsx)(lP.b, {
+             ...(0, Bt.g)(Rt, "pointerup"),
+             children: [(0, nt.jsx)(Gt.e, {
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2646` → after: `L2657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2657) · [Before (L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2646)

```diff
-               src: `/textures/games/${RP}/${sP}`,
+               src: `/textures/games/${ht}/${At}`,
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2666` → after: `L2677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2677) · [Before (L2666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2666)

```diff
-         ...(0, TP.f)(fP, "pointerup"),
+         ...(0, Bt.g)(Rt, "pointerup"),
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2690-L2691` → after: `L2701-L2702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2701-L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2701-L2702) · [Before (L2690-L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2690-L2691)

```diff
-       } = (0, DP.A)(), fP = null === (JP = (0, nP.l)("players").byId[RP]) || void 0 === JP ? void 0 : JP.name, sP = fP ? AP("mapPick:addedBy", {
-         player: (0, cP.h)(fP, oP.gameBridge.latest("hiddenPlayerNames"))
+       } = (0, Yt.A)(), Rt = null === (pt = (0, Qt.i)("players").byId[ht]) || void 0 === pt ? void 0 : pt.name, At = Rt ? Lt("mapPick:addedBy", {
+         player: (0, gt.g)(Rt, ut.gameBridge.latest("hiddenPlayerNames"))
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2695` → after: `L2706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2706) · [Before (L2695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2695)

```diff
-         children: [(0, kP.jsx)(lP.b, {
+         children: [(0, nt.jsx)(Gt.e, {
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2703-L2707` → after: `L2714-L2718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2714-L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2714-L2718) · [Before (L2703-L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2703-L2707)

```diff
-     var VP = RP(4003),
-       EP = RP(2556),
-       uP = RP(5573),
-       PJ = RP(1348),
-       JJ = RP(23);
+     var St = ht(4079),
+       Jt = ht(2518),
+       tp = ht(5789),
+       pp = ht(1339),
+       hp = ht(26);
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2719-L2720` → after: `L2730-L2731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2730-L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2730-L2731) · [Before (L2719-L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2719-L2720)

```diff
-       const PP = (0, LP.o)();
-       return 1 === PP.length && PP[0] === wJ && ((0, LP.p)(wJ), !0)
+       const tt = (0, qt.s)();
+       return 1 === tt.length && tt[0] === kp && ((0, qt.u)(kp), !0)
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2736` → after: `L2747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2747) · [Before (L2736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2736)

```diff
-       } = (0, DP.A)(), oP = nP > 1, cP = (0, IP.e)(), FP = !oP && cP, [qP, QP] = (0, AP.useState)(null), CP = (0, xP.l)(hP.d, YP.getView()), {
+       } = (0, Yt.A)(), ut = Qt > 1, gt = (0, kt.g)(), Ft = !ut && gt, [vt, xt] = (0, Lt.useState)(null), Ht = (0, it.i)(Dt.e, Ct.getView()), {
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2741` → after: `L2752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2752) · [Before (L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2741)

```diff
-       } = (0, ZP.q)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), yJ = function(PP, JP) {
+       } = (0, It.l)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), fp = function(tt, pt) {
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2750` → after: `L2761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2761) · [Before (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2750)

```diff
-                   fP = (0, EP.e)(PP) && !PP.closest(".HudPreviewStage");
+                   Rt = (0, Jt.b)(tt) && !tt.closest(".HudPreviewStage");
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2754-L2755` → after: `L2765-L2766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2765-L2766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2765-L2766) · [Before (L2754-L2755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2754-L2755)

```diff
-               SP = JP && ((0, PJ.m)(window.innerWidth, window.innerHeight) || matchMedia(PJ.e).matches);
-             let GP = sP ? sJ : fJ;
+               bt = pt && ((0, pp.q)(window.innerWidth, window.innerHeight) || matchMedia(pp.i).matches);
+             let Ut = At ? bp : Ap;
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2760` → after: `L2771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2771) · [Before (L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2760)

```diff
-             for (const PP of AP(SP ? GJ : lJ)) wP = Math.min(wP, PP.top);
+             for (const tt of Lt(bt ? Gp : ep)) et = Math.min(et, tt.top);
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2765` → after: `L2776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2776) · [Before (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2765)

```diff
-             fP((PP => (null === PP || void 0 === PP ? void 0 : PP.top) === IP.top && PP.bottom === IP.bottom ? PP : IP))
+             Rt((tt => (null === tt || void 0 === tt ? void 0 : tt.top) === kt.top && tt.bottom === kt.bottom ? tt : kt))
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2774` → after: `L2785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2785) · [Before (L2774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2774)

```diff
-           const GP = [(0, JJ.o)(VP.f, sP), (0, JJ.o)(uP.e, sP)];
+           const Ut = [(0, hp.o)(St.f, At), (0, hp.o)(tp.c, At)];
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2785` → after: `L2796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2796) · [Before (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2785)

```diff
-           return (0, NP.m)(aP.s, {
+           return (0, Pt.h)(Mt.r, {
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2788` → after: `L2799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2799) · [Before (L2788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2788)

```diff
-             dP = null !== JP && void 0 !== JP ? JP : dP, PP && RP(!0 === dP)
+             yt = null !== pt && void 0 !== pt ? pt : yt, tt && ht(!0 === yt)
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2797` → after: `L2808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2808) · [Before (L2797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2797)

```diff
-           PP && !JP.current && (JP.current = !0, (0, OP.i)({
+           tt && !pt.current && (pt.current = !0, (0, st.g)({
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2802` → after: `L2813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2813) · [Before (L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2802)

```diff
-       const ZJ = (0, pP.d)(),
+       const Qp = (0, Kt.c)(),
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2804` → after: `L2815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2815) · [Before (L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2804)

```diff
-       (0, zP.e)(!0, nJ, wJ, !0);
+       (0, ft.b)(!0, Yp, kp, !0);
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2810` → after: `L2821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2821) · [Before (L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2810)

```diff
-           PP.isTrusted && "mouse" === PP.pointerType && PP.target === (null === (JP = (0, HP.U)().gameRender()) || void 0 === JP ? void 0 : JP.canvas) && gJ() && YP.setHidden(!0)
+           tt.isTrusted && "mouse" === tt.pointerType && tt.target === (null === (pt = (0, ot.O)().gameRender()) || void 0 === pt ? void 0 : pt.canvas) && Tp() && Ct.setHidden(!0)
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2822` → after: `L2833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2833) · [Before (L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2822)

```diff
-         TJ && (0, gP.e)()
+         Dp && (0, mt.f)()
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2824-L2826` → after: `L2835-L2837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2835-L2837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2835-L2837) · [Before (L2824-L2826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2824-L2826)

```diff
-       const hJ = null !== (JP = null !== (RP = CP.pending) && void 0 !== RP ? RP : null === (fP = LP.find((PP => PP[6]))) || void 0 === fP ? void 0 : fP[0]) && void 0 !== JP ? JP : null,
-         aJ = null !== (jP = null === (vP = LP.find((PP => PP[0] === hJ))) || void 0 === vP ? void 0 : vP[1]) && void 0 !== jP ? jP : null;
-       return jJ ? null : CP.hidden ? (0, kP.jsx)(GP.f, {
+       const Mp = null !== (pt = null !== (ht = Ht.pending) && void 0 !== ht ? ht : null === (Rt = qt.find((tt => tt[6]))) || void 0 === Rt ? void 0 : Rt[0]) && void 0 !== pt ? pt : null,
+         Cp = null !== (Tt = null === (Ot = qt.find((tt => tt[0] === Mp))) || void 0 === Ot ? void 0 : Ot[1]) && void 0 !== Tt ? Tt : null;
+       return Op ? null : Ht.hidden ? (0, nt.jsx)(Ut.i, {
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2831` → after: `L2842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2842) · [Before (L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2831)

```diff
-           ...(0, TP.f)((() => {
+           ...(0, Bt.g)((() => {
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2839` → after: `L2850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2850) · [Before (L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2839)

```diff
-             children: null !== aJ && void 0 !== aJ ? aJ : XP("clientGameLobby:notVoted")
+             children: null !== Cp && void 0 !== Cp ? Cp : Wt("clientGameLobby:notVoted")
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2842` → after: `L2853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2853) · [Before (L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2842)

```diff
-             children: [XP("clientGameLobby:voteInShop"), (0, kP.jsx)(yP.b, {
+             children: [Wt("clientGameLobby:voteInShop"), (0, nt.jsx)(rt.e, {
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2846` → after: `L2857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2857) · [Before (L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2846)

```diff
-           }), (0, kP.jsx)(lP.b, {
+           }), (0, nt.jsx)(Gt.e, {
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2871` → after: `L2882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2882) · [Before (L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2871)

```diff
-             }), FP && (0, kP.jsx)(wP.d, {
+             }), Ft && (0, nt.jsx)(et.b, {
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2880` → after: `L2891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2891) · [Before (L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2880)

```diff
-                 (0, gP.d)()
+                 (0, mt.b)()
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2891` → after: `L2902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2902) · [Before (L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2891)

```diff
-               ...(0, TP.f)((() => {
+               ...(0, Bt.g)((() => {
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2894` → after: `L2905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2905) · [Before (L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2894)

```diff
-               children: [XP("clientGameLobby:hide"), (0, kP.jsx)(lP.b, {
+               children: [Wt("clientGameLobby:hide"), (0, nt.jsx)(Gt.e, {
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2914` → after: `L2925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2925) · [Before (L2914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2914)

```diff
-               chance: (0, SP.m)(LP, JP),
+               chance: (0, bt.l)(qt, pt),
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2949` → after: `L2960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2960) · [Before (L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2949)

```diff
-         ...(0, TP.f)((() => {
+         ...(0, Bt.g)((() => {
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2954` → after: `L2965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2965) · [Before (L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2954)

```diff
-           children: [null !== HP && (0, kP.jsx)(jP.e, {
+           children: [null !== ot && (0, nt.jsx)(Tt.b, {
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2960` → after: `L2971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2971) · [Before (L2960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2960)

```diff
-             src: `/textures/games/${wP}/${pP}`,
+             src: `/textures/games/${et}/${Kt}`,
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2977` → after: `L2988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2988) · [Before (L2977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2977)

```diff
-             children: (0, kP.jsx)(lP.b, {
+             children: (0, nt.jsx)(Gt.e, {
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2988` → after: `L2999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R2999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L2999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2999) · [Before (L2988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2988)

```diff
-             children: [LP.length, (0, kP.jsx)(lP.b, {
+             children: [qt.length, (0, nt.jsx)(Gt.e, {
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L2996` → after: `L3007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3007) · [Before (L2996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L2996)

```diff
-               width: `${RP}%`
+               width: `${ht}%`
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3017` → after: `L3028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3028) · [Before (L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3017)

```diff
-       const RP = (0, nP.l)("players");
+       const ht = (0, Qt.i)("players");
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3023` → after: `L3034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3034) · [Before (L3023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3023)

```diff
-           return AP && (0, kP.jsx)(vP.b, {
+           return Lt && (0, nt.jsx)(Ot.d, {
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3030` → after: `L3041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3041) · [Before (L3030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3030)

```diff
-   43347: (PP, JP, RP) => {
+   43650: (tt, pt, ht) => {
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3032-L3034` → after: `L3043-L3045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3043-L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3043-L3045) · [Before (L3032-L3034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3032-L3034)

```diff
-       f: () => jP,
-       b: () => yP,
-       c: () => vP
+       k: () => Tt,
+       e: () => rt,
+       g: () => Ot
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3036` → after: `L3047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3047) · [Before (L3036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3036)

```diff
-     var AP = RP(1337),
+     var Lt = ht(1330),
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3038-L3044` → after: `L3049-L3055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3049-L3055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3049-L3055) · [Before (L3038-L3044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3038-L3044)

```diff
-       sP = RP(1706),
-       SP = RP(1784),
-       GP = RP(6166),
-       lP = RP(6963),
-       wP = RP(3902),
-       IP = RP(43350),
-       gP = RP(1536);
+       At = ht(1679),
+       bt = ht(1762),
+       Ut = ht(6434),
+       Gt = ht(7243),
+       et = ht(3981),
+       kt = ht(43656),
+       mt = ht(1504);
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3056-L3057` → after: `L3067-L3068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3067-L3068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3067-L3068) · [Before (L3056-L3057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3056-L3057)

```diff
-       return (0, gP.jsx)(GP.e, {
-         close: wP.s,
+       return (0, mt.jsx)(Ut.b, {
+         close: et.j,
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3070` → after: `L3081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3081) · [Before (L3070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3070)

```diff
-               children: [(0, gP.jsx)(sP.b, {
+               children: [(0, mt.jsx)(At.e, {
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3076` → after: `L3087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3087) · [Before (L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3076)

```diff
-             }), (0, gP.jsx)(SP.g, {
+             }), (0, mt.jsx)(bt.k, {
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3078` → after: `L3089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3089) · [Before (L3078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3078)

```diff
-               onClick: wP.s
+               onClick: et.j
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3135` → after: `L3146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3146) · [Before (L3135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3135)

```diff
-             children: [GP, (0, gP.jsx)(IP.e, {
+             children: [Ut, (0, mt.jsx)(kt.b, {
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3151` → after: `L3162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3162) · [Before (L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3151)

```diff
-   43411: (PP, JP, RP) => {
+   43727: (tt, pt, ht) => {
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3153` → after: `L3164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3164) · [Before (L3153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3153)

```diff
-       e: () => wP
+       b: () => et
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3155` → after: `L3166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3166) · [Before (L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3155)

```diff
-     var AP = RP(1337),
+     var Lt = ht(1330),
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3157-L3158` → after: `L3168-L3169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3168-L3169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3168-L3169) · [Before (L3157-L3158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3157-L3158)

```diff
-       sP = RP(1706),
-       SP = RP(1536);
+       At = ht(1679),
+       bt = ht(1504);
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3189` → after: `L3200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3200) · [Before (L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3189)

```diff
-           children: [AP && (0, SP.jsx)(sP.b, {
+           children: [Lt && (0, bt.jsx)(At.e, {
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3196` → after: `L3207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3207) · [Before (L3196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3196)

```diff
-   43405: (PP, JP, RP) => {
+   43723: (tt, pt, ht) => {
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3200-L3203` → after: `L3211-L3214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3211-L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3211-L3214) · [Before (L3200-L3203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3200-L3203)

```diff
-     var AP = RP(1706),
-       fP = RP(43411),
-       sP = RP(43350),
-       SP = RP(1536);
+     var Lt = ht(1679),
+       Rt = ht(43727),
+       At = ht(43656),
+       bt = ht(1504);
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3217` → after: `L3228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3228) · [Before (L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3217)

```diff
-           children: (0, SP.jsx)(sP.e, {
+           children: (0, bt.jsx)(At.b, {
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3222` → after: `L3233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3233) · [Before (L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3222)

```diff
-           children: (0, SP.jsx)(AP.b, {
+           children: (0, bt.jsx)(Lt.e, {
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3237` → after: `L3248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3248) · [Before (L3237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3237)

```diff
-         }), (0, SP.jsx)(fP.e, {
+         }), (0, bt.jsx)(Rt.b, {
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3245` → after: `L3256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3256) · [Before (L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3245)

```diff
-   43350: (PP, JP, RP) => {
+   43656: (tt, pt, ht) => {
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3248-L3252` → after: `L3262-L3263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3262-L3263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3262-L3263) · [Before (L3248-L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3248-L3252)

```diff
-       h: () => zP,
-       i: () => yP,
-       l: () => jP,
-       m: () => vP,
-       o: () => IP
+       g: () => Ot,
+       k: () => kt
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3254-L3255` → after: `L3265-L3266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3265-L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3265-L3266) · [Before (L3254-L3255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3254-L3255)

```diff
-     var AP = RP(71),
-       fP = RP(1337),
+     var Lt = ht(64),
+       Rt = ht(1330),
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3257-L3260` → after: `L3268-L3271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3268-L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3268-L3271) · [Before (L3257-L3260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3257-L3260)

```diff
-       SP = RP(2460),
-       GP = RP(3816),
-       lP = RP(1500),
-       wP = RP(1536);
+       bt = ht(2444),
+       Ut = ht(3896),
+       Gt = ht(1472),
+       et = ht(1504);
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3263-L3264` → after: `L3274-L3275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3274-L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3274-L3275) · [Before (L3263-L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3263-L3264)

```diff
-       const PP = (0, SP.l)("hiddenPlayerNames");
-       return (0, AP.useCallback)((JP => "" === JP ? "" : (0, lP.h)(JP, PP)), [PP])
+       const tt = (0, bt.i)("hiddenPlayerNames");
+       return (0, Lt.useCallback)((pt => "" === pt ? "" : (0, Gt.g)(pt, tt)), [tt])
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3272-L3274` → after: `L3283-L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3283-L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3283-L3285) · [Before (L3272-L3274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3272-L3274)

```diff
-       const AP = null === (JP = (0, SP.l)("players").byId[RP]) || void 0 === JP ? void 0 : JP.cosmetics;
-       return (0, wP.jsx)(GP.b, {
-         cosmetics: null !== AP && void 0 !== AP ? AP : {}
+       const Lt = null === (pt = (0, bt.i)("players").byId[ht]) || void 0 === pt ? void 0 : pt.cosmetics;
+       return (0, et.jsx)(Ut.d, {
+         cosmetics: null !== Lt && void 0 !== Lt ? Lt : {}
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3279` → after: `L3290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3290) · [Before (L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3279)

```diff
-       return (0, SP.i)("players", (PP => PP.localId))
+       return (0, bt.h)("players", (tt => tt.localId))
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3283` → after: `L3294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3294) · [Before (L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3283)

```diff
-       return (0, SP.i)("connectedGame", (PP => PP.replay))
+       return (0, bt.h)("connectedGame", (tt => tt.replay))
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3317` → after: `L3328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3328) · [Before (L3317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3317)

```diff
-   43402: (PP, JP, RP) => {
+   43714: (tt, pt, ht) => {
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3319` → after: `L3330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3330) · [Before (L3319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3319)

```diff
-       c: () => sP
+       e: () => At
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3321-L3322` → after: `L3332-L3333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3332-L3333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3332-L3333) · [Before (L3321-L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3321-L3322)

```diff
-     var AP = RP(71),
-       fP = RP(3902);
+     var Lt = ht(64),
+       Rt = ht(3981);
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3327` → after: `L3338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3338) · [Before (L3327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3327)

```diff
-         const JP = (0, fP.L)(fP.E);
+         const pt = (0, Rt.D)(Rt.x);
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3329` → after: `L3340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3340) · [Before (L3329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3329)

```diff
-           JP(), (0, fP.q)()
+           pt(), (0, Rt.i)()
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3334` → after: `L3345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3345) · [Before (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3334)

```diff
-   43398: (PP, JP, RP) => {
+   43706: (tt, pt, ht) => {
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3336-L3337` → after: `L3347-L3348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3347-L3348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3347-L3348) · [Before (L3336-L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3336-L3337)

```diff
-       c: () => sP,
-       e: () => SP
+       e: () => At,
+       g: () => bt
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3339` → after: `L3350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3350) · [Before (L3339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3339)

```diff
-     var AP = RP(71);
+     var Lt = ht(64);
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3358` → after: `L3369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3369) · [Before (L3358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3358)

```diff
-   43377: (PP, JP, RP) => {
+   43692: (tt, pt, ht) => {
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3360` → after: `L3371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3371) · [Before (L3360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3360)

```diff
-       c: () => lP
+       d: () => Gt
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3362-L3364` → after: `L3373-L3375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3373-L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3373-L3375) · [Before (L3362-L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3362-L3364)

```diff
-     var AP = RP(71),
-       fP = RP(37305),
-       sP = RP(2160);
+     var Lt = ht(64),
+       Rt = ht(37614),
+       At = ht(2169);
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3373` → after: `L3384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3384) · [Before (L3373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3373)

```diff
-             RP = PP, null === PP ? document.body.style.removeProperty(SP) : document.body.style.setProperty(SP, `${PP}px`)
+             ht = tt, null === tt ? document.body.style.removeProperty(bt) : document.body.style.setProperty(bt, `${tt}px`)
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3380-L3381` → after: `L3391-L3392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3391-L3392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3391-L3392) · [Before (L3380-L3381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3380-L3381)

```diff
-               wP = SP.getBoundingClientRect().top - (null !== (JP = RP) && void 0 !== JP ? JP : lP);
-             AP(Math.max(Math.ceil(lP), Math.ceil(PP.getBoundingClientRect().bottom + fP.e - wP)))
+               et = bt.getBoundingClientRect().top - (null !== (pt = ht) && void 0 !== pt ? pt : Gt);
+             Lt(Math.max(Math.ceil(Gt), Math.ceil(tt.getBoundingClientRect().bottom + Rt.c - et)))
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3385` → after: `L3396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3396) · [Before (L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3385)

```diff
-         const IP = document.querySelector(`.InGameUi .${fP.l}`);
+         const kt = document.querySelector(`.InGameUi .${Rt.i}`);
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3392` → after: `L3403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3403) · [Before (L3392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3392)

```diff
-   43393: (PP, JP, RP) => {
+   43698: (tt, pt, ht) => {
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3394` → after: `L3405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3405) · [Before (L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3394)

```diff
-       e: () => fP
+       c: () => Rt
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3396` → after: `L3407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3407) · [Before (L3396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3396)

```diff
-     var AP = RP(71);
+     var Lt = ht(64);
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3410` → after: `L3421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3421) · [Before (L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3410)

```diff
-   39959: (PP, JP, RP) => {
+   40267: (tt, pt, ht) => {
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3412-L3413` → after: `L3423-L3424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3423-L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3423-L3424) · [Before (L3412-L3413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3412-L3413)

```diff
-       b: () => fP,
-       c: () => sP
+       d: () => Rt,
+       h: () => At
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3415` → after: `L3426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3426) · [Before (L3415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3415)

```diff
-     var AP = RP(71);
+     var Lt = ht(64);
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3448` → after: `L3459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3459) · [Before (L3448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3448)

```diff
-   43340: (PP, JP, RP) => {
+   43641: (tt, pt, ht) => {
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3450-L3451` → after: `L3461-L3463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3461-L3463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3461-L3463) · [Before (L3450-L3451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3450-L3451)

```diff
-       c: () => GP,
-       g: () => sP,
+       d: () => Ut,
+       h: () => At,
+       i: () => bt,
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L3453-L3454` → after: `L3465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R3465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L3465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3465) · [Before (L3453-L3454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L3453-L3454)

```diff
-       l: () => AP,
-       m: () => fP
+       l: () => Rt
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-536fb9ddb5a84396943060d99eb7d00fea1e263d557b2f78a5a09e2a3f4267ec)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-536fb9ddb5a84396943060d99eb7d00fea1e263d557b2f78a5a09e2a3f4267ecR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-536fb9ddb5a84396943060d99eb7d00fea1e263d557b2f78a5a09e2a3f4267ec) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js#L4)

```diff
-   43815: (PP, JP, RP) => {
+   44123: (tt, pt, ht) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (112 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4)

```diff
-   6897: (PP, JP, RP) => {
+   7179: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7)

```diff
-       g: () => xP
+       h: () => it
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9)

```diff
-     var AP = RP(1337),
+     var Lt = ht(1330),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11-L17` → after: `L11-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11-L17) · [Before (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11-L17)

```diff
-       sP = RP(71),
-       SP = RP(1442),
-       GP = RP(6900),
-       lP = RP(2359),
-       wP = RP(3867),
-       IP = RP(6908),
-       gP = RP(1536);
+       At = ht(64),
+       bt = ht(1418),
+       Ut = ht(7186),
+       Gt = ht(2353),
+       et = ht(3941),
+       kt = ht(7193),
+       mt = ht(1504);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L35)

```diff
-           "--word-delay": `${JP.delayMs}ms`
+           "--word-delay": `${pt.delayMs}ms`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L37-L38` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L37-L38) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L37-L38)

```diff
-         children: (0, gP.jsx)(GP.c, {
-           text: "icon" === JP.kind ? `[[${JP.icon}]]` : JP.text
+         children: (0, mt.jsx)(Ut.b, {
+           text: "icon" === pt.kind ? `[[${pt.icon}]]` : pt.text
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L49)

```diff
-       } = (0, SP.A)(), AP = (0, sP.useMemo)((() => (0, IP.e)((0, IP.i)(JP).plan.pieces)), [JP, RP.code]);
+       } = (0, bt.A)(), Lt = (0, At.useMemo)((() => (0, kt.b)((0, kt.e)(pt).plan.pieces)), [pt, ht.code]);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L54)

```diff
-         children: [JP.speakerName && (0, gP.jsx)(lP.d, {
+         children: [pt.speakerName && (0, mt.jsx)(Gt.c, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L82)

```diff
-   6900: (PP, JP, RP) => {
+   7186: (tt, pt, ht) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L84)

```diff
-       c: () => GP
+       b: () => Ut
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L86-L89` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L86-L89) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L86-L89)

```diff
-     var AP = RP(71),
-       fP = RP(445),
-       sP = RP(2537),
-       SP = RP(1536);
+     var Lt = ht(64),
+       Rt = ht(424),
+       At = ht(2509),
+       bt = ht(1504);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L97-L98` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L97-L98) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L97-L98)

```diff
-       return (0, fP.nc)(JP).forEach(((PP, JP) => {
-         if ("string" === typeof PP || !(0, sP.h)(PP.icon)) return void(GP += "string" === typeof PP ? PP : PP.icon);
+       return (0, Rt.mc)(pt).forEach(((tt, pt) => {
+         if ("string" === typeof tt || !(0, At.f)(tt.icon)) return void(Ut += "string" === typeof tt ? tt : tt.icon);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L107) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L107)

```diff
-               children: (0, SP.jsx)(sP.d, {
+               children: (0, bt.jsx)(At.e, {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L119)

```diff
-   37095: (PP, JP, RP) => {
+   37430: (tt, pt, ht) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L121)

```diff
-       e: () => sP
+       c: () => At
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L123-L124` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L123-L124) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L123-L124)

```diff
-     var AP = RP(6171),
-       fP = RP(6177);
+     var Lt = ht(6443),
+       Rt = ht(6450);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L135` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L135) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L135)

```diff
-       return (0, fP.e)(!0, RP, sP, lP), (0, AP.c)(GP, RP), RP || SP ? JP : null
+       return (0, Rt.b)(!0, ht, At, Gt), (0, Lt.d)(Ut, ht), ht || bt ? pt : null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L138) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L138)

```diff
-   6908: (PP, JP, RP) => {
+   7193: (tt, pt, ht) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L140-L141` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L140-L141) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L140-L141)

```diff
-       e: () => oP,
-       i: () => XP
+       b: () => ut,
+       e: () => Wt
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L143-L144` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L143-L144) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L143-L144)

```diff
-     var AP = RP(6917),
-       fP = RP(445);
+     var Lt = ht(7195),
+       Rt = ht(424);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L155-L157` → after: `L155-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L155-L157) · [Before (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L155-L157)

```diff
-       zP = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${yP}$`),
-       pP = new RegExp(`[?\uff1f]${yP}$`),
-       xP = new RegExp(`[!\uff01]${yP}$`),
+       ft = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${rt}$`),
+       Kt = new RegExp(`[?\uff1f]${rt}$`),
+       it = new RegExp(`[!\uff01]${rt}$`),
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L160-L161` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L160-L161) · [Before (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L160-L161)

```diff
-       ZP = new RegExp(`[${HP}]`),
-       nP = new RegExp(`[${HP}]|[^${HP}]+`, "g"),
+       It = new RegExp(`[${ot}]`),
+       Qt = new RegExp(`[${ot}]|[^${ot}]+`, "g"),
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L176)

```diff
-       const fP = null !== (JP = RP.match(DP)) && void 0 !== JP ? JP : [];
+       const Rt = null !== (pt = ht.match(Yt)) && void 0 !== pt ? pt : [];
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L179)

```diff
-         const PP = null !== (sP = null === (SP = RP.match(/\p{L}/gu)) || void 0 === SP ? void 0 : SP.length) && void 0 !== sP ? sP : 0;
+         const tt = null !== (At = null === (bt = ht.match(/\p{L}/gu)) || void 0 === bt ? void 0 : bt.length) && void 0 !== At ? At : 0;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L198-L199` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L198-L199) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L198-L199)

```diff
-       const vP = JP && (0, AP.i)(JP),
-         yP = null !== (RP = null === vP || void 0 === vP ? void 0 : vP.syllableMs) && void 0 !== RP ? RP : AP.c,
+       const Ot = pt && (0, Lt.l)(pt),
+         rt = null !== (ht = null === Ot || void 0 === Ot ? void 0 : Ot.syllableMs) && void 0 !== ht ? ht : Lt.d,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L202` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L202) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L202)

```diff
-           for (const AP of (0, fP.nc)(PP))
+           for (const Lt of (0, Rt.mc)(tt))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L222) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L222)

```diff
-                 for (const fP of null !== (RP = PP.match(nP)) && void 0 !== RP ? RP : []) {
+                 for (const Rt of null !== (ht = tt.match(Qt)) && void 0 !== ht ? ht : []) {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L249` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L249) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L249)

```diff
-         const PP = null !== (OP = null === (rP = AP.at(-1)) || void 0 === rP ? void 0 : rP.text) && void 0 !== OP ? OP : "",
+         const tt = null !== (st = null === (dt = Lt.at(-1)) || void 0 === dt ? void 0 : dt.text) && void 0 !== st ? st : "",
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L263) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L263)

```diff
-             SP += TP(`${aP(xP.text)}|${fP}`) * sP.variationSemitones;
+             bt += Bt(`${Mt(it.text)}|${Rt}`) * At.variationSemitones;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L275)

```diff
-           mP += AP * yP + (zP.test(xP.text) ? SP : LP.test(xP.text) ? sP : 0)
+           Xt += Lt * rt + (ft.test(it.text) ? bt : qt.test(it.text) ? At : 0)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L279)

```diff
-         pieces: HP.map((PP => "space" === PP.kind ? PP : "icon" === PP.kind ? {
+         pieces: ot.map((tt => "space" === tt.kind ? tt : "icon" === tt.kind ? {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L291-L293` → after: `L291-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L291-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L291-L293) · [Before (L291-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L291-L293)

```diff
-     var WP = RP(1442),
-       mP = RP(1486),
-       OP = RP(2412);
+     var lt = ht(1418),
+       Xt = ht(1460),
+       st = ht(2395);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L297-L298` → after: `L297-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L297-L298) · [Before (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L297-L298)

```diff
-       const JP = mP.g.get().getCurrentLanguageCode();
-       return (0, WP.t)(JP, PP.translationKey, (0, WP.q)(PP.params, OP.b.shown))
+       const pt = Xt.f.get().getCurrentLanguageCode();
+       return (0, lt.r)(pt, tt.translationKey, (0, lt.q)(tt.params, st.e.shown))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L302-L303` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L302-L303) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L302-L303)

```diff
-       const JP = void 0 === PP.voice ? null : (0, AP.l)(PP.voice),
-         RP = JP && (0, AP.i)(JP);
+       const pt = void 0 === tt.voice ? null : (0, Lt.n)(tt.voice),
+         ht = pt && (0, Lt.l)(pt);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L320) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L320)

```diff
-   42452: (PP, JP, RP) => {
+   42734: (tt, pt, ht) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L356) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L356)

```diff
-       d: () => AP
+       e: () => Lt
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L359` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L359) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L359)

```diff
-   11235: (PP, JP, RP) => {
+   11528: (tt, pt, ht) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L362)

```diff
-       h: () => lP
+       g: () => Gt
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L364-L366` → after: `L364-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L364-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L364-L366) · [Before (L364-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L364-L366)

```diff
-     var AP = RP(16),
-       fP = RP(1637),
-       sP = RP(115);
+     var Lt = ht(22),
+       Rt = ht(1613),
+       At = ht(97);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L426` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L426) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L426)

```diff
-           fP = null !== JP && void 0 !== JP ? JP : AP.pattern;
+           Rt = null !== pt && void 0 !== pt ? pt : Lt.pattern;
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L429` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L429) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L429)

```diff
-         sP - this.lastAnyAt < 40 && AP.priority < this.playingPriority || sP - (null !== (RP = this.lastAt.get(PP)) && void 0 !== RP ? RP : -1 / 0) < AP.minGapMs || sP < this.playingUntil && AP.priority < this.playingPriority || (this.lastAt.set(PP, sP), this.lastAnyAt = sP, this … [truncated]
+         At - this.lastAnyAt < 40 && Lt.priority < this.playingPriority || At - (null !== (ht = this.lastAt.get(tt)) && void 0 !== ht ? ht : -1 / 0) < Lt.minGapMs || At < this.playingUntil && Lt.priority < this.playingPriority || (this.lastAt.set(tt, At), this.lastAnyAt = At, this … [truncated]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L436` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L436) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L436)

```diff
-       enabled: () => GP() && AP.e.get("isTouchScreen") && AP.e.get("clientEscMenuOptions").vibration && !(0, fP.d)()
+       enabled: () => Ut() && Lt.b.get("isTouchScreen") && Lt.b.get("clientEscMenuOptions").vibration && !(0, Rt.e)()
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L439) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L439)

```diff
-   42399: (PP, JP, RP) => {
+   42676: (tt, pt, ht) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L441-L442` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L441-L442) · [Before (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L441-L442)

```diff
-       c: () => sP,
-       g: () => yP
+       e: () => At,
+       h: () => rt
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L444-L445` → after: `L444-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L444-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L444-L445) · [Before (L444-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L444-L445)

```diff
-     var AP = RP(898),
-       fP = RP(41567);
+     var Lt = ht(864),
+       Rt = ht(41846);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L459-L460` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L459-L460) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L459-L460)

```diff
-         Rg: .5,
-         SsP: !1
+         He: .5,
+         JRt: !1
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L473-L474` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L473-L474) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L473-L474)

```diff
-         Rg: .5,
-         SsP: !1
+         He: .5,
+         JRt: !1
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L478-L479` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L478-L479) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L478-L479)

```diff
-           width: AP.d.Zx,
-           height: AP.d.nx
+           width: Lt.e.Bi,
+           height: Lt.e.Di
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L482-L483` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L482-L483) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L482-L483)

```diff
-           width: AP.d.Zx + .4,
-           height: AP.d.nx + .6
+           width: Lt.e.Bi + .4,
+           height: Lt.e.Di + .6
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L485-L488` → after: `L485-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L485-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L485-L488) · [Before (L485-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L485-L488)

```diff
-         eyeHeight: AP.d.nx * AP.d.playerEyeToHeightRatio,
-         rideHeight: AP.d.nx - .3,
-         Rg: .5,
-         SsP: !1
+         eyeHeight: Lt.e.Di * Lt.e.playerEyeToHeightRatio,
+         rideHeight: Lt.e.Di - .3,
+         He: .5,
+         JRt: !1
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L501-L502` → after: `L501-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L501-L502) · [Before (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L501-L502)

```diff
-         Rg: .5,
-         SsP: !1
+         He: .5,
+         JRt: !1
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L515-L516` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L515-L516) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L515-L516)

```diff
-         Rg: .5,
-         SsP: !1
+         He: .5,
+         JRt: !1
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L529-L530` → after: `L529-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L529-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L529-L530) · [Before (L529-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L529-L530)

```diff
-         Rg: .5,
-         SsP: !1
+         He: .5,
+         JRt: !1
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L543-L544` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L543-L544) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L543-L544)

```diff
-         Rg: .5,
-         SsP: !1
+         He: .5,
+         JRt: !1
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L550-L551` → after: `L550-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L550-L551) · [Before (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L550-L551)

```diff
-             width: AP.d.Zx,
-             height: AP.d.nx
+             width: Lt.e.Bi,
+             height: Lt.e.Di
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L554-L555` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L554-L555) · [Before (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L554-L555)

```diff
-             width: AP.d.Zx + .4,
-             height: AP.d.nx + .6
+             width: Lt.e.Bi + .4,
+             height: Lt.e.Di + .6
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L557-L560` → after: `L557-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L557-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L557-L560) · [Before (L557-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L557-L560)

```diff
-           eyeHeight: AP.d.nx * AP.d.playerEyeToHeightRatio,
-           rideHeight: AP.d.nx - .1,
-           Rg: fP.h.Rg,
-           SsP: !0
+           eyeHeight: Lt.e.Di * Lt.e.playerEyeToHeightRatio,
+           rideHeight: Lt.e.Di - .1,
+           He: Rt.f.He,
+           JRt: !0
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L576-L577` → after: `L576-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L576-L577) · [Before (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L576-L577)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L590-L591` → after: `L590-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L590-L591) · [Before (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L590-L591)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L604-L605` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L604-L605) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L604-L605)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L618-L619` → after: `L618-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L618-L619) · [Before (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L618-L619)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L633-L634` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L633-L634) · [Before (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L633-L634)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L647-L648` → after: `L647-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L647-L648) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L647-L648)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L664-L665` → after: `L664-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L664-L665) · [Before (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L664-L665)

```diff
-             width: AP.d.Zx,
-             height: AP.d.nx
+             width: Lt.e.Bi,
+             height: Lt.e.Di
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L668` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L668) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L668)

```diff
-             width: AP.d.Zx + .4,
+             width: Lt.e.Bi + .4,
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L673-L674` → after: `L673-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L673-L674) · [Before (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L673-L674)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L689-L690` → after: `L689-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L689-L690) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L689-L690)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L704-L705` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L704-L705) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L704-L705)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L719-L720` → after: `L719-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L719-L720) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L719-L720)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L740-L741` → after: `L740-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L740-L741) · [Before (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L740-L741)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L755-L756` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L755-L756) · [Before (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L755-L756)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L769-L770` → after: `L769-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L769-L770) · [Before (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L769-L770)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L774-L775` → after: `L774-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L774-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L774-L775) · [Before (L774-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L774-L775)

```diff
-             width: AP.d.Zx,
-             height: AP.d.nx
+             width: Lt.e.Bi,
+             height: Lt.e.Di
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L778-L779` → after: `L778-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L778-L779) · [Before (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L778-L779)

```diff
-             width: AP.d.Zx + .4,
-             height: AP.d.nx + .6
+             width: Lt.e.Bi + .4,
+             height: Lt.e.Di + .6
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L781-L784` → after: `L781-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L781-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L781-L784) · [Before (L781-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L781-L784)

```diff
-           eyeHeight: AP.d.nx * AP.d.playerEyeToHeightRatio,
-           rideHeight: AP.d.nx - .1,
-           Rg: .5,
-           SsP: !1
+           eyeHeight: Lt.e.Di * Lt.e.playerEyeToHeightRatio,
+           rideHeight: Lt.e.Di - .1,
+           He: .5,
+           JRt: !1
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L797-L798` → after: `L797-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L797-L798) · [Before (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L797-L798)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L802-L803` → after: `L802-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L802-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L802-L803) · [Before (L802-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L802-L803)

```diff
-             width: AP.d.Zx,
-             height: AP.d.nx
+             width: Lt.e.Bi,
+             height: Lt.e.Di
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L806-L807` → after: `L806-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L806-L807) · [Before (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L806-L807)

```diff
-             width: AP.d.Zx + .4,
-             height: AP.d.nx + .6
+             width: Lt.e.Bi + .4,
+             height: Lt.e.Di + .6
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L809-L812` → after: `L809-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L809-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L809-L812) · [Before (L809-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L809-L812)

```diff
-           eyeHeight: AP.d.nx * AP.d.playerEyeToHeightRatio,
-           rideHeight: AP.d.nx - .1,
-           Rg: .5,
-           SsP: !1
+           eyeHeight: Lt.e.Di * Lt.e.playerEyeToHeightRatio,
+           rideHeight: Lt.e.Di - .1,
+           He: .5,
+           JRt: !1
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L825-L826` → after: `L825-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L825-L826) · [Before (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L825-L826)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L839-L840` → after: `L839-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L839-L840) · [Before (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L839-L840)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L853-L854` → after: `L853-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L853-L854) · [Before (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L853-L854)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L867-L868` → after: `L867-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L867-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L867-L868) · [Before (L867-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L867-L868)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L881-L882` → after: `L881-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L881-L882) · [Before (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L881-L882)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L895-L896` → after: `L895-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L895-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L895-L896) · [Before (L895-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L895-L896)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L909-L910` → after: `L909-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L909-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L909-L910) · [Before (L909-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L909-L910)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L923-L924` → after: `L923-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L923-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L923-L924) · [Before (L923-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L923-L924)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L946-L947` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L946-L947) · [Before (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L946-L947)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L960-L961` → after: `L960-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L960-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L960-L961) · [Before (L960-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L960-L961)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L974-L975` → after: `L974-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L974-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L974-L975) · [Before (L974-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L974-L975)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L988-L989` → after: `L988-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L988-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L988-L989) · [Before (L988-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L988-L989)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1002-L1003` → after: `L1002-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1002-L1003) · [Before (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1002-L1003)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1017-L1018` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1017-L1018) · [Before (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1017-L1018)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1040-L1041` → after: `L1040-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1040-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1040-L1041) · [Before (L1040-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1040-L1041)

```diff
-           Rg: .5,
-           SsP: !1
+           He: .5,
+           JRt: !1
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1049` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1049) · [Before (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1049)

```diff
-   40934: (PP, JP, RP) => {
+   41186: (tt, pt, ht) => {
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1051` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1051) · [Before (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1051)

```diff
-       b: () => AP
+       c: () => Lt
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1213` → after: `L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1213) · [Before (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1213)

```diff
-   41715: (PP, JP, RP) => {
+   41982: (tt, pt, ht) => {
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1215` → after: `L1215-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1215-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1215-L1216) · [Before (L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1215)

```diff
-       d: () => pP,
+       c: () => Kt,
+       g: () => ft,
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1217-L1223` → after: `L1218-L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1218-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1218-L1223) · [Before (L1217-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1217-L1223)

```diff
-       l: () => HP,
-       p: () => vP,
-       t: () => gP,
-       u: () => GP,
-       v: () => xP,
-       x: () => lP,
-       z: () => jP
+       i: () => Ot,
+       j: () => mt,
+       m: () => Ut,
+       q: () => it,
+       s: () => Gt,
+       v: () => Tt
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1225-L1228` → after: `L1225-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1225-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1225-L1228) · [Before (L1225-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1225-L1228)

```diff
-     var AP = RP(11740),
-       fP = RP(11649);
-     const sP = AP.i.map((PP => {
-         const JP = (0, AP.e)(PP.source, PP.reach).map((PP => fP.f[PP].id)),
+     var Lt = ht(12029),
+       Rt = ht(11932);
+     const At = Lt.p.map((tt => {
+         const pt = (0, Lt.k)(tt.source, tt.reach).map((tt => Rt.g[tt].id)),
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1236-L1237` → after: `L1236-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1236-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1236-L1237) · [Before (L1236-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1236-L1237)

```diff
-           sourceId: fP.f[PP.source].id,
-           fallingId: fP.f[(0, AP.c)(PP.source)].id,
+           sourceId: Rt.g[tt.source].id,
+           fallingId: Rt.g[(0, Lt.h)(tt.source)].id,
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1240` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1240) · [Before (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1240)

```diff
-           stillId: fP.f[PP.still].id
+           stillId: Rt.g[tt.still].id
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1247` → after: `L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1247) · [Before (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1247)

```diff
-       distance: 0
+       LO: 0
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1251` → after: `L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1251) · [Before (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1251)

```diff
-       distance: 0
+       LO: 0
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1256` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1256) · [Before (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1256)

```diff
-         distance: JP + 1
+         LO: pt + 1
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1274` → after: `L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1274) · [Before (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1274)

```diff
-       return null !== (JP = null === (RP = lP(PP)) || void 0 === RP ? void 0 : RP.kind.family) && void 0 !== JP ? JP : jP(PP)
+       return null !== (pt = null === (ht = Gt(tt)) || void 0 === ht ? void 0 : ht.kind.family) && void 0 !== pt ? pt : Tt(tt)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1279` → after: `L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1279) · [Before (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1279)

```diff
-       return null === PP ? null : null !== (JP = IP.get(PP)) && void 0 !== JP ? JP : null
+       return null === tt ? null : null !== (pt = kt.get(tt)) && void 0 !== pt ? pt : null
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1281` → after: `L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1281) · [Before (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1281)

```diff
-     fP.f.Obsidian.id, fP.f["Messy Stone"].id;
+     Rt.g.Obsidian.id, Rt.g["Messy Stone"].id;
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1300` → after: `L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1300) · [Before (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1300)

```diff
-         for (const sP of [AP.fallingId, ...AP.flowingIds]) sP < PP && (JP[sP] = fP | yP | ("flowing" !== (RP = SP.get(sP)).state ? 0 : 2 + Math.round(12 * RP.distance / RP.kind.reach)))
+         for (const At of [Lt.fallingId, ...Lt.flowingIds]) At < tt && (pt[At] = Rt | rt | ("flowing" !== (ht = bt.get(At)).state ? 0 : 2 + Math.round(12 * ht.LO / ht.kind.reach)))
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1311` → after: `L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1311) · [Before (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1311)

```diff
-   6917: (PP, JP, RP) => {
+   7195: (tt, pt, ht) => {
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1313-L1317` → after: `L1313-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1313-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1313-L1317) · [Before (L1313-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1313-L1317)

```diff
-       c: () => fP,
-       f: () => AP,
-       h: () => sP,
-       i: () => lP,
-       l: () => SP
+       d: () => Rt,
+       g: () => Lt,
+       k: () => At,
+       l: () => Gt,
+       n: () => bt
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1461` → after: `L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1461) · [Before (L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1461)

```diff
-       return "string" !== typeof PP ? PP : Object.hasOwn(sP, PP) ? sP[PP] : null
+       return "string" !== typeof tt ? tt : Object.hasOwn(At, tt) ? At[tt] : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L4)

```diff
-   40473: (PP, JP, RP) => {
+   40774: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L7-L8` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L7) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L7-L8)

```diff
-       f: () => LP,
-       g: () => vP,
+       i: () => qt,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L12-L22` → after: `L12-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L12-L22) · [Before (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L12-L22)

```diff
-       n: () => xP
-     });
-     var AP = RP(37095),
-       fP = RP(3902),
-       sP = RP(3904),
-       SP = RP(11053),
-       GP = RP(1781),
-       lP = RP(39959),
-       wP = RP(71),
-       IP = RP(93),
-       gP = RP(1536);
+       q: () => it
+     });
+     var Lt = ht(37430),
+       Rt = ht(3981),
+       At = ht(3986),
+       bt = ht(11320),
+       Ut = ht(1760),
+       Gt = ht(40267),
+       et = ht(64),
+       kt = ht(77),
+       mt = ht(1504);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L26-L27) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L26-L27)

```diff
-       return (0, GP.l)(fP.h, (0, fP.D)()), (0, gP.jsx)(gP.Fragment, {
-         children: null === (PP = (0, fP.D)()) || void 0 === PP ? void 0 : PP.content
+       return (0, Ut.i)(Rt.e, (0, Rt.v)()), (0, mt.jsx)(mt.Fragment, {
+         children: null === (tt = (0, Rt.v)()) || void 0 === tt ? void 0 : tt.content
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L36-L37)

```diff
-       (0, GP.l)(fP.h, (0, fP.D)());
-       const lP = null === (JP = (0, fP.D)()) || void 0 === JP ? void 0 : JP.menu;
+       (0, Ut.i)(Rt.e, (0, Rt.v)());
+       const Gt = null === (pt = (0, Rt.v)()) || void 0 === pt ? void 0 : pt.menu;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L40-L41` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L40-L41) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L40-L41)

```diff
-         RP || (null === lP || void 0 === lP || null === (PP = lP.onClose) || void 0 === PP || PP.call(lP), (0, sP.v)())
-       }), [RP, lP]), (0, wP.useEffect)((() => RP ? (0, SP.e)(sP.C, sP.g) : void 0), [RP]), (0, gP.jsx)(AP.e, {
+         ht || (null === Gt || void 0 === Gt || null === (tt = Gt.onClose) || void 0 === tt || tt.call(Gt), (0, At.r)())
+       }), [ht, Gt]), (0, et.useEffect)((() => ht ? (0, bt.d)(At.B, At.g) : void 0), [ht]), (0, mt.jsx)(Lt.c, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L51)

```diff
-       return JP || (JP = new lP.b, yP.set(PP, JP)), JP
+       return pt || (pt = new Gt.d, rt.set(tt, pt)), pt
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L61)

```diff
-         id: `clientGameHud-${JP}`,
+         id: `clientGameHud-${pt}`,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L69)

```diff
-       return (0, lP.c)(zP(PP))
+       return (0, Gt.h)(ft(tt))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L80)

```diff
-     const HP = new lP.b;
+     const ot = new Gt.d;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L83)

```diff
-       const PP = (0, lP.c)(HP);
+       const tt = (0, Gt.h)(ot);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L87)

```diff
-           "--top-hud-floor": `${PP}px`
+           "--top-hud-floor": `${tt}px`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L95-L100` → after: `L95-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L95-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L95-L100) · [Before (L95-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L95-L100)

```diff
-   37095: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => sP
-     });
-     var AP = RP(6171),
-       fP = RP(6177);
+   37430: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => At
+     });
+     var Lt = ht(6443),
+       Rt = ht(6450);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L111-L118` → after: `L111-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L111-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L111-L119) · [Before (L111-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L111-L118)

```diff
-       return (0, fP.e)(!0, RP, sP, lP), (0, AP.c)(GP, RP), RP || SP ? JP : null
-     }
-   },
-   37305: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => lP,
-       h: () => wP,
-       l: () => IP,
+       return (0, Rt.b)(!0, ht, At, Gt), (0, Lt.d)(Ut, ht), ht || bt ? pt : null
+     }
+   },
+   37614: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Gt,
+       f: () => et,
+       i: () => kt,
+       k: () => mt,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L120-L127` → after: `L121-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L121-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L121-L127) · [Before (L120-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L120-L127)

```diff
-       r: () => jP,
-       s: () => HP
-     });
-     var AP = RP(71),
-       fP = RP(4486),
-       sP = RP(4003),
-       SP = RP(23),
-       GP = RP(5817);
+       r: () => ot
+     });
+     var Lt = ht(64),
+       Rt = ht(4547),
+       At = ht(4079),
+       bt = ht(26),
+       Ut = ht(6046);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L134) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L134)

```diff
-       const [JP] = (0, fP.d)(), [RP, sP] = (0, AP.useState)(!1);
+       const [pt] = (0, Rt.c)(), [ht, At] = (0, Lt.useState)(!1);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L137-L138` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L137-L138) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L137-L138)

```diff
-         const JP = document.querySelector(`.${wP}`),
-           RP = document.querySelector(`.${IP}`),
+         const pt = document.querySelector(`.${et}`),
+           ht = document.querySelector(`.${kt}`),
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L154)

```diff
-     const vP = `.InGameUi .${wP}`,
+     const Ot = `.InGameUi .${et}`,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L156-L157` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L156-L157) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L156-L157)

```diff
-       zP = `.InGameUi .${IP}`,
-       pP = `${zP} .${GP.c}`,
+       ft = `.InGameUi .${kt}`,
+       Kt = `${ft} .${Ut.c}`,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L180) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L180)

```diff
-           wP((AP => AP.top === PP && AP.bottom === JP && AP.belowToasts === RP ? AP : {
+           et((Lt => Lt.top === tt && Lt.bottom === pt && Lt.belowToasts === ht ? Lt : {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L189` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L189) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L189)

```diff
-           const fP = null !== (RP = null === JP || void 0 === JP || null === (AP = JP.offsetParent) || void 0 === AP ? void 0 : AP.getBoundingClientRect().top) && void 0 !== RP ? RP : 0;
+           const Rt = null !== (ht = null === pt || void 0 === pt || null === (Lt = pt.offsetParent) || void 0 === Lt ? void 0 : Lt.getBoundingClientRect().top) && void 0 !== ht ? ht : 0;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L202` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L202) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L202)

```diff
-                 SP = null === (JP = jP) || void 0 === JP ? void 0 : JP.closest(`.${gP}`),
+                 bt = null === (pt = Tt) || void 0 === pt ? void 0 : pt.closest(`.${mt}`),
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L222) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L222)

```diff
-           LP(HP(Math.max(null !== (JP = null === ZP || void 0 === ZP ? void 0 : ZP.getBoundingClientRect().bottom) && void 0 !== JP ? JP : 0, ...xP.map((PP => PP.getBoundingClientRect().bottom)))), SP, IP)
+           qt(ot(Math.max(null !== (pt = null === It || void 0 === It ? void 0 : It.getBoundingClientRect().bottom) && void 0 !== pt ? pt : 0, ...it.map((tt => tt.getBoundingClientRect().bottom)))), bt, kt)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L237-L239` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L237-L238) · [Before (L237-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L237-L239)

```diff
-   40511: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => SP,
+   40803: (tt, pt, ht) => {
+     ht.d(pt, {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L241-L243` → after: `L240-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L240-L243) · [Before (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L241-L243)

```diff
-       g: () => sP
-     });
-     var AP = RP(71);
+       i: () => Rt,
+       l: () => At
+     });
+     var Lt = ht(64);
```
