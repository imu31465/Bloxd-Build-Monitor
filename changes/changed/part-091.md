# Changed — Bundle Modifications Report (Part 091 / 134)

- **Updated at**: `2026-12-23T02:24 JST`
- **Part**: `91 / 134` (**411** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 090](part-090.md) · [Part 092 →](part-092.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (n07lhx.7a0e17e6 → txy4so.c1788b14 · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (237 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9)

#### 77. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L999` → after: `L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L999) · [Before (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L999)

```diff
-           return null !== (kk = Zk.j.getItem(Wk)) && void 0 !== kk ? kk : 0
+           return null !== (FF = NF.g.getItem(sF)) && void 0 !== FF ? FF : 0
```

#### 78. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1010` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1010) · [Before (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1010)

```diff
-           !Rk || ek || qk.current || (qk.current = !0, Zk.j.setItem(Wk, Xk + 1))
+           !aF || JF || MF.current || (MF.current = !0, NF.g.setItem(sF, GF + 1))
```

#### 79. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1012-L1013` → after: `L1012-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1012-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1012-L1013) · [Before (L1012-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1012-L1013)

```diff
-           !Uk && lk && xk && Ck && (mk.tips.show("give"), Zk.j.setItem(Wk, Xk + 1), gk(!0))
-         }), [Uk, lk, xk, Ck, mk, Xk]), (0, Mk.q)(Rk ? "secretSanta" : null, ek, (() => {
+           !eF && vF && ZF && wF && (LF.tips.show("give"), NF.g.setItem(sF, GF + 1), bF(!0))
+         }), [eF, vF, ZF, wF, LF, GF]), (0, AF.p)(aF ? "secretSanta" : null, JF, (() => {
```

#### 80. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1019` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1019) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1019)

```diff
-           children: [(0, Nk.jsx)(Mk.m, {}), (0, Nk.jsx)(Mk.e, {
+           children: [(0, oF.jsx)(AF.k, {}), (0, oF.jsx)(AF.e, {
```

#### 81. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1032-L1034` → after: `L1032-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1032-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1032-L1034) · [Before (L1032-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1032-L1034)

```diff
-       Ak = Gk(1807),
-       yk = Gk(42340),
-       Fk = Gk(6400);
+       OF = yF(1824),
+       jF = yF(42433),
+       YF = yF(6391);
```

#### 82. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1044` → after: `L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1044) · [Before (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1044)

```diff
-       const Qk = (0, nk.k)(wk, mk.getView()).shown,
+       const EF = (0, CF.g)(DF, LF.getView()).shown,
```

#### 83. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1047` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1047) · [Before (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1047)

```diff
-         } = (0, Jk.o)(["clientEscMenuOptions"]),
+         } = (0, uF.k)(["clientEscMenuOptions"]),
```

#### 84. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1050` → after: `L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1050) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1050)

```diff
-       return (0, nk.h)(Fk.e, (() => {
+       return (0, CF.f)(YF.c, (() => {
```

#### 85. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1065-L1066` → after: `L1065-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1065-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1065-L1066) · [Before (L1065-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1065-L1066)

```diff
-       } = (0, jk.F)();
-       return (0, Nk.jsx)(yk.c, {
+       } = (0, rF.H)();
+       return (0, oF.jsx)(jF.b, {
```

#### 86. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1071` → after: `L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1071) · [Before (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1071)

```diff
-         ...(0, yk.l)((kk => {
+         ...(0, jF.j)((FF => {
```

#### 87. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1074` → after: `L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1074) · [Before (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1074)

```diff
-         children: (0, Nk.jsx)(Ak.c, {
+         children: (0, oF.jsx)(OF.b, {
```

#### 88. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1079` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1079) · [Before (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1079)

```diff
-     var km = Gk(906);
+     var dF = yF(870);
```

#### 89. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1086` → after: `L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1086) · [Before (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1086)

```diff
-       const Hk = ck > 0 ? (Qk * mk[0] + hk * mk[2]) / ck : 0;
+       const pF = UF > 0 ? (EF * LF[0] + VF * LF[2]) / UF : 0;
```

#### 90. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1096` → after: `L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1096) · [Before (L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1096)

```diff
-       Qm = km.f.Ze * km.f.playerEyeToHeightRatio;
+       yL = dF.g.YC * dF.g.playerEyeToHeightRatio;
```

#### 91. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1105` → after: `L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1105) · [Before (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1105)

```diff
-         const Qk = this.shown && mk && !Gk ? this.Ue(kk, mk) : null;
+         const EF = this.shown && LF && !yF ? this.EJ(FF, LF) : null;
```

#### 92. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1151` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1151) · [Before (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1151)

```diff
-             return null !== (hk = null === (ck = xk) || void 0 === ck ? void 0 : ck.id) && void 0 !== hk ? hk : null
+             return null !== (VF = null === (UF = ZF) || void 0 === UF ? void 0 : UF.id) && void 0 !== VF ? VF : null
```

#### 93. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1201-L1205` → after: `L1201-L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1201-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1201-L1205) · [Before (L1201-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1201-L1205)

```diff
-     var cm = Gk(42350),
-       xm = Gk(13034),
-       Hm = Gk(1347),
-       Jm = Gk(1500),
-       dm = Gk(42359);
+     var VL = yF(42453),
+       UL = yF(13025),
+       ZL = yF(1368),
+       pL = yF(1546),
+       uL = yF(42466);
```

#### 94. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1244-L1245` → after: `L1244-L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1244-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1244-L1245) · [Before (L1244-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1244-L1245)

```diff
-       } = (0, jk.F)(), Qk = (0, dm.g)(mk);
-       return Qk <= 0 ? null : (0, Nk.jsxs)(Jm.c, {
+       } = (0, rF.H)(), EF = (0, uL.e)(LF);
+       return EF <= 0 ? null : (0, oF.jsxs)(pL.d, {
```

#### 95. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1251` → after: `L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1251) · [Before (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1251)

```diff
-           children: [(0, Nk.jsx)(Ak.c, {
+           children: [(0, oF.jsx)(OF.b, {
```

#### 96. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1290` → after: `L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1290) · [Before (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1290)

```diff
-         } = (0, jk.F)(), Qk = (0, nk.k)(Ck, mk.district.getBanner()), [ck, xk] = (0, hk.useState)(null), Jk = function(kk) {
+         } = (0, rF.H)(), EF = (0, CF.g)(wF, LF.district.getBanner()), [UF, ZF] = (0, VF.useState)(null), uF = function(FF) {
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1312` → after: `L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1312) · [Before (L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1312)

```diff
-         return Qk && Qk.seq !== Jk ? (0, Nk.jsxs)(Jm.c, {
+         return EF && EF.seq !== uF ? (0, oF.jsxs)(pL.d, {
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1315` → after: `L1315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1315) · [Before (L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1315)

```diff
-           className: Hk()(gm, `District-${Qk.key}`),
+           className: pF()(eL, `District-${EF.key}`),
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1323` → after: `L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1323) · [Before (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1323)

```diff
-           children: [(0, Nk.jsx)(Jm.c, {
+           children: [(0, oF.jsx)(pL.d, {
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1327` → after: `L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1327) · [Before (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1327)

```diff
-             children: (0, Nk.jsx)(Ak.c, {
+             children: (0, oF.jsx)(OF.b, {
```

#### 101. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1330` → after: `L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1330) · [Before (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1330)

```diff
-           }), Gk(`secretSantaHud:district_${Qk.key}`)]
+           }), yF(`secretSantaHud:district_${EF.key}`)]
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1333-L1334` → after: `L1333-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1333-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1333-L1334) · [Before (L1333-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1333-L1334)

```diff
-     var qm = Gk(2629),
-       Cm = Gk(1486);
+     var QL = yF(2687),
+       ML = yF(1527);
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1345` → after: `L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1345) · [Before (L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1345)

```diff
-       } = (0, jk.F)();
+       } = (0, rF.H)();
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1347` → after: `L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1347) · [Before (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1347)

```diff
-         className: Hk()("SecretSantaScarf", `Scarf-${mk}`, Gk),
+         className: pF()("SecretSantaScarf", `Scarf-${LF}`, yF),
```

#### 105. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1350` → after: `L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1350) · [Before (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1350)

```diff
-         }), Qk(`secretSantaHud:scarfName_${mk}`)]
+         }), EF(`secretSantaHud:scarfName_${LF}`)]
```

#### 106. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1367` → after: `L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1367) · [Before (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1367)

```diff
-       } = (0, jk.F)();
+       } = (0, rF.H)();
```

#### 107. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1369` → after: `L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1369) · [Before (L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1369)

```diff
-         className: Hk()("SecretSantaHat", `Hat-${mk}`, Gk),
+         className: pF()("SecretSantaHat", `Hat-${LF}`, yF),
```

#### 108. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1375` → after: `L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1375) · [Before (L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1375)

```diff
-         }), Qk(`secretSantaHud:hatName_${mk}`)]
+         }), EF(`secretSantaHud:hatName_${LF}`)]
```

#### 109. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1386` → after: `L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1386) · [Before (L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1386)

```diff
-       } = (0, jk.F)();
+       } = (0, rF.H)();
```

#### 110. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1388-L1389` → after: `L1388-L1389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1388-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1388-L1389) · [Before (L1388-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1388-L1389)

```diff
-         className: Hk()("SecretSantaDistrictName", void 0 !== mk && `District-${mk}`, Gk),
-         children: [(0, Nk.jsx)(Ak.c, {
+         className: pF()("SecretSantaDistrictName", void 0 !== LF && `District-${LF}`, yF),
+         children: [(0, oF.jsx)(OF.b, {
```

#### 111. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1391` → after: `L1391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1391) · [Before (L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1391)

```diff
-         }), " ", void 0 !== mk ? Qk(`secretSantaHud:district_${mk}`) : "?"]
+         }), " ", void 0 !== LF ? EF(`secretSantaHud:district_${LF}`) : "?"]
```

#### 112. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1402` → after: `L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1402) · [Before (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1402)

```diff
-       } = (0, jk.F)();
+       } = (0, rF.H)();
```

#### 113. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1452` → after: `L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1452) · [Before (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1452)

```diff
-         } = (0, jk.F)(), ek = (0, qm.l)("hiddenPlayerNames"), Xk = null !== (mk = null === Jk || void 0 === Jk ? void 0 : Jk.santaHintState) && void 0 !== mk ? mk : "none", Uk = null !== (Gk = null === Jk || void 0 === Jk ? void 0 : Jk.santaHintTargetName) && void 0 !== Gk ? Gk : … [truncated]
+         } = (0, rF.H)(), JF = (0, QL.i)("hiddenPlayerNames"), GF = null !== (LF = null === uF || void 0 === uF ? void 0 : uF.santaHintState) && void 0 !== LF ? LF : "none", eF = null !== (yF = null === uF || void 0 === uF ? void 0 : uF.santaHintTargetName) && void 0 !== yF ? yF : … [truncated]
```

#### 114. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1454` → after: `L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1454) · [Before (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1454)

```diff
-           children: (0, Cm.f)(Uk, ek)
+           children: (0, ML.g)(eF, JF)
```

#### 115. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1462` → after: `L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1462) · [Before (L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1462)

```diff
-             xk = (0, dm.g)(ck);
+             ZF = (0, uL.e)(UF);
```

#### 116. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1468-L1469` → after: `L1468-L1469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1468-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1468-L1469) · [Before (L1468-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1468-L1469)

```diff
-         }(null !== (Qk = null === Jk || void 0 === Jk ? void 0 : Jk.santaHintContract) && void 0 !== Qk ? Qk : 0, lk && Jk.santaHintCircleR > 0 && !pk && !Mk), Ck = lk && !0 === Jk.santaHintCatchUp, Rk = Lk(Jk, xk);
-         let Pk, ik = `${Xk}-${null!==Uk&&void 0!==Uk?Uk:""}`;
+         }(null !== (EF = null === uF || void 0 === uF ? void 0 : uF.santaHintContract) && void 0 !== EF ? EF : 0, vF && uF.santaHintCircleR > 0 && !QF && !AF), wF = vF && !0 === uF.santaHintCatchUp, aF = qF(uF, ZF);
+         let RF, gF = `${GF}-${null!==eF&&void 0!==eF?eF:""}`;
```

#### 117. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1472` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1472) · [Before (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1472)

```diff
-           children: [(0, Nk.jsx)(Ak.c, {
+           children: [(0, oF.jsx)(OF.b, {
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1481` → after: `L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1481) · [Before (L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1481)

```diff
-           ik += `-scarf-${Rk.scarf}-${null!==(Ik=Rk.hat)&&void 0!==Ik?Ik:""}`, Pk = Sm(nk("secretSantaHud:lookingFor", {
+           gF += `-scarf-${aF.scarf}-${null!==(fF=aF.hat)&&void 0!==fF?fF:""}`, RF = XL(CF("secretSantaHud:lookingFor", {
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1490` → after: `L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1490) · [Before (L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1490)

```diff
-           ik += `-district-${null!==kk&&void 0!==kk?kk:"?"}`, Pk = Sm(nk("secretSantaHud:findIn", {
+           gF += `-district-${null!==FF&&void 0!==FF?FF:"?"}`, RF = XL(CF("secretSantaHud:findIn", {
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1507` → after: `L1507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1507) · [Before (L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1507)

```diff
-         return (0, Nk.jsxs)(Jm.c, {
+         return (0, oF.jsxs)(pL.d, {
```

#### 121. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1510` → after: `L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1510) · [Before (L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1510)

```diff
-           className: Hk()("SecretSantaTarget", `State-${Xk}`),
+           className: pF()("SecretSantaTarget", `State-${GF}`),
```

#### 122. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1532` → after: `L1532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1532) · [Before (L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1532)

```diff
-       } = (0, jk.F)(), xk = (0, dm.g)(Gk), [Hk, Jk] = (0, hk.useState)(null), [dk, Zk] = (0, hk.useState)(null);
+       } = (0, rF.H)(), ZF = (0, uL.e)(yF), [pF, uF] = (0, VF.useState)(null), [HF, NF] = (0, VF.useState)(null);
```

#### 123. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1538` → after: `L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1538) · [Before (L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1538)

```diff
-           Zk((Gk => Gk && Gk.width === kk && Gk.height === mk ? Gk : {
+           NF((yF => yF && yF.width === FF && yF.height === LF ? yF : {
```

#### 124. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1555` → after: `L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1555) · [Before (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1555)

```diff
-             viewBox: `0 0 ${dk.width} ${dk.height}`,
+             viewBox: `0 0 ${HF.width} ${HF.height}`,
```

#### 125. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1558` → after: `L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1558) · [Before (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1558)

```diff
-               d: `M${dk.width/2} 2H${dk.width-2}V${dk.height-2}H2V2Z`,
+               d: `M${HF.width/2} 2H${HF.width-2}V${HF.height-2}H2V2Z`,
```

#### 126. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1569` → after: `L1569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1569) · [Before (L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1569)

```diff
-           children: [(0, Nk.jsx)(Ak.c, {
+           children: [(0, oF.jsx)(OF.b, {
```

#### 127. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1607` → after: `L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1607) · [Before (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1607)

```diff
-       } = (0, jk.F)(), {
+       } = (0, rF.H)(), {
```

#### 128. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1612` → after: `L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1612) · [Before (L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1612)

```diff
-         className: Hk()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${mk}`),
+         className: pF()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${LF}`),
```

#### 129. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1615` → after: `L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1615) · [Before (L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1615)

```diff
-           children: (0, Nk.jsx)(Ak.c, {
+           children: (0, oF.jsx)(OF.b, {
```

#### 130. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1628-L1629` → after: `L1628-L1629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1628-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1628-L1629) · [Before (L1628-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1628-L1629)

```diff
-         } = (0, jk.F)(), Qk = (0, nk.k)(vk, mk.tips.getShown());
-         return Qk ? (0, Nk.jsxs)(Jm.c, {
+         } = (0, rF.H)(), EF = (0, CF.g)(XF, LF.tips.getShown());
+         return EF ? (0, oF.jsxs)(pL.d, {
```

#### 131. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1638` → after: `L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1638) · [Before (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1638)

```diff
-           children: [(0, Nk.jsx)(Jm.c, {
+           children: [(0, oF.jsx)(pL.d, {
```

#### 132. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1642` → after: `L1642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1642) · [Before (L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1642)

```diff
-             children: (0, Nk.jsx)(Ak.c, {
+             children: (0, oF.jsx)(OF.b, {
```

#### 133. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1663` → after: `L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1663) · [Before (L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1663)

```diff
-                 children: [(0, Nk.jsx)(Ak.c, {
+                 children: [(0, oF.jsx)(OF.b, {
```

#### 134. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1668` → after: `L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1668) · [Before (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1668)

```diff
-                 children: Gk(`secretSantaHud:tip_${Qk.tip}`)
+                 children: yF(`secretSantaHud:tip_${EF.tip}`)
```

#### 135. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1681` → after: `L1681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1681) · [Before (L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1681)

```diff
-       } = (0, jk.F)();
+       } = (0, rF.H)();
```

#### 136. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1718` → after: `L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1718) · [Before (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1718)

```diff
-     var bm = Gk(2556);
+     var mL = yF(2605);
```

#### 137. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1729` → after: `L1729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1729) · [Before (L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1729)

```diff
-         } = (0, nk.k)(wk, mk.getView()), xk = function(kk, mk, Gk, Qk) {
+         } = (0, CF.g)(DF, LF.getView()), ZF = function(FF, LF, yF, EF) {
```

#### 138. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1752` → after: `L1752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1752) · [Before (L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1752)

```diff
-         return xk ? (0, Nk.jsxs)(Jm.c, {
+         return ZF ? (0, oF.jsxs)(pL.d, {
```

#### 139. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1758` → after: `L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1758) · [Before (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1758)

```diff
-           children: [(0, Nk.jsx)(Ak.c, {
+           children: [(0, oF.jsx)(OF.b, {
```

#### 140. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1777` → after: `L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1777) · [Before (L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1777)

```diff
-       } = (0, jk.F)(), {
+       } = (0, rF.H)(), {
```

#### 141. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1779` → after: `L1779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1779) · [Before (L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1779)

```diff
-       } = (0, Jk.o)(["isTouchScreen"]), hk = (0, dk.s)();
+       } = (0, uF.k)(["isTouchScreen"]), VF = (0, HF.D)();
```

#### 142. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1796-L1797` → after: `L1796-L1797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1796-L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1796-L1797) · [Before (L1796-L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1796-L1797)

```diff
-               className: Hk()("SecretSantaDistrictName", `District-${mk.district}`),
-               children: [(0, Nk.jsx)(Ak.c, {
+               className: pF()("SecretSantaDistrictName", `District-${LF.district}`),
+               children: [(0, oF.jsx)(OF.b, {
```

#### 143. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1799` → after: `L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1799) · [Before (L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1799)

```diff
-               }), " ", Gk(`secretSantaHud:district_${mk.district}`)]
+               }), " ", yF(`secretSantaHud:district_${LF.district}`)]
```

#### 144. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1839-L1840` → after: `L1839-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1839-L1840) · [Before (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1839-L1840)

```diff
-         } = (0, jk.F)(), Qk = (0, dm.g)(0 === mk ? 0 : mk + 4500);
-         return 0 === mk || 0 === Qk ? null : (0, Nk.jsxs)(Jm.c, {
+         } = (0, rF.H)(), EF = (0, uL.e)(0 === LF ? 0 : LF + 4500);
+         return 0 === LF || 0 === EF ? null : (0, oF.jsxs)(pL.d, {
```

#### 145. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1844` → after: `L1844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1844) · [Before (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1844)

```diff
-           children: [(0, Nk.jsx)(Jm.c, {
+           children: [(0, oF.jsx)(pL.d, {
```

#### 146. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1848` → after: `L1848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1848) · [Before (L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1848)

```diff
-             children: (0, Nk.jsx)(Ak.c, {
+             children: (0, oF.jsx)(OF.b, {
```

#### 147. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1873` → after: `L1873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1873) · [Before (L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1873)

```diff
-       } = (0, jk.F)(), hk = (0, dm.g)(mk);
+       } = (0, rF.H)(), VF = (0, uL.e)(LF);
```

#### 148. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1880` → after: `L1880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1880) · [Before (L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1880)

```diff
-           children: (0, Nk.jsx)(Ak.c, {
+           children: (0, oF.jsx)(OF.b, {
```

#### 149. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1912` → after: `L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1912) · [Before (L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1912)

```diff
-       } = (0, jk.F)(), nk = null !== (mk = null === xk || void 0 === xk ? void 0 : xk.santaHintState) && void 0 !== mk ? mk : "none", ek = "hunting" === nk && xk ? xk.santaHintDistrict : -1, Xk = null !== (Gk = null === ck || void 0 === ck ? void 0 : ck.santaMarketDistricts) && v … [truncated]
+       } = (0, rF.H)(), CF = null !== (LF = null === ZF || void 0 === ZF ? void 0 : ZF.santaHintState) && void 0 !== LF ? LF : "none", JF = "hunting" === CF && ZF ? ZF.santaHintDistrict : -1, GF = null !== (yF = null === UF || void 0 === UF ? void 0 : UF.santaMarketDistricts) && v … [truncated]
```

#### 150. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1920` → after: `L1920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1920) · [Before (L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1920)

```diff
-         const [xk, Hk] = lk(kk, Gk, Qk), Jk = 200 * hk / kk.santaMarketSize, dk = rm(xk), Zk = Math.sqrt(Math.max(0, (Jk / 2) ** 2 - (dk - xk) ** 2)), jk = rm(Hk - Zk >= 9 ? Hk - Zk : Hk + Zk);
+         const [ZF, pF] = vF(FF, yF, EF), uF = 200 * VF / FF.santaMarketSize, HF = xL(ZF), NF = Math.sqrt(Math.max(0, (uF / 2) ** 2 - (HF - ZF) ** 2)), rF = xL(pF - NF >= 9 ? pF - NF : pF + NF);
```

#### 151. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1930` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1930) · [Before (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1930)

```diff
-       return (0, Nk.jsxs)(Jm.c, {
+       return (0, oF.jsxs)(pL.d, {
```

#### 152. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1933` → after: `L1933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1933) · [Before (L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1933)

```diff
-         className: Hk()("SecretSantaMinimap", `State-${nk}`, {
+         className: pF()("SecretSantaMinimap", `State-${CF}`, {
```

#### 153. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1944` → after: `L1944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1944) · [Before (L1944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1944)

```diff
-             className: Hk()("SecretSantaDistrict", `District-${kk}`, {
+             className: pF()("SecretSantaDistrict", `District-${FF}`, {
```

#### 154. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1948` → after: `L1948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1948) · [Before (L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1948)

```diff
-             children: [(0, Nk.jsx)(Jm.c, {
+             children: [(0, oF.jsx)(pL.d, {
```

#### 155. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1952` → after: `L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1952) · [Before (L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1952)

```diff
-               children: (0, Nk.jsx)(Ak.c, {
+               children: (0, oF.jsx)(OF.b, {
```

#### 156. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1957` → after: `L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1957) · [Before (L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1957)

```diff
-               children: Mk(`secretSantaHud:district_${kk}`)
+               children: AF(`secretSantaHud:district_${FF}`)
```

#### 157. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1975` → after: `L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1975) · [Before (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1975)

```diff
-           children: (0, Nk.jsx)(Jm.c, {
+           children: (0, oF.jsx)(pL.d, {
```

#### 158. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1979` → after: `L1979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1979) · [Before (L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1979)

```diff
-             children: (0, Nk.jsx)(Ak.c, {
+             children: (0, oF.jsx)(OF.b, {
```

#### 159. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1989-L1992` → after: `L1989-L1992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1989-L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1989-L1992) · [Before (L1989-L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1989-L1992)

```diff
-               left: `${Uk.left}%`,
-               top: `${Uk.top}%`,
-               width: `${Uk.size}%`,
-               height: `${Uk.size}%`
+               left: `${eF.left}%`,
+               top: `${eF.top}%`,
+               width: `${eF.size}%`,
+               height: `${eF.size}%`
```

#### 160. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1994` → after: `L1994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1994) · [Before (L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1994)

```diff
-           }, Uk.contract), (0, Nk.jsx)(Jm.c, {
+           }, eF.contract), (0, oF.jsx)(pL.d, {
```

#### 161. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1999-L2000` → after: `L1999-L2000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R1999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L1999-L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1999-L2000) · [Before (L1999-L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1999-L2000)

```diff
-               left: `${Uk.badgeLeft}%`,
-               top: `${Uk.badgeTop}%`
+               left: `${eF.badgeLeft}%`,
+               top: `${eF.badgeTop}%`
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2002` → after: `L2002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2002) · [Before (L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2002)

```diff
-             children: (0, Nk.jsx)(Ak.c, {
+             children: (0, oF.jsx)(OF.b, {
```

#### 163. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2005` → after: `L2005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2005) · [Before (L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2005)

```diff
-           }, `badge-${Uk.contract}`)]
+           }, `badge-${eF.contract}`)]
```

#### 164. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2033` → after: `L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2033) · [Before (L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2033)

```diff
-             children: (0, Nk.jsx)(Ak.c, {
+             children: (0, oF.jsx)(OF.b, {
```

#### 165. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2047-L2048` → after: `L2047-L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2047-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2047-L2048) · [Before (L2047-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2047-L2048)

```diff
-         left: `${mk}%`,
-         top: `${Gk}%`
+         left: `${LF}%`,
+         top: `${yF}%`
```

#### 166. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2061` → after: `L2061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2061) · [Before (L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2061)

```diff
-         className: Hk()("SecretSantaFrost", `Bells-${mk}`),
+         className: pF()("SecretSantaFrost", `Bells-${LF}`),
```

#### 167. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2075` → after: `L2075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2075) · [Before (L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2075)

```diff
-       } = (0, jk.F)();
+       } = (0, rF.H)();
```

#### 168. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2077` → after: `L2077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2077) · [Before (L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2077)

```diff
-         className: Hk()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${mk}`),
+         className: pF()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${LF}`),
```

#### 169. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2080` → after: `L2080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2080) · [Before (L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2080)

```diff
-           children: (0, Nk.jsx)(Ak.c, {
+           children: (0, oF.jsx)(OF.b, {
```

#### 170. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2094` → after: `L2094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2094) · [Before (L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2094)

```diff
-       const hk = (0, nk.k)(wk, Qk.getView());
+       const VF = (0, CF.g)(DF, EF.getView());
```

#### 171. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2121-L2122` → after: `L2121-L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2121-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2121-L2122) · [Before (L2121-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2121-L2122)

```diff
-             santaDistricts: null !== (mk = null === (Gk = hk.status) || void 0 === Gk ? void 0 : Gk.santaStatusSantaDistricts) && void 0 !== mk ? mk : mG
-           }), (0, Nk.jsx)(cm.g, {
+             santaDistricts: null !== (LF = null === (yF = VF.status) || void 0 === yF ? void 0 : yF.santaStatusSantaDistricts) && void 0 !== LF ? LF : dL
+           }), (0, oF.jsx)(VL.f, {
```

#### 172. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2148-L2150` → after: `L2148-L2150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2148-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2148-L2150) · [Before (L2148-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2148-L2150)

```diff
-       } = (0, jk.F)(), [Mk, nk] = (0, hk.useState)(null);
-       (0, Fk.s)(Mk, cG);
-       const ek = Jk ? dk : mG;
+       } = (0, rF.H)(), [AF, CF] = (0, VF.useState)(null);
+       (0, YF.w)(AF, Ey);
+       const JF = uF ? HF : dL;
```

#### 173. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2165` → after: `L2165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2165) · [Before (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2165)

```diff
-           }), Jk && (0, Nk.jsxs)(Jm.c, {
+           }), uF && (0, oF.jsxs)(pL.d, {
```

#### 174. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2174` → after: `L2174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2174) · [Before (L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2174)

```diff
-               children: (0, Nk.jsx)(Ak.c, {
+               children: (0, oF.jsx)(OF.b, {
```

#### 175. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2190-L2191` → after: `L2190-L2191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2190-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2190-L2191) · [Before (L2190-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2190-L2191)

```diff
-         const Qk = (0, Fk.n)(mk.left, mk.right, Gk);
-         xG(kk, "--ss-map-top", Gk + 6), xG(kk, "--ss-map-bottom", null === Qk ? null : (0, Fk.j)(kk) - Qk + 6)
+         const EF = (0, YF.q)(LF.left, LF.right, yF);
+         Vy(FF, "--ss-map-top", yF + 6), Vy(FF, "--ss-map-bottom", null === EF ? null : (0, YF.k)(FF) - EF + 6)
```

#### 176. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2204` → after: `L2204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2204) · [Before (L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2204)

```diff
-       const Qk = null === Gk ? "" : `${Math.ceil(Gk)}px`;
+       const EF = null === yF ? "" : `${Math.ceil(yF)}px`;
```

#### 177. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2209` → after: `L2209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2209) · [Before (L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2209)

```diff
-       const mk = document.querySelector(`.${xm.A}`),
+       const LF = document.querySelector(`.${UL.A}`),
```

#### 178. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2211` → after: `L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2211) · [Before (L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2211)

```diff
-       for (const ck of [document.querySelector(xm.y), mk]) ck && Gk.observe(ck);
+       for (const UF of [document.querySelector(UL.w), LF]) UF && yF.observe(UF);
```

#### 179. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2224-L2225` → after: `L2224-L2225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2224-L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2224-L2225) · [Before (L2224-L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2224-L2225)

```diff
-       const kk = `.${xm.A}`,
-         mk = document.querySelectorAll(`${xm.y}, ${kk} .TopRightIcon, ${kk} .CondensedSocialBarInner`);
+       const FF = `.${UL.A}`,
+         LF = document.querySelectorAll(`${UL.w}, ${FF} .TopRightIcon, ${FF} .CondensedSocialBarInner`);
```

#### 180. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2240` → after: `L2240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2240) · [Before (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2240)

```diff
-       } = (0, jk.F)(), [Zk, Mk] = (0, hk.useState)(null);
+       } = (0, rF.H)(), [NF, AF] = (0, VF.useState)(null);
```

#### 181. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2268` → after: `L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2268) · [Before (L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2268)

```diff
-                     mk.left < Gk.right + xm.t && mk.right > Gk.left - xm.t && mk.top + Jk < Gk.bottom + 4 && mk.bottom + Jk > Gk.top && (kk = Math.max(kk, Math.ceil(Gk.bottom + 4 - mk.top)))
+                     LF.left < yF.right + UL.s && LF.right > yF.left - UL.s && LF.top + uF < yF.bottom + 4 && LF.bottom + uF > yF.top && (FF = Math.max(FF, Math.ceil(yF.bottom + 4 - LF.top)))
```

#### 182. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2273-L2274` → after: `L2273-L2274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2273-L2274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2273-L2274) · [Before (L2273-L2274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2273-L2274)

```diff
-               Jk > 0 && (kk.style.top = `${kk.getBoundingClientRect().top+Jk}px`);
-               const dk = kk.querySelector(`:scope > .${tm}`),
+               uF > 0 && (FF.style.top = `${FF.getBoundingClientRect().top+uF}px`);
+               const HF = FF.querySelector(`:scope > .${hL}`),
```

#### 183. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2276` → after: `L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2276) · [Before (L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2276)

```diff
-               (0, Hm.s)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (Gk = Math.max(Gk, Math.ceil(kk.getBoundingClientRect().top + Zk)), mk.style.setProperty("--ss-top-bar-bottom", `${Gk}px`))
+               (0, ZL.u)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (yF = Math.max(yF, Math.ceil(FF.getBoundingClientRect().top + NF)), LF.style.setProperty("--ss-top-bar-bottom", `${yF}px`))
```

#### 184. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2311` → after: `L2311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2311) · [Before (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2311)

```diff
-         children: [(0, Nk.jsxs)(Jm.c, {
+         children: [(0, oF.jsxs)(pL.d, {
```

#### 185. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2322` → after: `L2322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2322) · [Before (L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2322)

```diff
-               children: [(0, Nk.jsx)(Ak.c, {
+               children: [(0, oF.jsx)(OF.b, {
```

#### 186. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2354` → after: `L2354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2354) · [Before (L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2354)

```diff
-       const Qk = (0, dm.g)(mk);
+       const EF = (0, uL.e)(LF);
```

#### 187. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2362` → after: `L2362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2362) · [Before (L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2362)

```diff
-         children: [(0, Nk.jsx)(Ak.c, {
+         children: [(0, oF.jsx)(OF.b, {
```

#### 188. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2368-L2369` → after: `L2368-L2369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2368-L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2368-L2369) · [Before (L2368-L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2368-L2369)

```diff
-           children: (0, dm.c)(Qk)
-         }, Gk ? Qk : void 0)]
+           children: (0, uL.b)(EF)
+         }, yF ? EF : void 0)]
```

#### 189. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2380` → after: `L2380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2380) · [Before (L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2380)

```diff
-       } = (0, jk.F)(), ck = Math.min(2, Math.max(0, mk.santaStatusHunters)), xk = mk.santaStatusScarf, Hk = (0, Nk.jsx)(Tm, {
+       } = (0, rF.H)(), UF = Math.min(2, Math.max(0, LF.santaStatusHunters)), ZF = LF.santaStatusScarf, pF = (0, oF.jsx)(tL, {
```

#### 190. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2399` → after: `L2399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2399) · [Before (L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2399)

```diff
-           children: [(0, Nk.jsx)(Ak.c, {
+           children: [(0, oF.jsx)(OF.b, {
```

#### 191. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2412` → after: `L2412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2412) · [Before (L2412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2412)

```diff
-         children: [(0, Nk.jsx)(Ak.c, {
+         children: [(0, oF.jsx)(OF.b, {
```

#### 192. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2416` → after: `L2416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2416) · [Before (L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2416)

```diff
-       })), (0, Nk.jsxs)(Jm.c, {
+       })), (0, oF.jsxs)(pL.d, {
```

#### 193. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2423` → after: `L2423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2423) · [Before (L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2423)

```diff
-     var MG = Gk(3922);
+     var Ny = yF(3889);
```

#### 194. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2480` → after: `L2480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2480) · [Before (L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2480)

```diff
-         blendMode: MG.e.Standard
+         blendMode: Ny.c.Standard
```

#### 195. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2509` → after: `L2509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2509) · [Before (L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2509)

```diff
-         blendMode: MG.e.Standard
+         blendMode: Ny.c.Standard
```

#### 196. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2530` → after: `L2530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2530) · [Before (L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2530)

```diff
-         blendMode: MG.e.Add
+         blendMode: Ny.c.Add
```

#### 197. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2555` → after: `L2555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2555) · [Before (L2555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2555)

```diff
-         blendMode: MG.e.Add
+         blendMode: Ny.c.Add
```

#### 198. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2558` → after: `L2558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2558) · [Before (L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2558)

```diff
-     var PG = Gk(110);
+     var ay = yF(104);
```

#### 199. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2600` → after: `L2600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2600) · [Before (L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2600)

```diff
-       return 1 === mk ? kk : {
+       return 1 === LF ? FF : {
```

#### 200. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2646` → after: `L2646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2646) · [Before (L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2646)

```diff
-           const [xk, Hk] = null !== (ck = mk[hk]) && void 0 !== ck ? ck : [0, 1], Jk = Math.min(1, xk * Gk), dk = Hk * Qk;
+           const [ZF, pF] = null !== (UF = LF[VF]) && void 0 !== UF ? UF : [0, 1], uF = Math.min(1, ZF * yF), HF = pF * EF;
```

#### 201. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2750` → after: `L2750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2750) · [Before (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2750)

```diff
-         const ck = km.f.Nj,
+         const UF = dF.g.qr,
```

#### 202. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2765` → after: `L2765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2765) · [Before (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2765)

```diff
-     var KG = Gk(1553);
+     var cy = yF(1609);
```

#### 203. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2769` → after: `L2769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2769) · [Before (L2769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2769)

```diff
-           this.Ej()
+           this.br()
```

#### 204. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2772` → after: `L2772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2772) · [Before (L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2772)

```diff
-             this.timer = null, this.Ej()
+             this.timer = null, this.br()
```

#### 205. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2774` → after: `L2774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2774) · [Before (L2774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2774)

```diff
-         }, window.addEventListener("resize", this.resized), this.Ej()
+         }, window.addEventListener("resize", this.resized), this.br()
```

#### 206. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2777` → after: `L2777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2777) · [Before (L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2777)

```diff
-         this.sent = null, this.Ej()
+         this.sent = null, this.br()
```

#### 207. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2784-L2787` → after: `L2784-L2787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2784-L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2784-L2787) · [Before (L2784-L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2784-L2787)

```diff
-         const Qk = (0, KG.Z)().gameRender(),
-           hk = null !== (kk = null === Qk || void 0 === Qk ? void 0 : Qk.backing) && void 0 !== kk ? kk : null === Qk || void 0 === Qk ? void 0 : Qk.canvas,
-           ck = null !== (mk = null === hk || void 0 === hk ? void 0 : hk.width) && void 0 !== mk ? mk : 0,
-           xk = null !== (Gk = null === hk || void 0 === hk ? void 0 : hk.height) && void 0 !== Gk ? Gk : 0;
+         const EF = (0, cy.kb)().gameRender(),
+           VF = null !== (FF = null === EF || void 0 === EF ? void 0 : EF.backing) && void 0 !== FF ? FF : null === EF || void 0 === EF ? void 0 : EF.canvas,
+           UF = null !== (LF = null === VF || void 0 === VF ? void 0 : VF.width) && void 0 !== LF ? LF : 0,
+           ZF = null !== (yF = null === VF || void 0 === VF ? void 0 : VF.height) && void 0 !== yF ? yF : 0;
```

#### 208. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2807-L2809` → after: `L2807-L2809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2807-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2807-L2809) · [Before (L2807-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2807-L2809)

```diff
-     var tG = Gk(65842),
-       BG = Gk(65848),
-       NG = Gk(42195);
+     var hy = yF(65801),
+       zy = yF(65808),
+       By = yF(42307);
```

#### 209. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2827` → after: `L2827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2827) · [Before (L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2827)

```diff
-         } = (0, jk.F)();
+         } = (0, rF.H)();
```

#### 210. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2839` → after: `L2839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2839) · [Before (L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2839)

```diff
-               children: [(0, Nk.jsx)(Jm.c, {
+               children: [(0, oF.jsx)(pL.d, {
```

#### 211. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2843` → after: `L2843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2843) · [Before (L2843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2843)

```diff
-                 children: (0, Nk.jsx)(Ak.c, {
+                 children: (0, oF.jsx)(OF.b, {
```

#### 212. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2861` → after: `L2861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2861) · [Before (L2861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2861)

```diff
-             children: [(0, Nk.jsx)(Ak.c, {
+             children: [(0, oF.jsx)(OF.b, {
```

#### 213. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2915` → after: `L2915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2915) · [Before (L2915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2915)

```diff
-         Zk.j.setItem(zG, Gk + 1), this.introUntil = kk + (Gk < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", kk), this.stageAt = kk - 300 * mk
+         NF.g.setItem(Sy, yF + 1), this.introUntil = FF + (yF < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", FF), this.stageAt = FF - 300 * LF
```

#### 214. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2922` → after: `L2922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2922) · [Before (L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2922)

```diff
-         return null !== (kk = Zk.j.getItem(zG)) && void 0 !== kk ? kk : 0
+         return null !== (FF = NF.g.getItem(Sy)) && void 0 !== FF ? FF : 0
```

#### 215. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2926` → after: `L2926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2926) · [Before (L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2926)

```diff
-         (null === (mk = this.fade) || void 0 === mk || !mk.isConnected) && kk - this.fadeLookedAt >= 250 && (this.fadeLookedAt = kk, this.fade = document.querySelector(`[${NG.d}]`));
+         (null === (LF = this.fade) || void 0 === LF || !LF.isConnected) && FF - this.fadeLookedAt >= 250 && (this.fadeLookedAt = FF, this.fade = document.querySelector(`[${By.d}]`));
```

#### 216. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2929` → after: `L2929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2929) · [Before (L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2929)

```diff
-         const xk = null !== (Qk = null === (hk = ck.backgroundColor.match(/\d+/g)) || void 0 === hk ? void 0 : hk.slice(0, 3).map(Number)) && void 0 !== Qk ? Qk : [];
+         const ZF = null !== (EF = null === (VF = UF.backgroundColor.match(/\d+/g)) || void 0 === VF ? void 0 : VF.slice(0, 3).map(Number)) && void 0 !== EF ? EF : [];
```

#### 217. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2946` → after: `L2946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2946) · [Before (L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2946)

```diff
-         } = (0, jk.F)(), {
+         } = (0, rF.H)(), {
```

#### 218. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2948` → after: `L2948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2948) · [Before (L2948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2948)

```diff
-         } = (0, Jk.o)(["isTouchScreen"]), ck = (0, dk.s)();
+         } = (0, uF.k)(["isTouchScreen"]), UF = (0, HF.D)();
```

#### 219. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2961` → after: `L2961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2961) · [Before (L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2961)

```diff
-           children: (0, Nk.jsxs)(Jm.c, {
+           children: (0, oF.jsxs)(pL.d, {
```

#### 220. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2967` → after: `L2967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2967) · [Before (L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2967)

```diff
-               children: [(0, Nk.jsx)(Ak.c, {
+               children: [(0, oF.jsx)(OF.b, {
```

#### 221. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L2973` → after: `L2973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R2973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L2973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2973) · [Before (L2973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L2973)

```diff
-               children: [(0, Nk.jsx)(Ak.c, {
+               children: [(0, oF.jsx)(OF.b, {
```

#### 222. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3034` → after: `L3034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3034) · [Before (L3034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3034)

```diff
-           Zk = kk, document.body.classList.add(FG), Mk = new YG(kk, xk), nk = new tG.b(kk, BG.h), ek = new OG(kk), Xk = new bG(kk);
+           NF = FF, document.body.classList.add(jy), AF = new Wy(FF, ZF), CF = new hy.c(FF, zy.i), JF = new Ky(FF), GF = new my(FF);
```

#### 223. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3041` → after: `L3041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3041) · [Before (L3041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3041)

```diff
-           Uk = mk, jk = (0, ck.S)((0, hk.createElement)(hk.Fragment, null, (0, hk.createElement)(QG, {
+           eF = LF, rF = (0, UF.N)((0, VF.createElement)(VF.Fragment, null, (0, VF.createElement)(Ly, {
```

#### 224. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3064` → after: `L3064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3064) · [Before (L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3064)

```diff
-           const Xk = null !== (Gk = Zk) && void 0 !== Gk && Gk.readDrawnPosition(xk, dk) ? dk : null;
+           const GF = null !== (yF = NF) && void 0 !== yF && yF.readDrawnPosition(ZF, HF) ? HF : null;
```

#### 225. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3093` → after: `L3093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3093) · [Before (L3093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3093)

```diff
-           } else if ("secretSantaTip" === kk) Hk.tips.fj(mk.santaTipMoment);
+           } else if ("secretSantaTip" === FF) pF.tips.Ir(LF.santaTipMoment);
```

#### 226. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3096` → after: `L3096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3096) · [Before (L3096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3096)

```diff
-             if (null === (dk = ek) || void 0 === dk || dk.fj(mk), Jk.receiveFlyover(mk.santaFlyoverWaitMs), Jk.isFirstMatches()) null === (jk = Zk) || void 0 === jk || jk.sendMessageToServer("secretSantaLongIntro", null)
+             if (null === (HF = JF) || void 0 === HF || HF.Ir(LF), uF.receiveFlyover(LF.santaFlyoverWaitMs), uF.isFirstMatches()) null === (rF = NF) || void 0 === rF || rF.sendMessageToServer("secretSantaLongIntro", null)
```

#### 227. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3108` → after: `L3108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3108) · [Before (L3108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3108)

```diff
-   65974: (kk, mk, Gk) => {
+   65926: (FF, LF, yF) => {
```

#### 228. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3110-L3111` → after: `L3110-L3111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3110-L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3110-L3111) · [Before (L3110-L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3110-L3111)

```diff
-       e: () => ck,
-       g: () => hk
+       c: () => UF,
+       f: () => VF
```

#### 229. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3113-L3114` → after: `L3113-L3114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3113-L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3113-L3114) · [Before (L3113-L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3113-L3114)

```diff
-     var Qk = Gk(450);
-     const hk = (0, Qk.pb)([0, 0, -1]),
+     var EF = yF(439);
+     const VF = (0, EF.sb)([0, 0, -1]),
```

#### 230. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3117` → after: `L3117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3117) · [Before (L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3117)

```diff
-         bearing: (0, Qk.pb)([0, 0, 1])
+         bearing: (0, EF.sb)([0, 0, 1])
```

#### 231. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3120` → after: `L3120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3120) · [Before (L3120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3120)

```diff
-         bearing: (0, Qk.pb)([-1, 0, 0])
+         bearing: (0, EF.sb)([-1, 0, 0])
```

#### 232. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3126` → after: `L3126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3126) · [Before (L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3126)

```diff
-         bearing: (0, Qk.pb)([1, 0, 0])
+         bearing: (0, EF.sb)([1, 0, 0])
```

#### 233. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3129` → after: `L3129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3129) · [Before (L3129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3129)

```diff
-   65982: (kk, mk, Gk) => {
+   65930: (FF, LF, yF) => {
```

#### 234. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3131-L3132` → after: `L3131-L3132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3131-L3132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3131-L3132) · [Before (L3131-L3132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3131-L3132)

```diff
-       d: () => hk,
-       h: () => ck
+       e: () => VF,
+       g: () => UF
```

#### 235. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3134` → after: `L3134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3134) · [Before (L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3134)

```diff
-     var Qk = Gk(65974);
+     var EF = yF(65926);
```

#### 236. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3141` → after: `L3141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3141) · [Before (L3141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3141)

```diff
-       const [xk, Hk] = hk(kk, mk, ck), Jk = Qk.g - Gk;
+       const [ZF, pF] = VF(FF, LF, UF), uF = EF.f - yF;
```

#### 237. `bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L3144` → after: `L3144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9R3144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-aed26687035feb902677ff6483fde1d46bbbbf0489659bf6488375eceae4b9b9) · [After (L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3144) · [Before (L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L3144)

```diff
-         transform: `rotate(${Jk}rad) translate(-${xk}%, -${Hk}%)`
+         transform: `rotate(${uF}rad) translate(-${ZF}%, -${pF}%)`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (162 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L4)

```diff
-   65989: (kk, mk, Gk) => {
+   65936: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L8)

```diff
-     var Qk = Gk(68);
+     var EF = yF(70);
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L14-L18` → after: `L14-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L14-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L14-L18) · [Before (L14-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L14-L18)

```diff
-     var xk = Gk(4287),
-       Hk = Gk(65752),
-       Jk = Gk(65743),
-       dk = Gk(65380),
-       Zk = Gk(1291),
+     var ZF = yF(4263),
+       pF = yF(65683),
+       uF = yF(65679),
+       HF = yF(65336),
+       NF = yF(1302),
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L20-L25` → after: `L20-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L20-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L20-L25) · [Before (L20-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L20-L25)

```diff
-       Mk = Gk(1807),
-       nk = Gk(42359),
-       ek = Gk(1424),
-       Xk = Gk(65396),
-       Uk = Gk(65400),
-       gk = Gk(450);
+       AF = yF(1824),
+       CF = yF(42466),
+       JF = yF(1469),
+       GF = yF(65350),
+       eF = yF(65356),
+       bF = yF(439);
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L30)

```diff
-       return "tdm" === mk && Pk(kk) ? ck[kk] : null !== (Gk = (0, gk.fb)(kk)) && void 0 !== Gk ? Gk : "#ffffff"
+       return "tdm" === LF && RF(FF) ? UF[FF] : null !== (yF = (0, bF.gb)(FF)) && void 0 !== yF ? yF : "#ffffff"
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L39-L40` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L39-L40) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L39-L40)

```diff
-         Red: `${lk}teamRed`,
-         Blue: `${lk}teamBlue`
+         Red: `${vF}teamRed`,
+         Blue: `${vF}teamBlue`
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L43-L45` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L43-L45) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L43-L45)

```diff
-         diamonds: `${lk}mutation_diamonds`,
-         explosives: `${lk}mutation_explosives`,
-         gungame: `${lk}mutation_gungame`
+         diamonds: `${vF}mutation_diamonds`,
+         explosives: `${vF}mutation_explosives`,
+         gungame: `${vF}mutation_gungame`
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L61-L62` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L61-L62) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L61-L62)

```diff
-     var Ik = Gk(65408),
-       Tk = Gk(1322);
+     var fF = yF(65364),
+       tF = yF(1343);
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L65-L67` → after: `L65-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L65-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L65-L67) · [Before (L65-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L65-L67)

```diff
-         streak: `${lk}scoreIs_streak`,
-         diamonds: `${lk}scoreIs_diamonds`,
-         kills: `${lk}scoreIs_kills`
+         streak: `${vF}scoreIs_streak`,
+         diamonds: `${vF}scoreIs_diamonds`,
+         kills: `${vF}scoreIs_kills`
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L78-L79` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L78-L79) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L78-L79)

```diff
-       } = (0, ek.F)(), ck = (0, Ik.e)(Gk, "leaderboard"), xk = (0, Ik.e)(Gk, "hud"), [, Hk = "lobby", , Jk = "normal", , , dk = "", , , Zk = null] = null !== (mk = xk.wire) && void 0 !== mk ? mk : [], gk = (0, nk.g)("match" === Hk ? xk.endsAt : 0), pk = (0, Uk.l)(), qk = "tdm" == … [truncated]
-       return (0, Tk.jsxs)(Xk.g, {
+       } = (0, JF.H)(), UF = (0, fF.g)(yF, "leaderboard"), ZF = (0, fF.g)(yF, "hud"), [, pF = "lobby", , uF = "normal", , , HF = "", , , NF = null] = null !== (LF = ZF.wire) && void 0 !== LF ? LF : [], bF = (0, CF.e)("match" === pF ? ZF.endsAt : 0), QF = (0, eF.l)(), MF = "tdm" == … [truncated]
+       return (0, tF.jsxs)(GF.e, {
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L81)

```diff
-         title: hk(qk ? `${lk}teamDeathmatch` : `${lk}freeForAll`),
+         title: VF(MF ? `${vF}teamDeathmatch` : `${vF}freeForAll`),
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L89)

```diff
-             children: [(0, Tk.jsx)(Mk.c, {
+             children: [(0, tF.jsx)(AF.b, {
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L91)

```diff
-             }), " ", (0, nk.c)(gk)]
+             }), " ", (0, CF.b)(bF)]
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L98)

```diff
-             children: hk(`${lk}kdLegend`)
+             children: VF(`${vF}kdLegend`)
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L111) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L111)

```diff
-           title: hk(`${lk}players`),
+           title: VF(`${vF}players`),
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L128)

```diff
-       } = (0, ek.F)(), xk = (0, Uk.o)(), Hk = [{
+       } = (0, JF.H)(), ZF = (0, eF.q)(), pF = [{
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L135` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L135) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L135)

```diff
-               children: [" \xb7 ", ck(`${lk}you`)]
+               children: [" \xb7 ", UF(`${vF}you`)]
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L144-L145` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L144-L145) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L144-L145)

```diff
-           title: ck(`${lk}kills`),
-           children: ck(`${lk}killsShort`)
+           title: UF(`${vF}kills`),
+           children: UF(`${vF}killsShort`)
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L150-L151` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L150-L151) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L150-L151)

```diff
-           title: ck(`${lk}deaths`),
-           children: ck(`${lk}deathsShort`)
+           title: UF(`${vF}deaths`),
+           children: UF(`${vF}deathsShort`)
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L155) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L155)

```diff
-         header: ck(`${lk}score`)
+         header: UF(`${vF}score`)
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L157` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L157) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L157)

```diff
-       return (0, Tk.jsx)(Xk.e, {
+       return (0, tF.jsx)(GF.d, {
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L164)

```diff
-           return (0, Tk.jsx)(Xk.b, {
+           return (0, tF.jsx)(GF.c, {
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L171) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L171)

```diff
-               className: jk()("ShootingBoardPlace", `Place${nk}`),
+               className: rF()("ShootingBoardPlace", `Place${CF}`),
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L179)

```diff
-     var ak = Gk(65416);
+     var IF = yF(65373);
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L182)

```diff
-       return `shooting:${kk}`
+       return `shooting:${FF}`
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L184` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L184) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L184)

```diff
-     class Ek extends Ik.b {
+     class WF extends fF.c {
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L211` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L211) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L211)

```diff
-           case hk: {
+           case VF: {
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L258-L260` → after: `L258-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L258-L260) · [Before (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L258-L260)

```diff
-     var Yk = Gk(65419),
-       Ok = Gk(65425),
-       Kk = Gk(65449);
+     var KF = yF(65381),
+       cF = yF(65383),
+       mF = yF(65402);
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L271` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L271) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L271)

```diff
-       } = (0, ek.F)(), xk = (0, Ik.e)(Gk, "lobby");
+       } = (0, JF.H)(), ZF = (0, fF.g)(yF, "lobby");
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L274) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L274)

```diff
-       return (0, Tk.jsx)(Yk.e, {
+       return (0, tF.jsx)(KF.c, {
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L282) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L282)

```diff
-           myVoteWeight: null !== (mk = Hk[10]) && void 0 !== mk ? mk : 1,
+           myVoteWeight: null !== (LF = pF[10]) && void 0 !== LF ? LF : 1,
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L298-L299` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L298-L299) · [Before (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L298-L299)

```diff
-       } = (0, ek.F)(), [, ck, , xk, Hk, Jk, dk, Zk, jk] = mk;
-       return (0, Tk.jsxs)(Ok.f, {
+       } = (0, JF.H)(), [, UF, , ZF, pF, uF, HF, NF, rF] = LF;
+       return (0, tF.jsxs)(cF.h, {
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L318) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L318)

```diff
-         }), "ffa" === Qk && (0, Tk.jsx)(Ok.e, {
+         }), "ffa" === EF && (0, tF.jsx)(cF.f, {
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L324-L330` → after: `L324-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L324-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L324-L330) · [Before (L324-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L324-L330)

```diff
-     var Bk = Gk(19),
-       Nk = Gk(1905),
-       Wk = Gk(42141),
-       Vk = Gk(13034),
-       zk = Gk(2748),
-       Ak = Gk(1500),
-       yk = Gk(65455);
+     var BF = yF(15),
+       oF = yF(1920),
+       sF = yF(42267),
+       SF = yF(13025),
+       lF = yF(2783),
+       OF = yF(1546),
+       jF = yF(65404);
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L339) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L339)

```diff
-       } = (0, ek.F)(), {
+       } = (0, JF.H)(), {
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L341) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L341)

```diff
-       } = (0, Bk.o)(["isTouchScreen"]), [Hk, Jk] = (0, Qk.useState)(null), [dk, Zk] = (0, Qk.useState)(null), {
+       } = (0, BF.k)(["isTouchScreen"]), [pF, uF] = (0, EF.useState)(null), [HF, NF] = (0, EF.useState)(null), {
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L344` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L344) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L344)

```diff
-       (0, yk.b)(Hk, jk);
+       (0, jF.d)(pF, rF);
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L362)

```diff
-             target: "diamonds" === nk ? Xk : 0,
+             target: "diamonds" === CF ? GF : 0,
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L395` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L395) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L395)

```diff
-               children: (0, Tk.jsx)(zk.b, {
+               children: (0, tF.jsx)(lF.d, {
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L405) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L405)

```diff
-             children: (0, Tk.jsx)(zk.b, {
+             children: (0, tF.jsx)(lF.d, {
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L426` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L426) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L426)

```diff
-       return (0, Tk.jsx)(Ak.c, {
+       return (0, tF.jsx)(OF.d, {
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L439-L440` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L439-L440) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L439-L440)

```diff
-       const Qk = (0, nk.g)(mk);
-       return (0, Tk.jsxs)(Ak.c, {
+       const EF = (0, CF.e)(LF);
+       return (0, tF.jsxs)(OF.d, {
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L447)

```diff
-           children: (0, nk.c)(Qk)
+           children: (0, CF.b)(EF)
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L458) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L458)

```diff
-       } = (0, ek.F)(), Gk = mk => kk.leaderboard.filter((kk => kk[2] === mk)), Qk = {
+       } = (0, JF.H)(), yF = LF => FF.leaderboard.filter((FF => FF[2] === LF)), EF = {
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L468` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L468) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L468)

```diff
-       }, [ck, xk] = "Blue" === kk.myTeam ? [hk, Qk] : [Qk, hk], Hk = (Gk, Qk) => (0, Tk.jsxs)(Ak.c, {
+       }, [UF, ZF] = "Blue" === FF.myTeam ? [VF, EF] : [EF, VF], pF = (yF, EF) => (0, tF.jsxs)(OF.d, {
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L471` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L471) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L471)

```diff
-         className: jk()("CubeWarfareSide", Qk, `Team-${Gk.team}`, {
+         className: rF()("CubeWarfareSide", EF, `Team-${yF.team}`, {
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L486` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L486) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L486)

```diff
-               children: (0, Tk.jsx)(Uk.e, {
+               children: (0, tF.jsx)(eF.c, {
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L517` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L517) · [Before (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L517)

```diff
-       } = (0, ek.F)(), Qk = (0, Uk.o)(), hk = null !== (mk = kk.second) && void 0 !== mk ? mk : kk.spectating || kk.playerCount > 1 ? kk.leader : null;
+       } = (0, JF.H)(), EF = (0, eF.q)(), VF = null !== (LF = FF.second) && void 0 !== LF ? LF : FF.spectating || FF.playerCount > 1 ? FF.leader : null;
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L519` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L519) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L519)

```diff
-         children: [!kk.spectating && (0, Tk.jsxs)(Ak.c, {
+         children: [!FF.spectating && (0, tF.jsxs)(OF.d, {
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L524) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L524)

```diff
-             "--team": (0, gk.fb)(kk.myTeam)
+             "--team": (0, bF.gb)(FF.myTeam)
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L547` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L547) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L547)

```diff
-         }), kk.clock, null !== hk && (0, Tk.jsxs)(Ak.c, {
+         }), FF.clock, null !== VF && (0, tF.jsxs)(OF.d, {
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L585) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L585)

```diff
-             transform: `scaleX(${Math.min(1,mk/Gk)})`
+             transform: `scaleX(${Math.min(1,LF/yF)})`
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L590` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L590) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L590)

```diff
-     var Gm = Gk(42350);
+     var LL = yF(42453);
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L597` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L597) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L597)

```diff
-       } = (0, Bk.o)(["isTouchScreen"]);
+       } = (0, BF.k)(["isTouchScreen"]);
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L604` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L604) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L604)

```diff
-       }) : (0, Tk.jsx)(Gm.g, {
+       }) : (0, tF.jsx)(LL.f, {
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L619` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L619) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L619)

```diff
-       } = (0, ek.F)(), hk = mk[11], ck = mk[12], xk = ck.findIndex((kk => {
+       } = (0, JF.H)(), VF = LF[11], UF = LF[12], ZF = UF.findIndex((FF => {
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L627` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L627) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L627)

```diff
-           children: [(0, Tk.jsx)(Mk.c, {
+           children: [(0, tF.jsx)(AF.b, {
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L641` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L641) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L641)

```diff
-             children: [(0, Tk.jsxs)(Ak.c, {
+             children: [(0, tF.jsxs)(OF.d, {
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L648) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L648)

```diff
-                   transform: `scaleY(${Uk})`
+                   transform: `scaleY(${eF})`
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L650` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L650) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L650)

```diff
-               }), (0, Tk.jsx)(Mk.c, {
+               }), (0, tF.jsx)(AF.b, {
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L664` → after: `L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L664) · [Before (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L664)

```diff
-                   children: [(0, Tk.jsx)(Mk.c, {
+                   children: [(0, tF.jsx)(AF.b, {
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L674` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L674) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L674)

```diff
-     var cm = Gk(65466);
+     var VL = yF(65417);
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L681-L682` → after: `L681-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L681-L682) · [Before (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L681-L682)

```diff
-       const Gk = jm((0, Ik.e)(mk, "kill"), 2500),
-         Qk = (0, Uk.o)();
+       const yF = NL((0, fF.g)(LF, "kill"), 2500),
+         EF = (0, eF.q)();
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L695` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L695) · [Before (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L695)

```diff
-       const Gk = jm((0, Ik.e)(mk, "tier"), 3500);
+       const yF = NL((0, fF.g)(LF, "tier"), 3500);
```

#### 65. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L712) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L712)

```diff
-       } = (0, ek.F)(), xk = xm[Math.min(Qk, xm.length - 1)];
+       } = (0, JF.H)(), ZF = UL[Math.min(EF, UL.length - 1)];
```

#### 66. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L718` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L718) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L718)

```diff
-         }), (0, Tk.jsxs)(Ak.c, {
+         }), (0, tF.jsxs)(OF.d, {
```

#### 67. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L731` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L731) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L731)

```diff
-           children: [hk > 0 && (0, Tk.jsxs)(Ak.c, {
+           children: [VF > 0 && (0, tF.jsxs)(OF.d, {
```

#### 68. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L736` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L736) · [Before (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L736)

```diff
-             children: [`+${hk}`, (0, Tk.jsx)(Mk.c, {
+             children: [`+${VF}`, (0, tF.jsx)(AF.b, {
```

#### 69. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L740` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L740) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L740)

```diff
-           }), Gk && (0, Tk.jsxs)(Ak.c, {
+           }), yF && (0, tF.jsxs)(OF.d, {
```

#### 70. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L745` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L745) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L745)

```diff
-             children: [(0, Tk.jsx)(Mk.c, {
+             children: [(0, tF.jsx)(AF.b, {
```

#### 71. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L761-L762` → after: `L761-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L761-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L761-L762) · [Before (L761-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L761-L762)

```diff
-       } = (0, ek.F)();
-       return (0, Tk.jsxs)(Ak.c, {
+       } = (0, JF.H)();
+       return (0, tF.jsxs)(OF.d, {
```

#### 72. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L766` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L766) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L766)

```diff
-         children: [(0, Tk.jsx)(Ak.c, {
+         children: [(0, tF.jsx)(OF.d, {
```

#### 73. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L769` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L769) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L769)

```diff
-           children: (0, Tk.jsx)(Mk.c, {
+           children: (0, tF.jsx)(AF.b, {
```

#### 74. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L789` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L789) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L789)

```diff
-       return (0, cm.c)(kk ? kk.at + mk : 0), kk && performance.now() - kk.at < mk ? kk : null
+       return (0, VL.b)(FF ? FF.at + LF : 0), FF && performance.now() - FF.at < LF ? FF : null
```

#### 75. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L791` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L791) · [Before (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L791)

```diff
-     var Mm = Gk(4249);
+     var rL = yF(4224);
```

#### 76. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L795` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L795) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L795)

```diff
-       const Gk = null === (kk = (0, Mm.n)("currencyAmounts")) || void 0 === kk || null === (mk = kk.gold) || void 0 === mk ? void 0 : mk.amount,
+       const yF = null === (FF = (0, rL.j)("currencyAmounts")) || void 0 === FF || null === (LF = FF.gold) || void 0 === LF ? void 0 : LF.amount,
```

#### 77. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L800` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L800) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L800)

```diff
-       }), [Gk]), void 0 === Gk ? null : (0, Tk.jsx)(Gm.g, {
+       }), [yF]), void 0 === yF ? null : (0, tF.jsx)(LL.f, {
```

#### 78. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L802` → after: `L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L802) · [Before (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L802)

```diff
-         children: (0, Tk.jsxs)(Ak.c, {
+         children: (0, tF.jsxs)(OF.d, {
```

#### 79. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L808` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L808) · [Before (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L808)

```diff
-           children: [(0, Tk.jsx)(Mk.c, {
+           children: [(0, tF.jsx)(AF.b, {
```

#### 80. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L829` → after: `L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L829) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L829)

```diff
-       return (0, cm.c)(mk), mk <= performance.now() ? null : (0, Tk.jsx)("div", {
+       return (0, VL.b)(LF), LF <= performance.now() ? null : (0, tF.jsx)("div", {
```

#### 81. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L840-L841` → after: `L840-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L840-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L840-L841) · [Before (L840-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L840-L841)

```diff
-       } = (0, ek.F)(), [hk] = (0, Qk.useState)((() => Math.max(0, mk - performance.now())));
-       return (0, cm.c)(mk), mk <= performance.now() ? null : (0, Tk.jsxs)(Ak.c, {
+       } = (0, JF.H)(), [VF] = (0, EF.useState)((() => Math.max(0, LF - performance.now())));
+       return (0, VL.b)(LF), LF <= performance.now() ? null : (0, tF.jsxs)(OF.d, {
```

#### 82. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L845` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L845) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L845)

```diff
-         children: [(0, Tk.jsx)(Mk.c, {
+         children: [(0, tF.jsx)(AF.b, {
```

#### 83. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L856` → after: `L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L856) · [Before (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L856)

```diff
-             "--cubeWarfareDrainMs": `${hk}ms`
+             "--cubeWarfareDrainMs": `${VF}ms`
```

#### 84. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L861-L862` → after: `L861-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L861-L862) · [Before (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L861-L862)

```diff
-     var gm = Gk(65459),
-       lm = Gk(2556);
+     var eL = yF(65412),
+       bL = yF(2605);
```

#### 85. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L881` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L881) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L881)

```diff
-       } = (0, ek.F)(), xk = function(kk, mk, Gk) {
+       } = (0, JF.H)(), ZF = function(FF, LF, yF) {
```

#### 86. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L883` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L883) · [Before (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L883)

```diff
-         return (0, Nk.h)("middleScreenBarInitiate", (kk => {
+         return (0, oF.f)("middleScreenBarInitiate", (FF => {
```

#### 87. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L891` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L891) · [Before (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L891)

```diff
-         })), (0, Nk.h)("middleScreenBarRemove", (() => {
+         })), (0, oF.f)("middleScreenBarRemove", (() => {
```

#### 88. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L908) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L908)

```diff
-       return (0, Tk.jsx)(Gm.g, {
+       return (0, tF.jsx)(LL.f, {
```

#### 89. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L910` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L910) · [Before (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L910)

```diff
-         children: (0, Tk.jsxs)(Ak.c, {
+         children: (0, tF.jsxs)(OF.d, {
```

#### 90. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L923` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L923) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L923)

```diff
-               children: `/ ${hk}`
+               children: `/ ${VF}`
```

#### 91. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L930` → after: `L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L930) · [Before (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L930)

```diff
-                 "--cubeWarfareReloadMs": `${xk.ms}ms`
+                 "--cubeWarfareReloadMs": `${ZF.ms}ms`
```

#### 92. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L935` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L935) · [Before (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L935)

```diff
-             children: (0, Tk.jsx)(zk.b, {
+             children: (0, tF.jsx)(lF.d, {
```

#### 93. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L953-L955` → after: `L953-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L953-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L953-L955) · [Before (L953-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L953-L955)

```diff
-       const Gk = (0, Ik.e)(mk, "hud"),
-         hk = (0, Ik.e)(mk, "leaderboard"),
-         ck = (0, Uk.m)();
+       const yF = (0, fF.g)(LF, "hud"),
+         VF = (0, fF.g)(LF, "leaderboard"),
+         UF = (0, eF.p)();
```

#### 94. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L971` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L971) · [Before (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L971)

```diff
-               streakLabel: kk => `\xd7${kk}`
+               streakLabel: FF => `\xd7${FF}`
```

#### 95. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1008` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1008) · [Before (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1008)

```diff
-       } = (0, Bk.o)(["isTouchScreen"]), hk = (0, Nk.k)("aimingOverlay", "none"), ck = (0, Tk.jsx)(em, {
+       } = (0, BF.k)(["isTouchScreen"]), VF = (0, oF.g)("aimingOverlay", "none"), UF = (0, tF.jsx)(CL, {
```

#### 96. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1015` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1015) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1015)

```diff
-       if (!Qk) return (0, Tk.jsxs)(gm.b, {
+       if (!EF) return (0, tF.jsxs)(eL.e, {
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1021` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1021) · [Before (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1021)

```diff
-         children: [(0, Tk.jsxs)(gm.b, {
+         children: [(0, tF.jsxs)(eL.e, {
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1025` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1025) · [Before (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1025)

```diff
-         }), (0, Tk.jsx)(gm.b, {
+         }), (0, tF.jsx)(eL.e, {
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1032-L1037` → after: `L1032-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1032-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1032-L1037) · [Before (L1032-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1032-L1037)

```diff
-     var Rm = Gk(65478),
-       Pm = Gk(439),
-       Lm = Gk(1298),
-       im = Gk(1913),
-       Im = Gk(65482),
-       Tm = Gk(65473);
+     var aL = yF(65426),
+       RL = yF(430),
+       qL = yF(1309),
+       gL = yF(1936),
+       fL = yF(65428),
+       tL = yF(65423);
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1048` → after: `L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1048) · [Before (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1048)

```diff
-       } = (0, ek.F)(), xk = (0, Ik.e)(Gk, "death"), Hk = (0, Ik.e)(Gk, "leaderboard"), Jk = (0, Uk.o)(), dk = (0, Tm.f)(xk, hk.alive), [, Zk, jk, nk, Xk, gk, qk, Ck, Rk] = null !== dk && void 0 !== dk ? dk : [], Pk = "player" === Zk && "" !== jk, Lk = null === (mk = Hk.find((kk = … [truncated]
+       } = (0, JF.H)(), ZF = (0, fF.g)(yF, "death"), pF = (0, fF.g)(yF, "leaderboard"), uF = (0, eF.q)(), HF = (0, tL.f)(ZF, VF.alive), [, NF, rF, CF, GF, bF, MF, wF, aF] = null !== HF && void 0 !== HF ? HF : [], RF = "player" === NF && "" !== rF, qF = null === (LF = pF.find((FF = … [truncated]
```

#### 101. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1054-L1057` → after: `L1054-L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1054-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1054-L1057) · [Before (L1054-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1054-L1057)

```diff
-         children: [(0, Tk.jsx)(Im.d, {
-           killerId: Pk && null !== jk && void 0 !== jk ? jk : null,
-           eyebrow: Pk && ck(`${lk}killedBy`),
-           title: Pk ? Jk(null !== nk && void 0 !== nk ? nk : "") : ck(um(Zk)),
+         children: [(0, tF.jsx)(fL.b, {
+           killerId: RF && null !== rF && void 0 !== rF ? rF : null,
+           eyebrow: RF && UF(`${vF}killedBy`),
+           title: RF ? uF(null !== CF && void 0 !== CF ? CF : "") : UF(kL(NF)),
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1061` → after: `L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1061) · [Before (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1061)

```diff
-               children: (0, Tk.jsx)(zk.b, {
+               children: (0, tF.jsx)(lF.d, {
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1070` → after: `L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1070) · [Before (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1070)

```diff
-               children: [(0, Tk.jsx)(Mk.c, {
+               children: [(0, tF.jsx)(AF.b, {
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1072` → after: `L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1072) · [Before (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1072)

```diff
-               }), " ", ck(`${lk}headshot`)]
+               }), " ", UF(`${vF}headshot`)]
```

#### 105. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1078` → after: `L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1078) · [Before (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1078)

```diff
-           children: [(0, Tk.jsx)(Uk.h, {
+           children: [(0, tF.jsx)(eF.i, {
```

#### 106. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1081-L1082` → after: `L1081-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1081-L1082) · [Before (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1081-L1082)

```diff
-             label: ck(`${lk}killsThisLife`)
-           }), (0, Tk.jsx)(Uk.h, {
+             label: UF(`${vF}killsThisLife`)
+           }), (0, tF.jsx)(eF.i, {
```

#### 107. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1084` → after: `L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1084) · [Before (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1084)

```diff
-             icon: (0, Tk.jsx)(Mk.c, {
+             icon: (0, tF.jsx)(AF.b, {
```

#### 108. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1088-L1089` → after: `L1088-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1088-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1088-L1089) · [Before (L1088-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1088-L1089)

```diff
-             label: ck(`${lk}streakPoints`)
-           }), (0, Tk.jsx)(Uk.h, {
+             label: UF(`${vF}streakPoints`)
+           }), (0, tF.jsx)(eF.i, {
```

#### 109. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1091` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1091) · [Before (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1091)

```diff
-             icon: (0, Tk.jsx)(Mk.c, {
+             icon: (0, tF.jsx)(AF.b, {
```

#### 110. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1094-L1095` → after: `L1094-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1094-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1094-L1095) · [Before (L1094-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1094-L1095)

```diff
-             value: `+${Rk}`,
-             label: ck(`${lk}goldEarned`),
+             value: `+${aF}`,
+             label: UF(`${vF}goldEarned`),
```

#### 111. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1103` → after: `L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1103) · [Before (L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1103)

```diff
-               Lm.f.openPage(Pm.p.SHOP)
+               qL.e.openPage(RL.m.SHOP)
```

#### 112. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1108` → after: `L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1108) · [Before (L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1108)

```diff
-               children: [ck(`${lk}changeLoadout`), (0, Tk.jsx)(lm.c, {
+               children: [UF(`${vF}changeLoadout`), (0, tF.jsx)(bL.c, {
```

#### 113. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1124` → after: `L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1124) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1124)

```diff
-           return `${lk}diedSelf`;
+           return `${vF}diedSelf`;
```

#### 114. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1126` → after: `L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1126) · [Before (L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1126)

```diff
-           return `${lk}diedVoid`;
+           return `${vF}diedVoid`;
```

#### 115. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1131` → after: `L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1131) · [Before (L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1131)

```diff
-     var Dm = Gk(2629);
+     var PL = yF(2687);
```

#### 116. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1133-L1134` → after: `L1133-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1133-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1133-L1134) · [Before (L1133-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1133-L1134)

```diff
-       wm = [`${lk}place1`, `${lk}place2`, `${lk}place3`],
-       Em = [`${lk}place1Short`, `${lk}place2Short`, `${lk}place3Short`],
+       IL = [`${vF}place1`, `${vF}place2`, `${vF}place3`],
+       DL = [`${vF}place1Short`, `${vF}place2Short`, `${vF}place3Short`],
```

#### 117. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1136-L1138` → after: `L1136-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1136-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1136-L1138) · [Before (L1136-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1136-L1138)

```diff
-         streak: `${lk}reasonTimeUp_streak`,
-         diamonds: `${lk}reasonTimeUp_diamonds`,
-         kills: `${lk}reasonTimeUp_kills`
+         streak: `${vF}reasonTimeUp_streak`,
+         diamonds: `${vF}reasonTimeUp_diamonds`,
+         kills: `${vF}reasonTimeUp_kills`
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1142-L1143` → after: `L1142-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1142-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1142-L1143) · [Before (L1142-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1142-L1143)

```diff
-         diamonds: `${lk}reasonTarget_diamonds`,
-         kills: `${lk}reasonTarget_kills`
+         diamonds: `${vF}reasonTarget_diamonds`,
+         kills: `${vF}reasonTarget_kills`
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1150-L1154` → after: `L1150-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1150-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1150-L1154) · [Before (L1150-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1150-L1154)

```diff
-       const Gk = (0, Ik.e)(mk, "roundEnd"),
-         Qk = (0, Ik.e)(mk, "hud").wire,
-         hk = (0, Dm.l)("localPlayerAlive"),
-         ck = (0, nk.g)(Gk.lobbyAt),
-         xk = (0, Uk.m)();
+       const yF = (0, fF.g)(LF, "roundEnd"),
+         EF = (0, fF.g)(LF, "hud").wire,
+         VF = (0, PL.i)("localPlayerAlive"),
+         UF = (0, CF.e)(yF.lobbyAt),
+         ZF = (0, eF.p)();
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1171` → after: `L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1171) · [Before (L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1171)

```diff
-       } = (0, ek.F)(), [Hk] = (0, Qk.useState)((() => Math.max(0, hk - performance.now()))), Jk = (0, Uk.o)(), [, dk, Zk, nk, , Xk, gk, pk, Rk, Pk, , Lk, Ik, vk, Sk, uk, Dk, ak] = mk, [, , wk, Ek, , Yk, Ok, Kk] = Gk, bk = "tdm" === wk, tk = kk => kk === Ok ? xk(`${lk}teamYours`,  … [truncated]
+       } = (0, JF.H)(), [pF] = (0, EF.useState)((() => Math.max(0, VF - performance.now()))), uF = (0, eF.q)(), [, HF, NF, CF, , GF, bF, QF, aF, RF, , qF, fF, XF, kF, PF, nF, IF] = LF, [, , DF, WF, , KF, cF, mF] = yF, hF = "tdm" === DF, zF = FF => FF === cF ? ZF(`${vF}teamYours`,  … [truncated]
```

#### 121. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1177-L1178` → after: `L1177-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1177-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1177-L1178) · [Before (L1177-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1177-L1178)

```diff
-           "--lobbyMs": `${ak}ms`,
-           "--lobbyElapsedMs": `${Math.max(0,ak-Hk)}ms`
+           "--lobbyMs": `${IF}ms`,
+           "--lobbyElapsedMs": `${Math.max(0,IF-pF)}ms`
```

#### 122. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1180` → after: `L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1180) · [Before (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1180)

```diff
-         children: [(0, Tk.jsx)(Uk.f, {
+         children: [(0, tF.jsx)(eF.g, {
```

#### 123. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1204` → after: `L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1204) · [Before (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1204)

```diff
-               children: "win" === dk ? xk(`${lk}youWonWith`) : xk(`${lk}playerWonWith`, {
+               children: "win" === HF ? ZF(`${vF}youWonWith`) : ZF(`${vF}playerWonWith`, {
```

#### 124. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1225` → after: `L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1225) · [Before (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1225)

```diff
-           children: [(0, Tk.jsx)(Uk.h, {
+           children: [(0, tF.jsx)(eF.i, {
```

#### 125. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1228-L1229` → after: `L1228-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1228-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1228-L1229) · [Before (L1228-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1228-L1229)

```diff
-             label: xk(`${lk}kills`)
-           }), (0, Tk.jsx)(Uk.h, {
+             label: ZF(`${vF}kills`)
+           }), (0, tF.jsx)(eF.i, {
```

#### 126. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1232-L1233` → after: `L1232-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1232-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1232-L1233) · [Before (L1232-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1232-L1233)

```diff
-             label: xk(`${lk}deaths`)
-           }), (0, Tk.jsx)(Uk.h, {
+             label: ZF(`${vF}deaths`)
+           }), (0, tF.jsx)(eF.i, {
```

#### 127. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1235` → after: `L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1235) · [Before (L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1235)

```diff
-             icon: (0, Tk.jsx)(Mk.c, {
+             icon: (0, tF.jsx)(AF.b, {
```

#### 128. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1239-L1240` → after: `L1239-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1239-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1239-L1240) · [Before (L1239-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1239-L1240)

```diff
-             label: xk(`${lk}bestStreak`)
-           }), (0, Tk.jsx)(Uk.h, {
+             label: ZF(`${vF}bestStreak`)
+           }), (0, tF.jsx)(eF.i, {
```

#### 129. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1242` → after: `L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1242) · [Before (L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1242)

```diff
-             icon: (0, Tk.jsx)(Mk.c, {
+             icon: (0, tF.jsx)(AF.b, {
```

#### 130. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1245-L1246` → after: `L1245-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1245-L1246) · [Before (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1245-L1246)

```diff
-             value: `+${Dk}`,
-             label: xk(`${lk}goldEarned`),
+             value: `+${nF}`,
+             label: ZF(`${vF}goldEarned`),
```

#### 131. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1252` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1252) · [Before (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1252)

```diff
-             children: xk(`${lk}backToLobby`, {
+             children: ZF(`${vF}backToLobby`, {
```

#### 132. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1265` → after: `L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1265) · [Before (L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1265)

```diff
-       return Qk && Gk ? kk(`${lk}teamWins`, {
+       return EF && yF ? FF(`${vF}teamWins`, {
```

#### 133. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1267` → after: `L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1267) · [Before (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1267)

```diff
-       }) : Qk ? "" === Jk ? kk(`${lk}matchOver`) : kk(`${lk}playerWins`, {
+       }) : EF ? "" === uF ? FF(`${vF}matchOver`) : FF(`${vF}playerWins`, {
```

#### 134. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1269` → after: `L1269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1269) · [Before (L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1269)

```diff
-       }) : "win" === ck ? kk(`${lk}victory`) : Gk || 0 === xk ? kk(`${lk}defeat`) : xk <= wm.length ? kk(wm[xk - 1]) : kk(`${lk}placeNth`, {
+       }) : "win" === UF ? FF(`${vF}victory`) : yF || 0 === ZF ? FF(`${vF}defeat`) : ZF <= IL.length ? FF(IL[ZF - 1]) : FF(`${vF}placeNth`, {
```

#### 135. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1282` → after: `L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1282) · [Before (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1282)

```diff
-           }) : kk(`${lk}reasonTarget`)
+           }) : FF(`${vF}reasonTarget`)
```

#### 136. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1285` → after: `L1285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1285) · [Before (L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1285)

```diff
-           return kk(Gk ? `${lk}reasonLastTeam` : `${lk}reasonLastPlayer`)
+           return FF(yF ? `${vF}reasonLastTeam` : `${vF}reasonLastPlayer`)
```

#### 137. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1298-L1299` → after: `L1298-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1298-L1299) · [Before (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1298-L1299)

```diff
-       } = (0, ek.F)(), xk = (0, Uk.o)(), [Hk, Jk, dk, Zk, nk] = mk, Xk = (0, Uk.l)();
-       return (0, Tk.jsxs)(Ak.c, {
+       } = (0, JF.H)(), ZF = (0, eF.q)(), [pF, uF, HF, NF, CF] = LF, GF = (0, eF.l)();
+       return (0, tF.jsxs)(OF.d, {
```

#### 138. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1302` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1302) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1302)

```diff
-         className: jk()("ShootingPodiumCard", `Place${Gk+1}`, {
+         className: rF()("ShootingPodiumCard", `Place${yF+1}`, {
```

#### 139. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1310` → after: `L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1310) · [Before (L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1310)

```diff
-           children: (0, Tk.jsx)(Mk.c, {
+           children: (0, tF.jsx)(AF.b, {
```

#### 140. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1315` → after: `L1315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1315) · [Before (L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1315)

```diff
-           children: (0, Tk.jsx)(Uk.e, {
+           children: (0, tF.jsx)(eF.c, {
```

#### 141. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1320` → after: `L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1320) · [Before (L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1320)

```diff
-           children: [ck(Em[Gk]), Qk && ` \xb7 ${ck(`${lk}mvp`)}`]
+           children: [UF(DL[yF]), EF && ` \xb7 ${UF(`${vF}mvp`)}`]
```

#### 142. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1326` → after: `L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1326) · [Before (L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1326)

```diff
-           children: ck(`${lk}podiumStats`, {
+           children: UF(`${vF}podiumStats`, {
```

#### 143. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1340-L1341` → after: `L1340-L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1340-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1340-L1341) · [Before (L1340-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1340-L1341)

```diff
-       const Hk = "lobby" !== (null !== (mk = null === (Gk = (0, Ik.e)(hk, "hud").wire) || void 0 === Gk ? void 0 : Gk[1]) && void 0 !== mk ? mk : "lobby");
-       return (0, Rm.e)(Hk), (0, Qk.useEffect)((() => (0, xk.Q)((kk => (0, Tk.jsx)(Sm, {
+       const pF = "lobby" !== (null !== (LF = null === (yF = (0, fF.g)(VF, "hud").wire) || void 0 === yF ? void 0 : yF[1]) && void 0 !== LF ? LF : "lobby");
+       return (0, aL.e)(pF), (0, EF.useEffect)((() => (0, ZF.L)((FF => (0, tF.jsx)(XL, {
```

#### 144. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1374` → after: `L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1374) · [Before (L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1374)

```diff
-             document.body.classList.add(zm), document.body.classList.toggle(Am, "ffa" === Mk), ek = new Jk.d(kk, Zk), Xk = (0, dk.g)(kk), nk = (0, xk.S)((0, Qk.createElement)(Qk.Fragment, null, (0, Qk.createElement)(Hk.e, {
+             document.body.classList.add(SL), document.body.classList.toggle(lL, "ffa" === AF), JF = new uF.d(FF, NF), GF = (0, HF.f)(FF), CF = (0, ZF.N)((0, EF.createElement)(EF.Fragment, null, (0, EF.createElement)(pF.b, {
```

#### 145. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1396` → after: `L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1396) · [Before (L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1396)

```diff
-             if (jk.fj(kk, mk), kk === hk) {
+             if (rF.Ir(FF, LF), FF === VF) {
```

#### 146. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1405` → after: `L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1405) · [Before (L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1405)

```diff
-   65752: (kk, mk, Gk) => {
+   65683: (FF, LF, yF) => {
```

#### 147. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1407` → after: `L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1407) · [Before (L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1407)

```diff
-       e: () => ck
+       b: () => UF
```

#### 148. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1409-L1410` → after: `L1409-L1410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1409-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1409-L1410) · [Before (L1409-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1409-L1410)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1322);
+     var EF = yF(70),
+       VF = yF(1343);
```

#### 149. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1429` → after: `L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1429) · [Before (L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1429)

```diff
-   65743: (kk, mk, Gk) => {
+   65679: (FF, LF, yF) => {
```

#### 150. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1433-L1434` → after: `L1433-L1434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1433-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1433-L1434) · [Before (L1433-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1433-L1434)

```diff
-     var Qk = Gk(4260),
-       hk = Gk(27);
+     var EF = yF(4238),
+       VF = yF(22);
```

#### 151. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1450` → after: `L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1450) · [Before (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1450)

```diff
-         }, this.maxHealth = null, this.YQ = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = kk => {
+         }, this.maxHealth = null, this.KE = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = FF => {
```

#### 152. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1452` → after: `L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1452) · [Before (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1452)

```diff
-           this.clearHits(), this.root = kk, this.lowLayer = null !== (mk = null === kk || void 0 === kk ? void 0 : kk.querySelector(".DamageFeedbackLow")) && void 0 !== mk ? mk : null, this.arcLayer = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.querySelector(".Damag … [truncated]
+           this.clearHits(), this.root = FF, this.lowLayer = null !== (LF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".DamageFeedbackLow")) && void 0 !== LF ? LF : null, this.arcLayer = null !== (yF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".Damag … [truncated]
```

#### 153. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1457` → after: `L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1457) · [Before (L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1457)

```diff
-         }, this.enabled = xk, this.token = hk.l.subscribe("damagedByOtherPlayer", (kk => {
+         }, this.enabled = ZF, this.token = VF.j.subscribe("damagedByOtherPlayer", (FF => {
```

#### 154. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1460` → after: `L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1460) · [Before (L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1460)

```diff
-             wQ: Gk
+             DE: yF
```

#### 155. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1473` → after: `L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1473) · [Before (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1473)

```diff
-         hk.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(ck, xk)
+         VF.j.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(UF, ZF)
```

#### 156. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1484` → after: `L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1484) · [Before (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1484)

```diff
-           Gk = null !== (kk = null === mk || void 0 === mk ? void 0 : mk.watchingId) && void 0 !== kk ? kk : null;
+           yF = null !== (FF = null === LF || void 0 === LF ? void 0 : LF.watchingId) && void 0 !== FF ? FF : null;
```

#### 157. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1493-L1494` → after: `L1493-L1494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1493-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1493-L1494) · [Before (L1493-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1493-L1494)

```diff
-         if (this.readHealth = hk, this.readShield = ck, this.readMaxHealth = xk, null === hk || void 0 === hk || !xk) return this.lastHealthPool = null, this.maxHealth = null, this.YQ = 1, this.dead = !1, void this.drawLow();
-         const Hk = hk + (null !== ck && void 0 !== ck ? ck : 0);
+         if (this.readHealth = VF, this.readShield = UF, this.readMaxHealth = ZF, null === VF || void 0 === VF || !ZF) return this.lastHealthPool = null, this.maxHealth = null, this.KE = 1, this.dead = !1, void this.drawLow();
+         const pF = VF + (null !== UF && void 0 !== UF ? UF : 0);
```

#### 158. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1506` → after: `L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1506) · [Before (L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1506)

```diff
-         this.dead = hk <= 0, this.dead && this.clearHits(), this.lastHealthPool = Hk, this.maxHealth = xk, this.YQ = hk > 0 ? hk / xk : 1, this.drawLow()
+         this.dead = VF <= 0, this.dead && this.clearHits(), this.lastHealthPool = pF, this.maxHealth = ZF, this.KE = VF > 0 ? VF / ZF : 1, this.drawLow()
```

#### 159. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1526-L1529` → after: `L1526-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1526-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1526-L1529) · [Before (L1526-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1526-L1529)

```diff
-         const kk = jk((Hk - this.YQ) / .25),
-           mk = jk((Jk - this.YQ) / .15000000000000002),
-           Gk = this.YQ < Hk;
-         this.lowLayer.classList.toggle("Active", Gk), this.lowLayer.classList.toggle("Critical", this.YQ < Jk), this.lowLayer.style.opacity = String(Gk ? .55 + .3 * kk + .15 * mk : 0)
+         const FF = rF((pF - this.KE) / .25),
+           LF = rF((uF - this.KE) / .15000000000000002),
+           yF = this.KE < pF;
+         this.lowLayer.classList.toggle("Active", yF), this.lowLayer.classList.toggle("Critical", this.KE < uF), this.lowLayer.style.opacity = String(yF ? .55 + .3 * FF + .15 * LF : 0)
```

#### 160. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1581` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1581) · [Before (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1581)

```diff
-         (null === kk.drawnAngle || Math.abs(mk - kk.drawnAngle) > .005) && (kk.drawnAngle = mk, kk.element.style.rotate = `${mk}rad`)
+         (null === FF.drawnAngle || Math.abs(LF - FF.drawnAngle) > .005) && (FF.drawnAngle = LF, FF.element.style.rotate = `${LF}rad`)
```

#### 161. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1586) · [Before (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1586)

```diff
-         let ck = this.flashes.find((mk => null === mk.angle || null === kk ? mk.angle === kk : Zk(mk.angle, kk) < .5));
+         let UF = this.flashes.find((LF => null === LF.angle || null === FF ? LF.angle === FF : NF(LF.angle, FF) < .5));
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1636` → after: `L1636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40R1636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-492507b55a25b444189fa4c9adb32e623899fbf94e805bd7acbc8d99d1e8fe40) · [After (L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1636) · [Before (L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1636)

```diff
-         ck.glow.classList.toggle("Everywhere", null === kk), ek.setProperty("--glowX", `${Jk}px`), ek.setProperty("--glowY", `${dk}px`), ek.setProperty("--glowRx", `${jk}px`), ek.setProperty("--glowRy", `${nk}px`), ck.element.style.transformOrigin = `${Jk}px ${dk}px`, null === (h … [truncated]
+         UF.glow.classList.toggle("Everywhere", null === FF), JF.setProperty("--glowX", `${uF}px`), JF.setProperty("--glowY", `${HF}px`), JF.setProperty("--glowRx", `${rF}px`), JF.setProperty("--glowRy", `${CF}px`), UF.element.style.transformOrigin = `${uF}px ${HF}px`, null === (V … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-5c6793528ff932ad815182c8147cd3f4fb9ac1d11848997b2c28cdf5db120774)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-5c6793528ff932ad815182c8147cd3f4fb9ac1d11848997b2c28cdf5db120774R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-5c6793528ff932ad815182c8147cd3f4fb9ac1d11848997b2c28cdf5db120774) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyIslands-skyIslandsClient.js#L4)

```diff
-   65991: (kk, mk, Gk) => {
+   65939: (FF, LF, yF) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (n07lhx.7a0e17e6 → txy4so.c1788b14)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (747 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4-L38` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4) · [Before (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4-L38)

```diff
-   65997: (kk, mk, Gk) => {
-     var Qk = {
-       "./combat_1.png": 66006,
-       "./dungeon_crumbling_crypt.png": 66011,
-       "./dungeon_frozen_hollow.png": 66013,
-       "./dungeon_wildwood_grove.png": 66016,
-       "./dungeons.png": 66020,
-       "./farming_1.png": 66023,
-       "./fishing_1.png": 66028,
-       "./hub.png": 66035,
-       "./island.png": 66040,
-       "./mining_1.png": 66043,
-       "./mining_1_bridge.png": 66052,
-       "./mining_1_gallery.png": 66055,
-       "./mining_1_hollow.png": 66060,
-       "./mining_1_village.png": 66067
- ... (19 more removed lines; see GitHub link above)
+   42453: (FF, LF, yF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L40` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6-L7) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L40)

```diff
-       e: () => Uk,
+       c: () => eF,
+       f: () => vF,
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L44-L46` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10-L12) · [Before (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L44-L46)

```diff
-       l: () => Mk,
-       o: () => pk,
-       q: () => gk
+       n: () => AF,
+       q: () => QF,
+       u: () => bF
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L48-L52` → after: `L14-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L14-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L14-L18) · [Before (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L48-L52)

```diff
-     var Qk = Gk(39111),
-       hk = Gk(4287),
-       ck = Gk(4290),
-       xk = Gk(12767),
-       Hk = Gk(1905),
+     var EF = yF(39270),
+       VF = yF(4263),
+       UF = yF(4271),
+       ZF = yF(12743),
+       pF = yF(1920),
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L54` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L20) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L54)

```diff
-       dk = Gk(68),
+       HF = yF(70),
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L56` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L22) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L56)

```diff
-       jk = Gk(1322);
+       rF = yF(1343);
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L60-L61` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L26-L27) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L60-L61)

```diff
-       return (0, Hk.k)(hk.f, (0, hk.D)()), (0, jk.jsx)(jk.Fragment, {
-         children: null === (kk = (0, hk.D)()) || void 0 === kk ? void 0 : kk.content
+       return (0, pF.g)(VF.c, (0, VF.z)()), (0, rF.jsx)(rF.Fragment, {
+         children: null === (FF = (0, VF.z)()) || void 0 === FF ? void 0 : FF.content
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L70-L71` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L36-L37) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L70-L71)

```diff
-       (0, Hk.k)(hk.f, (0, hk.D)());
-       const Jk = null === (mk = (0, hk.D)()) || void 0 === mk ? void 0 : mk.menu;
+       (0, pF.g)(VF.c, (0, VF.z)());
+       const uF = null === (LF = (0, VF.z)()) || void 0 === LF ? void 0 : LF.menu;
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L74-L75` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L40-L41) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L74-L75)

```diff
-         Gk || (null === Jk || void 0 === Jk || null === (kk = Jk.onClose) || void 0 === kk || kk.call(Jk), (0, ck.p)())
-       }), [Gk, Jk]), (0, dk.useEffect)((() => Gk ? (0, xk.g)(ck.y, ck.e) : void 0), [Gk]), (0, jk.jsx)(Qk.d, {
+         yF || (null === uF || void 0 === uF || null === (FF = uF.onClose) || void 0 === FF || FF.call(uF), (0, UF.k)())
+       }), [yF, uF]), (0, HF.useEffect)((() => yF ? (0, ZF.e)(UF.r, UF.f) : void 0), [yF]), (0, rF.jsx)(EF.b, {
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L85` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L51) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L85)

```diff
-       return mk || (mk = new Jk.e, ek.set(kk, mk)), mk
+       return LF || (LF = new uF.c, JF.set(FF, LF)), LF
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L95` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L61) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L95)

```diff
-         id: `clientGameHud-${mk}`,
+         id: `clientGameHud-${LF}`,
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L103` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L69) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L103)

```diff
-       return (0, Jk.i)(Xk(kk))
+       return (0, uF.e)(GF(FF))
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L114` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L80) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L114)

```diff
-     const pk = new Jk.e;
+     const QF = new uF.c;
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L117` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L83) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L117)

```diff
-       const kk = (0, Jk.i)(pk);
+       const FF = (0, uF.e)(QF);
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L121` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L87) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L121)

```diff
-           "--top-hud-floor": `${kk}px`
+           "--top-hud-floor": `${FF}px`
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L129` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L95) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L129)

```diff
-   7829: (kk, mk, Gk) => {
+   7802: (FF, LF, yF) => {
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L132` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L98) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L132)

```diff
-       h: () => gk
+       g: () => bF
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L134` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L100) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L134)

```diff
-     var Qk = Gk(1291),
+     var EF = yF(1302),
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L136-L142` → after: `L102-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L102-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L102-L108) · [Before (L136-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L136-L142)

```diff
-       ck = Gk(68),
-       xk = Gk(1424),
-       Hk = Gk(7834),
-       Jk = Gk(2548),
-       dk = Gk(4249),
-       Zk = Gk(7837),
-       jk = Gk(1322);
+       UF = yF(70),
+       ZF = yF(1469),
+       pF = yF(7808),
+       uF = yF(2597),
+       HF = yF(4224),
+       NF = yF(7816),
+       rF = yF(1343);
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L160` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L126) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L160)

```diff
-           "--word-delay": `${mk.delayMs}ms`
+           "--word-delay": `${LF.delayMs}ms`
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L163` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L129) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L163)

```diff
-           text: "icon" === mk.kind ? `[[${mk.icon}]]` : mk.text
+           text: "icon" === LF.kind ? `[[${LF.icon}]]` : LF.text
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L174` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L140) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L174)

```diff
-       } = (0, xk.F)(), Qk = (0, ck.useMemo)((() => (0, Zk.b)((0, Zk.c)(mk).plan.pieces)), [mk, Gk.code]);
+       } = (0, ZF.H)(), EF = (0, UF.useMemo)((() => (0, NF.e)((0, NF.f)(LF).plan.pieces)), [LF, yF.code]);
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L179` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L145) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L179)

```diff
-         children: [mk.speakerName && (0, jk.jsx)(Jk.d, {
+         children: [LF.speakerName && (0, rF.jsx)(uF.b, {
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L194` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L160) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L194)

```diff
-       const kk = (0, dk.n)("dialogue");
+       const FF = (0, HF.j)("dialogue");
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L207` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L173) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L207)

```diff
-   7834: (kk, mk, Gk) => {
+   7808: (FF, LF, yF) => {
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L211-L214` → after: `L177-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L177-L180) · [Before (L211-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L211-L214)

```diff
-     var Qk = Gk(68),
-       hk = Gk(439),
-       ck = Gk(2748),
-       xk = Gk(1322);
+     var EF = yF(70),
+       VF = yF(430),
+       UF = yF(2783),
+       ZF = yF(1343);
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L222-L223` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L188-L189) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L222-L223)

```diff
-       return (0, hk.zc)(mk).forEach(((kk, mk) => {
-         if ("string" === typeof kk || !(0, ck.d)(kk.icon)) return void(Hk += "string" === typeof kk ? kk : kk.icon);
+       return (0, VF.Bc)(LF).forEach(((FF, LF) => {
+         if ("string" === typeof FF || !(0, UF.g)(FF.icon)) return void(pF += "string" === typeof FF ? FF : FF.icon);
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L232` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L198) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L232)

```diff
-               children: (0, xk.jsx)(ck.b, {
+               children: (0, ZF.jsx)(UF.d, {
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L244` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L210) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L244)

```diff
-   39111: (kk, mk, Gk) => {
+   39270: (FF, LF, yF) => {
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L246` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L212) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L246)

```diff
-       d: () => ck
+       b: () => UF
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L248-L249` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L214-L215) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L248-L249)

```diff
-     var Qk = Gk(6957),
-       hk = Gk(6946);
+     var EF = yF(6991),
+       VF = yF(6981);
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L260` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L226) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L260)

```diff
-       return (0, hk.e)(!0, Gk, ck, Jk), (0, Qk.b)(Hk, Gk), Gk || xk ? mk : null
+       return (0, VF.c)(!0, yF, UF, uF), (0, EF.e)(pF, yF), yF || ZF ? LF : null
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L263` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L229) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L263)

```diff
-   13034: (kk, mk, Gk) => {
+   13025: (FF, LF, yF) => {
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L267-L268` → after: `L233-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L233-L234) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L267-L268)

```diff
-       E: () => Pk,
-       I: () => Lk,
+       G: () => RF,
+       J: () => qF,
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L270` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L236) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L270)

```diff
-       N: () => Uk,
+       L: () => eF,
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L273-L274` → after: `L239-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L239-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L239-L241) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L273-L274)

```diff
-       e: () => Rk,
-       f: () => Ck,
+       d: () => aF,
+       g: () => wF,
+       h: () => CF,
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L276` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L243) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L276)

```diff
-       l: () => pk,
+       k: () => MF,
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L279-L281` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L246-L247) · [Before (L279-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L279-L281)

```diff
-       t: () => Jk,
-       v: () => dk,
-       y: () => jk
+       u: () => HF,
+       w: () => rF
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L283-L287` → after: `L249-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L249-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L249-L253) · [Before (L283-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L283-L287)

```diff
-     var Qk = Gk(68),
-       hk = Gk(5009),
-       ck = Gk(4408),
-       xk = Gk(27),
-       Hk = Gk(6603);
+     var EF = yF(70),
+       VF = yF(4973),
+       UF = yF(4380),
+       ZF = yF(22),
+       pF = yF(6592);
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L291` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L257) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L291)

```diff
-       jk = `.${dk}, .${Zk}`,
+       rF = `.${HF}, .${NF}`,
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L297` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L263) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L297)

```diff
-         const Qk = `${kk.offsetHeight}px`;
+         const EF = `${FF.offsetHeight}px`;
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L307` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L273) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L307)

```diff
-       const [mk] = (0, hk.d)(), [Gk, ck] = (0, Qk.useState)(!1);
+       const [LF] = (0, VF.b)(), [yF, UF] = (0, EF.useState)(!1);
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L311` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L277) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L311)

```diff
-           Gk = document.querySelector(`.${Mk}`),
+           yF = document.querySelector(`.${AF}`),
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L327` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L293) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L327)

```diff
-     const gk = `.InGameUi .${dk}, .InGameUi .${Zk}`,
+     const bF = `.InGameUi .${HF}, .InGameUi .${NF}`,
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L329-L330` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L295-L296) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L329-L330)

```diff
-       pk = `.InGameUi .${Mk}`,
-       qk = `${pk} .${Hk.b}`,
+       QF = `.InGameUi .${AF}`,
+       MF = `${QF} .${pF.b}`,
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L347` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L313) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L347)

```diff
-         return kk.getBoundingClientRect().bottom > mk.top && 0 !== (null === (Gk = kk.closest(`.${Hk.i}-exit`)) || void 0 === Gk ? void 0 : Gk.getBoundingClientRect().height) && Tk(kk, mk)
+         return FF.getBoundingClientRect().bottom > LF.top && 0 !== (null === (yF = FF.closest(`.${pF.g}-exit`)) || void 0 === yF ? void 0 : yF.getBoundingClientRect().height) && tF(FF, LF)
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L352` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L318) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L352)

```diff
-       return Array.from(kk.querySelectorAll(`:scope > .${Hk.i} .NotificationToast`))
+       return Array.from(FF.querySelectorAll(`:scope > .${pF.g} .NotificationToast`))
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L381` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L347) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L381)

```diff
-           dk((Qk => Qk.top === kk && Qk.bottom === mk && Qk.belowToasts === Gk ? Qk : {
+           HF((EF => EF.top === FF && EF.bottom === LF && EF.belowToasts === yF ? EF : {
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L390` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L356) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L390)

```diff
-           const hk = null !== (Gk = null === mk || void 0 === mk || null === (Qk = mk.offsetParent) || void 0 === Qk ? void 0 : Qk.getBoundingClientRect().top) && void 0 !== Gk ? Gk : 0;
+           const VF = null !== (yF = null === LF || void 0 === LF || null === (EF = LF.offsetParent) || void 0 === EF ? void 0 : EF.getBoundingClientRect().top) && void 0 !== yF ? yF : 0;
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L403` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L369) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L403)

```diff
-                 xk = null === (mk = jk) || void 0 === mk ? void 0 : mk.closest(`.${Xk}`);
+                 ZF = null === (LF = rF) || void 0 === LF ? void 0 : LF.closest(`.${GF}`);
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L417` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L383) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L417)

```diff
-           Mk(nk(Math.max(null !== (mk = null === Uk || void 0 === Uk ? void 0 : Uk.getBoundingClientRect().bottom) && void 0 !== mk ? mk : 0, ...ek.map((kk => kk.getBoundingClientRect().bottom)))), xk, Zk)
+           AF(CF(Math.max(null !== (LF = null === eF || void 0 === eF ? void 0 : eF.getBoundingClientRect().bottom) && void 0 !== LF ? LF : 0, ...JF.map((FF => FF.getBoundingClientRect().bottom)))), ZF, NF)
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L422` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L388) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L422)

```diff
-         const Ck = (0, xk.n)(ck.d, ek);
+         const wF = (0, ZF.l)(UF.f, JF);
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L432` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L398) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L432)

```diff
-   12767: (kk, mk, Gk) => {
+   12743: (FF, LF, yF) => {
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L434-L435` → after: `L400-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L400-L401) · [Before (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L434-L435)

```diff
-       e: () => ck,
-       g: () => hk
+       d: () => UF,
+       e: () => VF
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L452` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L418) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L452)

```diff
-   65720: (kk, mk, Gk) => {
+   65654: (FF, LF, yF) => {
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L458-L459` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L424-L425) · [Before (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L458-L459)

```diff
-         this.Ij = kk, this.beforeOpen = mk, this.afterClose = Gk, this.open = !1, this.Xe = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
-           this.isEnabled() && !this.Xe && (this.open = !0, this.beforeOpen(this), this.emit())
+         this.Hr = FF, this.beforeOpen = LF, this.afterClose = yF, this.open = !1, this.yJ = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
+           this.isEnabled() && !this.yJ && (this.open = !0, this.beforeOpen(this), this.emit())
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L477` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L443) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L477)

```diff
-         this.open = !1, this.emit(), this.Xe = !0
+         this.open = !1, this.emit(), this.yJ = !0
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L483` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L449) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L483)

```diff
-         this.Xe || (this.snapshot = this.buildSnapshot(), this.Ij(this.snapshot))
+         this.yJ || (this.snapshot = this.buildSnapshot(), this.Hr(this.snapshot))
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L487` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L453) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L487)

```diff
-   65348: (kk, mk, Gk) => {
+   65310: (FF, LF, yF) => {
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L492-L494` → after: `L458-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L458-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L458-L460) · [Before (L492-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L492-L494)

```diff
-     var Qk = Gk(741),
-       hk = Gk(3922),
-       ck = Gk(54215);
+     var EF = yF(693),
+       VF = yF(3889),
+       UF = yF(54229);
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L503` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L469) · [Before (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L503)

```diff
-         const Qk = (0, hk.h)(kk);
+         const EF = (0, VF.e)(FF);
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L507` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L473) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L507)

```diff
-     }(0, ck.g)("skyblock", ((kk, mk) => {
+     }(0, UF.f)("skyblock", ((FF, LF) => {
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L533` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L499) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L533)

```diff
-   65995: (kk, mk, Gk) => {
+   65948: (FF, LF, yF) => {
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L537` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L503) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L537)

```diff
-     var Qk = Gk(45253);
+     var EF = yF(45394);
```

#### 65. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L539` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L505) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L539)

```diff
-     var ck = Gk(65982);
+     var UF = yF(65930);
```

#### 66. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L544` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L510) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L544)

```diff
-         Jk = mk => xk ? (0, ck.d)(mk[0] - kk.mapOrigin[0], mk[2] - kk.mapOrigin[2], xk.bounds) : [50, 50],
+         uF = LF => ZF ? (0, UF.e)(LF[0] - FF.mapOrigin[0], LF[2] - FF.mapOrigin[2], ZF.bounds) : [50, 50],
```

#### 67. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L549-L550` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L515-L516) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L549-L550)

```diff
-             name: Gk(kk.visited && kk.nameKey ? null !== (mk = kk.mapLabelKey) && void 0 !== mk ? mk : kk.nameKey : "skyblockGame:mapUnknown"),
-             icon: kk.visited && null !== (Qk = kk.icon) && void 0 !== Qk ? Qk : "unknown",
+             name: yF(FF.visited && FF.nameKey ? null !== (LF = FF.mapLabelKey) && void 0 !== LF ? LF : FF.nameKey : "skyblockGame:mapUnknown"),
+             icon: FF.visited && null !== (EF = FF.icon) && void 0 !== EF ? EF : "unknown",
```

#### 68. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L563` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L529) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L563)

```diff
-             icon: mk.visited && null !== (Qk = mk.icon) && void 0 !== Qk ? Qk : "unknown",
+             icon: LF.visited && null !== (EF = LF.icon) && void 0 !== EF ? EF : "unknown",
```

#### 69. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L576` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L542) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L576)

```diff
-             name: Gk(null !== (mk = kk.nameKey) && void 0 !== mk ? mk : "skyblockGame:mapUnknown"),
+             name: yF(null !== (LF = FF.nameKey) && void 0 !== LF ? LF : "skyblockGame:mapUnknown"),
```

#### 70. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L586` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L552) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L586)

```diff
-         Mk = Qk ? dk : Zk,
+         AF = EF ? HF : NF,
```

#### 71. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L593` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L559) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L593)

```diff
-         portals: Qk ? jk : [],
+         portals: EF ? rF : [],
```

#### 72. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L599` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L565) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L599)

```diff
-         canTravel: [...Mk, ...Qk ? jk : []].some((kk => kk.visited && !kk.current)),
+         canTravel: [...AF, ...EF ? rF : []].some((FF => FF.visited && !FF.current)),
```

#### 73. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L630` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L596) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L630)

```diff
-           id: `${Gk.id}-${Qk}`,
+           id: `${yF.id}-${EF}`,
```

#### 74. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L637` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L603) · [Before (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L637)

```diff
-     var Jk = Gk(65720);
+     var uF = yF(65654);
```

#### 75. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L658` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L624) · [Before (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L658)

```diff
-           if (!this.map || this.pending || this.Xe) return;
+           if (!this.map || this.pending || this.yJ) return;
```

#### 76. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L689` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L655) · [Before (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L689)

```diff
-         if (!this.Xe)
+         if (!this.yJ)
```

#### 77. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L699` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L665) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L699)

```diff
-                 this.pending = null, this.feedbackKey = null !== (ck = kk.errorKey) && void 0 !== ck ? ck : "", null === kk.errorKey && this.close()
+                 this.pending = null, this.feedbackKey = null !== (UF = FF.errorKey) && void 0 !== UF ? UF : "", null === FF.errorKey && this.close()
```

#### 78. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L726` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L692) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L726)

```diff
-     var Mk = Gk(450);
+     var AF = yF(439);
```

#### 79. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L755` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L721) · [Before (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L755)

```diff
-             id: `landmark:${kk.id}`,
+             id: `landmark:${FF.id}`,
```

#### 80. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L757-L758` → after: `L723-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L723-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L723-L724) · [Before (L757-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L757-L758)

```diff
-             icon: null !== (mk = kk.icon) && void 0 !== mk ? mk : "unknown",
-             nameKey: null !== (Gk = kk.nameKey) && void 0 !== Gk ? Gk : "skyblockGame:compassUnknown",
+             icon: null !== (LF = FF.icon) && void 0 !== LF ? LF : "unknown",
+             nameKey: null !== (yF = FF.nameKey) && void 0 !== yF ? yF : "skyblockGame:compassUnknown",
```

#### 81. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L769` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L735) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L769)

```diff
-         if ("enemy" !== this.kind || this.alive(kk.vc)) return this.position(kk.vc)
+         if ("enemy" !== this.kind || this.alive(FF.wU)) return this.position(FF.wU)
```

#### 82. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L778-L779` → after: `L744-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L744-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L744-L745) · [Before (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L778-L779)

```diff
-             id: `${this.kind}:${Qk.compassEntityId}`,
-             vc: Qk.compassEntityId,
+             id: `${this.kind}:${EF.compassEntityId}`,
+             wU: EF.compassEntityId,
```

#### 83. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L781` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L747) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L781)

```diff
-             icon: null !== (mk = Qk.icon) && void 0 !== mk ? mk : Qk.npcSkin ? `npc_${Qk.npcSkin}` : this.kind,
+             icon: null !== (LF = EF.icon) && void 0 !== LF ? LF : EF.npcSkin ? `npc_${EF.npcSkin}` : this.kind,
```

#### 84. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L784` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L750) · [Before (L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L784)

```diff
-             nameKey: null !== (Gk = Qk.nameKey) && void 0 !== Gk ? Gk : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
+             nameKey: null !== (yF = EF.nameKey) && void 0 !== yF ? yF : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
```

#### 85. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L802` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L768) · [Before (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L802)

```diff
-             nameKey: null !== (mk = kk.nameKey) && void 0 !== mk ? mk : "skyblockGame:compassUnvisitedZone",
+             nameKey: null !== (LF = FF.nameKey) && void 0 !== LF ? LF : "skyblockGame:compassUnvisitedZone",
```

#### 86. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L832` → after: `L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L798) · [Before (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L832)

```diff
-         offset: Mk.d.computeShortestRotation(Gk, (0, Mk.pb)([hk, 0, ck])),
+         offset: AF.b.computeShortestRotation(yF, (0, AF.sb)([VF, 0, UF])),
```

#### 87. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L889` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L855) · [Before (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L889)

```diff
-           const Gk = ck.zC ? ck.zC(hk) : hk.position;
+           const yF = UF.YM ? UF.YM(VF) : VF.position;
```
