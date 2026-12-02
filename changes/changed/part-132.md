# Changed — Bundle Modifications Report (Part 132 / 134)

- **Updated at**: `2026-12-02T20:23 JST`
- **Part**: `132 / 134` (**422** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 131](part-131.md) · [Part 133 →](part-133.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (2035 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 1163. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21173-L21179` → after: `L21524-L21539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21524-L21539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21524-L21539) · [Before (L21173-L21179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21173-L21179)

```diff
-           const zF = "undefined" !== typeof window && function() {
-             const FF = WF.j.getItem(KF);
-             if ("in" === FF || "out" === FF) return !1;
-             const jF = tF.i && oF.featureFlags.tellsNewPlayers && vF.i && !(0, HF.h)();
-             return WF.j.setItem(KF, jF ? "in" : "out"), jF
-           }()
-         }, , , (FF, jF, pF) => {
+ 
+           function ZV() {
+             return fV.featureFlags.tellsNewPlayers && IV.l && !(0, pV.h)() && !tV.b
+           }
+ 
+           function cV() {
+             const VV = SV.l.getItem(jV);
+             return "in" === VV || "out" === VV
+           }
+           const bV = "undefined" !== typeof window && gV.y && ZV() && !cV(),
+             kV = "undefined" !== typeof window ? async function() {
+               if (cV()) return !1;
+               const VV = ZV() && await gV.m;
+               return SV.l.setItem(jV, VV ? "in" : "out"), VV
+             }(): Promise.resolve(!1)
+         }, , , , , , , (VV, XV, PV) => {
```

#### 1164. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21181` → after: `L21541-L21553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21541-L21553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21541-L21553) · [Before (L21181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21181)

```diff
-             c: () => Hj,
+             b: () => tV,
+             e: () => pV
+           });
+           const tV = "undefined" !== typeof window && void 0 !== window.bloxdRecoveryLink;
+ 
+           function pV() {
+             var VV;
+             const XV = null !== (VV = window.bloxdRecoveryLink) && void 0 !== VV ? VV : null;
+             return delete window.bloxdRecoveryLink, XV
+           }
+         }, , , , , , (VV, XV, PV) => {
+           PV.d(XV, {
+             d: () => tX,
```

#### 1165. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21186-L21193` → after: `L21558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21558) · [Before (L21186-L21193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21186-L21193)

```diff
-           var HF = pF(192),
-             oF = pF(939),
-             vF = pF(941);
-           var WF = pF(943),
-             tF = pF(948),
-             KF = pF(952),
-             zF = pF(958),
-             CF = pF(964),
+           var tV = PV(230),
```

#### 1166. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21195` → after: `L21560-L21567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21560-L21567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21560-L21567) · [Before (L21195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21195)

```diff
-             gF = pF(974);
+             fV = PV(970);
+           var IV = PV(974),
+             SV = PV(983),
+             gV = PV(988),
+             jV = PV(997),
+             ZV = PV(1e3),
+             cV = PV(1007),
+             bV = PV(1009);
```

#### 1167. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21211-L21216` → after: `L21583-L21588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21583-L21588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21583-L21588) · [Before (L21211-L21216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21211-L21216)

```diff
-           var lF = pF(979),
-             sF = pF(983),
-             ZF = pF(987),
-             yF = pF(992),
-             JF = pF(994),
-             RF = pF(1002);
+           var LV = PV(1018),
+             TV = PV(1024),
+             wV = PV(1027),
+             nV = PV(1035),
+             eV = PV(1038),
+             sV = PV(1047);
```

#### 1168. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21232-L21238` → after: `L21604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21604) · [Before (L21232-L21238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21232-L21238)

```diff
-           var hF = pF(1007),
-             bF = pF(1014),
-             OF = pF(1019),
-             YF = pF(1027),
-             XF = pF(1036),
-             QF = pF(1043),
-             mF = pF(1046),
+           var UV = PV(1050),
```

#### 1169. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21242-L21252` → after: `L21609-L21618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21609-L21618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21609-L21618) · [Before (L21242-L21252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21242-L21252)

```diff
-             LF = pF(1065),
-             xF = pF(1071),
-             fF = pF(1076),
-             aF = pF(1082),
-             VF = pF(1085),
-             EF = pF(1093),
-             dF = pF(1101),
-             nF = pF(1103),
-             BF = pF(1106),
-             AF = pF(1114),
-             UF = pF(1121),
+             FV = PV(1069),
+             KV = PV(1073),
+             rV = PV(1075),
+             WV = PV(1083),
+             dV = PV(1087),
+             aV = PV(1094),
+             iV = PV(1098),
+             zV = PV(1105),
+             uV = PV(1111),
+             vV = PV(1118),
```

#### 1170. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21258` → after: `L21622-L21630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21622-L21630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21622-L21630) · [Before (L21258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21258)

```diff
-             uF = pF(1144);
+             oV = PV(1143),
+             hV = PV(1148),
+             qV = PV(1151),
+             GV = PV(1156),
+             JV = PV(1159),
+             NV = PV(1161),
+             RV = PV(1163),
+             MV = PV(1172),
+             AV = PV(1176);
```

#### 1171. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21273-L21276` → after: `L21645-L21648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21645-L21648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21645-L21648) · [Before (L21273-L21276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21273-L21276)

```diff
-           var kF = pF(1150),
-             PF = pF(1152),
-             NF = pF(1161);
-           var Fj = pF(185);
+           var xV = PV(1181),
+             HV = PV(1186),
+             mV = PV(1190);
+           var VX = PV(227);
```

#### 1172. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21280` → after: `L21652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21652) · [Before (L21280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21280)

```diff
-               parkour: oF.b,
+               parkour: pV.d,
```

#### 1173. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21309-L21310` → after: `L21681-L21682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21681-L21682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21681-L21682) · [Before (L21309-L21310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21309-L21310)

```diff
-               testGym: KF.b,
-               dressUp: eF.c,
+               testGym: gV.e,
+               dressUp: GV.e,
```

#### 1174. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21312-L21314` → after: `L21684-L21686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21684-L21686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21684-L21686) · [Before (L21312-L21314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21312-L21314)

```diff
-               backrooms: NF.c,
-               heroesvbrainrots: wF.d,
-               coreDefenders: cF.c,
+               backrooms: mV.e,
+               heroesvbrainrots: RV.e,
+               coreDefenders: MV.d,
```

#### 1175. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21371-L21373` → after: `L21743-L21745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21743-L21745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21743-L21745) · [Before (L21371-L21373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21371-L21373)

```diff
-               eviltower: CF.b,
-               oneBlock: qF.e,
-               skyblock: gF.e,
+               eviltower: ZV.d,
+               oneBlock: cV.c,
+               skyblock: bV.c,
```

#### 1176. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21376` → after: `L21748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21748) · [Before (L21376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21376)

```diff
-                 ...gF.e,
+                 ...bV.c,
```

#### 1177. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21384` → after: `L21756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21756) · [Before (L21384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21384)

```diff
-                 ...gF.e,
+                 ...bV.c,
```

#### 1178. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21389` → after: `L21761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21761) · [Before (L21389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21389)

```diff
-                 ...gF.e,
+                 ...bV.c,
```

#### 1179. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21394` → after: `L21766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21766) · [Before (L21394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21394)

```diff
-                 ...gF.e,
+                 ...bV.c,
```

#### 1180. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21399` → after: `L21771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21771) · [Before (L21399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21399)

```diff
-                 ...gF.e,
+                 ...bV.c,
```

#### 1181. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21404` → after: `L21776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21776) · [Before (L21404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21404)

```diff
-                 ...gF.e,
+                 ...bV.c,
```

#### 1182. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21409` → after: `L21781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21781) · [Before (L21409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21409)

```diff
-                 ...gF.e,
+                 ...bV.c,
```

#### 1183. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21413-L21414` → after: `L21785-L21786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21785-L21786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21785-L21786) · [Before (L21413-L21414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21413-L21414)

```diff
-               skywars: lF.c,
-               plots: sF.d,
+               skywars: LV.b,
+               plots: TV.c,
```

#### 1184. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21418` → after: `L21790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21790) · [Before (L21418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21418)

```diff
-               luckyBattlegrounds: RF.c,
+               luckyBattlegrounds: sV.b,
```

#### 1185. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21435-L21436` → after: `L21807-L21808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21807-L21808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21807-L21808) · [Before (L21435-L21436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21435-L21436)

```diff
-               simonSays: BF.d,
-               snowballForts: nF.c,
+               simonSays: oV.b,
+               snowballForts: QV.e,
```

#### 1186. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21438` → after: `L21810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21810) · [Before (L21438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21438)

```diff
-               doodle: hF.e,
+               doodle: UV.c,
```

#### 1187. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21440` → after: `L21812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21812) · [Before (L21440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21440)

```diff
-                 ...hF.e,
+                 ...UV.c,
```

#### 1188. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21444` → after: `L21816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21816) · [Before (L21444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21444)

```diff
-                 ...hF.e,
+                 ...UV.c,
```

#### 1189. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21447` → after: `L21819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21819) · [Before (L21447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21447)

```diff
-               greenville: bF.c,
+               greenville: CV.e,
```

#### 1190. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21449` → after: `L21821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21821) · [Before (L21449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21449)

```diff
-                 ...bF.c,
+                 ...CV.e,
```

#### 1191. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21453` → after: `L21825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21825) · [Before (L21453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21453)

```diff
-                 ...bF.c,
+                 ...CV.e,
```

#### 1192. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21537` → after: `L21909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21909) · [Before (L21537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21537)

```diff
-               ranked: aF.b,
+               ranked: uV.c,
```

#### 1193. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21539` → after: `L21911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21911) · [Before (L21539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21539)

```diff
-                 ...aF.b,
+                 ...uV.c,
```

#### 1194. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21547` → after: `L21919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21919) · [Before (L21547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21547)

```diff
-                 ...aF.b,
+                 ...uV.c,
```

#### 1195. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21555` → after: `L21927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21927) · [Before (L21555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21555)

```diff
-                 ...aF.b,
+                 ...uV.c,
```

#### 1196. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21563` → after: `L21935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21935) · [Before (L21563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21563)

```diff
-                 ...aF.b,
+                 ...uV.c,
```

#### 1197. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21571` → after: `L21943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21943) · [Before (L21571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21571)

```diff
-               hideseek: XF.c,
+               hideseek: OV.d,
```

#### 1198. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21585` → after: `L21957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21957) · [Before (L21585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21585)

```diff
-                 ...QF.e,
+                 ...FV.d,
```

#### 1199. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21601` → after: `L21973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21973) · [Before (L21601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21601)

```diff
-                 ...QF.e,
+                 ...FV.d,
```

#### 1200. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21621` → after: `L21993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L21993) · [Before (L21621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21621)

```diff
-                 ...QF.e,
+                 ...FV.d,
```

#### 1201. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21639` → after: `L22011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22011) · [Before (L21639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21639)

```diff
-                 ...QF.e,
+                 ...FV.d,
```

#### 1202. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21656` → after: `L22028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22028) · [Before (L21656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21656)

```diff
-                 ...QF.e,
+                 ...FV.d,
```

#### 1203. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21664` → after: `L22036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22036) · [Before (L21664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21664)

```diff
-                 ...QF.e,
+                 ...FV.d,
```

#### 1204. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21673` → after: `L22045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22045) · [Before (L21673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21673)

```diff
-                 ...QF.e,
+                 ...FV.d,
```

#### 1205. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21683` → after: `L22055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22055) · [Before (L21683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21683)

```diff
-                 ...QF.e,
+                 ...FV.d,
```

#### 1206. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21689` → after: `L22061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22061) · [Before (L21689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21689)

```diff
-                 ...QF.e,
+                 ...FV.d,
```

#### 1207. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21706` → after: `L22078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22078) · [Before (L21706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21706)

```diff
-                 ...QF.e,
+                 ...FV.d,
```

#### 1208. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21718` → after: `L22090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22090) · [Before (L21718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21718)

```diff
-                 ...QF.e,
+                 ...FV.d,
```

#### 1209. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21734` → after: `L22106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22106) · [Before (L21734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21734)

```diff
-                 ...QF.e,
+                 ...FV.d,
```

#### 1210. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21749` → after: `L22121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22121) · [Before (L21749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21749)

```diff
-                 ...QF.e,
+                 ...FV.d,
```

#### 1211. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21765` → after: `L22137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22137) · [Before (L21765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21765)

```diff
-                 ...QF.e,
+                 ...FV.d,
```

#### 1212. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21777` → after: `L22149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22149) · [Before (L21777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21777)

```diff
-                 ...KF.b,
+                 ...gV.e,
```

#### 1213. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21781` → after: `L22153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22153) · [Before (L21781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21781)

```diff
-                 ...KF.b,
+                 ...gV.e,
```

#### 1214. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21785` → after: `L22157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22157) · [Before (L21785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21785)

```diff
-                 ...KF.b,
+                 ...gV.e,
```

#### 1215. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21789` → after: `L22161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22161) · [Before (L21789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21789)

```diff
-                 ...KF.b,
+                 ...gV.e,
```

#### 1216. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21793` → after: `L22165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22165) · [Before (L21793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21793)

```diff
-                 ...KF.b,
+                 ...gV.e,
```

#### 1217. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21797` → after: `L22169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22169) · [Before (L21797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21797)

```diff
-                 ...KF.b,
+                 ...gV.e,
```

#### 1218. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21801` → after: `L22173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22173) · [Before (L21801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21801)

```diff
-                 ...KF.b,
+                 ...gV.e,
```

#### 1219. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21805` → after: `L22177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22177) · [Before (L21805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21805)

```diff
-                 ...KF.b,
+                 ...gV.e,
```

#### 1220. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21809` → after: `L22181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22181) · [Before (L21809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21809)

```diff
-                 ...KF.b,
+                 ...gV.e,
```

#### 1221. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21813` → after: `L22185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22185) · [Before (L21813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21813)

```diff
-                 ...KF.b,
+                 ...gV.e,
```

#### 1222. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21817` → after: `L22189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22189) · [Before (L21817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21817)

```diff
-                 ...KF.b,
+                 ...gV.e,
```

#### 1223. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21821` → after: `L22193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22193) · [Before (L21821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21821)

```diff
-                 ...KF.b,
+                 ...gV.e,
```

#### 1224. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21825` → after: `L22197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22197) · [Before (L21825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21825)

```diff
-                 ...KF.b,
+                 ...gV.e,
```

#### 1225. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21829` → after: `L22201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22201) · [Before (L21829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21829)

```diff
-                 ...KF.b,
+                 ...gV.e,
```

#### 1226. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21833` → after: `L22205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22205) · [Before (L21833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21833)

```diff
-                 ...KF.b,
+                 ...gV.e,
```

#### 1227. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21836` → after: `L22208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22208) · [Before (L21836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21836)

```diff
-               infection: mF.c,
+               infection: KV.b,
```

#### 1228. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21848-L21851` → after: `L22220-L22223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22220-L22223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22220-L22223) · [Before (L21848-L21851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21848-L21851)

```diff
-               paintball: IF.d,
-               naturalDisaster: MF.d,
-               ninetyNineNights: TF.d,
-               lastStand: LF.e,
+               paintball: rV.b,
+               naturalDisaster: WV.b,
+               ninetyNineNights: dV.e,
+               lastStand: aV.b,
```

#### 1229. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21853` → after: `L22225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22225) · [Before (L21853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21853)

```diff
-                 ...xF.e,
+                 ...iV.d,
```

#### 1230. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21860` → after: `L22232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22232) · [Before (L21860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21860)

```diff
-                 ...xF.e,
+                 ...iV.d,
```

#### 1231. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21866` → after: `L22238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22238) · [Before (L21866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21866)

```diff
-                 ...xF.e,
+                 ...iV.d,
```

#### 1232. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21871` → after: `L22243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22243) · [Before (L21871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21871)

```diff
-               arcadeMode: WF.c,
+               arcadeMode: IV.d,
```

#### 1233. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21875` → after: `L22247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22247) · [Before (L21875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21875)

```diff
-               knockout: AF.d,
+               knockout: hV.b,
```

#### 1234. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21908` → after: `L22280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22280) · [Before (L21908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21908)

```diff
-               clutch: UF.d,
+               clutch: qV.e,
```

#### 1235. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21910` → after: `L22282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22282) · [Before (L21910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21910)

```diff
-                 ...UF.d,
+                 ...qV.e,
```

#### 1236. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21914` → after: `L22286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22286) · [Before (L21914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21914)

```diff
-                 ...UF.d,
+                 ...qV.e,
```

#### 1237. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21918` → after: `L22290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22290) · [Before (L21918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21918)

```diff
-                 ...UF.d,
+                 ...qV.e,
```

#### 1238. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21963-L21965` → after: `L22335-L22337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22335-L22337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22335-L22337) · [Before (L21963-L21965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21963-L21965)

```diff
-           Fj.d.localGameName && void 0 === Hj[Fj.d.localGameName] && (Hj[Fj.d.localGameName] = {
-             ...tF.b,
-             title: Fj.d.localGameName
+           VX.b.localGameName && void 0 === tX[VX.b.localGameName] && (tX[VX.b.localGameName] = {
+             ...SV.d,
+             title: VX.b.localGameName
```

#### 1239. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21992` → after: `L22364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22364) · [Before (L21992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21992)

```diff
-             return null !== (jF = (0, HF.b)(Hj, FF)) && void 0 !== jF ? jF : null
+             return null !== (XV = (0, tV.b)(tX, VV)) && void 0 !== XV ? XV : null
```

#### 1240. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21997` → after: `L22369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22369) · [Before (L21997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21997)

```diff
-             return null !== (jF = null === (pF = vj(FF)) || void 0 === pF ? void 0 : pF.shaderPackPolicy) && void 0 !== jF ? jF : "strict"
+             return null !== (XV = null === (PV = fX(VV)) || void 0 === PV ? void 0 : PV.shaderPackPolicy) && void 0 !== XV ? XV : "strict"
```

#### 1241. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21999` → after: `L22371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22371) · [Before (L21999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L21999)

```diff
-         }, , , , , , , , , (FF, jF, pF) => {
+         }, , , , , , , (VV, XV, PV) => {
```

#### 1242. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22001` → after: `L22373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22373) · [Before (L22001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22001)

```diff
-             b: () => HF
+             d: () => tV
```

#### 1243. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22041` → after: `L22413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22413) · [Before (L22041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22041)

```diff
-         }, , (FF, jF, pF) => {
+         }, , , , (VV, XV, PV) => {
```

#### 1244. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22043` → after: `L22415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22415) · [Before (L22043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22043)

```diff
-             c: () => HF
+             d: () => tV
```

#### 1245. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22060` → after: `L22432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22432) · [Before (L22060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22060)

```diff
-         }, , , , , (FF, jF, pF) => {
+         }, , , , , , , , , (VV, XV, PV) => {
```

#### 1246. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22062` → after: `L22434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22434) · [Before (L22062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22062)

```diff
-             b: () => HF
+             d: () => tV
```

#### 1247. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22084` → after: `L22456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22456) · [Before (L22084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22084)

```diff
-         }, , , , (FF, jF, pF) => {
+         }, , , , , (VV, XV, PV) => {
```

#### 1248. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22086` → after: `L22458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22458) · [Before (L22086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22086)

```diff
-             b: () => HF
+             e: () => tV
```

#### 1249. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22110` → after: `L22482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22482) · [Before (L22110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22110)

```diff
-         }, , , , , , (FF, jF, pF) => {
+         }, , , , , , , , , (VV, XV, PV) => {
```

#### 1250. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22140` → after: `L22512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22512) · [Before (L22140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22140)

```diff
-         }, , , , , , (FF, jF, pF) => {
+         }, , , (VV, XV, PV) => {
```

#### 1251. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22142` → after: `L22514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22514) · [Before (L22142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22142)

```diff
-             b: () => HF
+             d: () => tV
```

#### 1252. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22164` → after: `L22536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22536) · [Before (L22164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22164)

```diff
-         }, , , , (FF, jF, pF) => {
+         }, , , , , , , (VV, XV, PV) => {
```

#### 1253. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22166` → after: `L22538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22538) · [Before (L22166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22166)

```diff
-             e: () => HF
+             c: () => tV
```

#### 1254. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22192` → after: `L22564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22564) · [Before (L22192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22192)

```diff
-         }, , , , , , (FF, jF, pF) => {
+         }, , (VV, XV, PV) => {
```

#### 1255. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22194` → after: `L22566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22566) · [Before (L22194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22194)

```diff
-             e: () => HF
+             c: () => tV
```

#### 1256. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22207` → after: `L22579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22579) · [Before (L22207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22207)

```diff
-               dateAdded: pF(976).d
+               dateAdded: PV(1012).d
```

#### 1257. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22211` → after: `L22583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22583) · [Before (L22211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22211)

```diff
-         }, , (FF, jF, pF) => {
+         }, , , (VV, XV, PV) => {
```

#### 1258. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22219` → after: `L22591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22591) · [Before (L22219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22219)

```diff
-         }, , , (FF, jF, pF) => {
+         }, , , , , , (VV, XV, PV) => {
```

#### 1259. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22221` → after: `L22593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22593) · [Before (L22221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22221)

```diff
-             c: () => HF
+             b: () => tV
```

#### 1260. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22251` → after: `L22623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22623) · [Before (L22251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22251)

```diff
-         }, , , , (FF, jF, pF) => {
+         }, , , , , , (VV, XV, PV) => {
```

#### 1261. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22253` → after: `L22625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22625) · [Before (L22253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22253)

```diff
-             d: () => HF
+             c: () => tV
```

#### 1262. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22268` → after: `L22640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22640) · [Before (L22268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22268)

```diff
-         }, , , , (FF, jF, pF) => {
+         }, , , (VV, XV, PV) => {
```

#### 1263. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22287` → after: `L22659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22659) · [Before (L22287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22287)

```diff
-         }, , , , , (FF, jF, pF) => {
+         }, , , , , , , , (VV, XV, PV) => {
```

#### 1264. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22312` → after: `L22684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22684) · [Before (L22312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22312)

```diff
-         }, , (FF, jF, pF) => {
+         }, , , (VV, XV, PV) => {
```

#### 1265. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22329` → after: `L22701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22701) · [Before (L22329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22329)

```diff
-         }, , , , , , , , (FF, jF, pF) => {
+         }, , , , , , , , , (VV, XV, PV) => {
```

#### 1266. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22331` → after: `L22703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22703) · [Before (L22331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22331)

```diff
-             c: () => HF
+             b: () => tV
```

#### 1267. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22347` → after: `L22719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22719) · [Before (L22347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22347)

```diff
-         }, , , , , (FF, jF, pF) => {
+         }, , , (VV, XV, PV) => {
```

#### 1268. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22349` → after: `L22721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22721) · [Before (L22349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22349)

```diff
-             e: () => HF
+             c: () => tV
```

#### 1269. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22375` → after: `L22747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22747) · [Before (L22375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22375)

```diff
-         }, , , , , , , (FF, jF, pF) => {
+         }, , , (VV, XV, PV) => {
```

#### 1270. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22377` → after: `L22749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22749) · [Before (L22377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22377)

```diff
-             c: () => HF
+             e: () => tV
```

#### 1271. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22402` → after: `L22774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22774) · [Before (L22402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22402)

```diff
-         }, , , , , (FF, jF, pF) => {
+         }, , , (VV, XV, PV) => {
```

#### 1272. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22429` → after: `L22801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22801) · [Before (L22429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22429)

```diff
-         }, , , , , , , , (FF, jF, pF) => {
+         }, , , (VV, XV, PV) => {
```

#### 1273. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22452` → after: `L22824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22824) · [Before (L22452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22452)

```diff
-         }, , , , , , , , , (FF, jF, pF) => {
+         }, , (VV, XV, PV) => {
```

#### 1274. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22454` → after: `L22826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22826) · [Before (L22454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22454)

```diff
-             c: () => HF
+             d: () => tV
```

#### 1275. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22468` → after: `L22840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22840) · [Before (L22468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22468)

```diff
-         }, , , , , , , (FF, jF, pF) => {
+         }, , , , , , , , (VV, XV, PV) => {
```

#### 1276. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22470` → after: `L22842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22842) · [Before (L22470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22470)

```diff
-             e: () => HF
+             d: () => tV
```

#### 1277. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22492` → after: `L22864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22864) · [Before (L22492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22492)

```diff
-         }, , , (FF, jF, pF) => {
+         }, , , , (VV, XV, PV) => {
```

#### 1278. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22494` → after: `L22866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22866) · [Before (L22494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22494)

```diff
-             c: () => HF
+             b: () => tV
```

#### 1279. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22509` → after: `L22881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22881) · [Before (L22509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22509)

```diff
-         }, , , , , , , (FF, jF, pF) => {
+         }, , (VV, XV, PV) => {
```

#### 1280. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22511` → after: `L22883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22883) · [Before (L22511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22511)

```diff
-             d: () => HF
+             b: () => tV
```

#### 1281. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22525` → after: `L22897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22897) · [Before (L22525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22525)

```diff
-         }, , , , , , (FF, jF, pF) => {
+         }, , , , , , , , (VV, XV, PV) => {
```

#### 1282. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22527` → after: `L22899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22899) · [Before (L22527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22527)

```diff
-             d: () => HF
+             b: () => tV
```

#### 1283. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22553` → after: `L22925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22925) · [Before (L22553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22553)

```diff
-         }, , (FF, jF, pF) => {
+         }, , , , (VV, XV, PV) => {
```

#### 1284. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22555` → after: `L22927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22927) · [Before (L22555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22555)

```diff
-             d: () => HF
+             e: () => tV
```

#### 1285. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22571` → after: `L22943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22943) · [Before (L22571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22571)

```diff
-         }, , , , (FF, jF, pF) => {
+         }, , , , , , , (VV, XV, PV) => {
```

#### 1286. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22573` → after: `L22945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22945) · [Before (L22573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22573)

```diff
-             e: () => HF
+             b: () => tV
```

#### 1287. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22590` → after: `L22962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22962) · [Before (L22590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22590)

```diff
-         }, , , , , , (FF, jF, pF) => {
+         }, , , , (VV, XV, PV) => {
```

#### 1288. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22592` → after: `L22964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22964) · [Before (L22592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22592)

```diff
-             e: () => HF
+             d: () => tV
```

#### 1289. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22610` → after: `L22982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L22982) · [Before (L22610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22610)

```diff
-         }, , , , , (FF, jF, pF) => {
+         }, , , , , , , (VV, XV, PV) => {
```

#### 1290. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22630` → after: `L23002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23002) · [Before (L22630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22630)

```diff
-             b: () => HF
+             c: () => tV
```

#### 1291. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22650` → after: `L23022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23022) · [Before (L22650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22650)

```diff
-         }, , , (FF, jF, pF) => {
+         }, , , , , , , (VV, XV, PV) => {
```

#### 1292. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22669` → after: `L23041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23041) · [Before (L22669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22669)

```diff
-         }, , , , , , , , (FF, jF, pF) => {
+         }, , , , , , (VV, XV, PV) => {
```

#### 1293. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22685` → after: `L23057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23057) · [Before (L22685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22685)

```diff
-         }, , , , , , , , (FF, jF, pF) => {
+         }, , , , , , , (VV, XV, PV) => {
```

#### 1294. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22705` → after: `L23077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23077) · [Before (L22705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22705)

```diff
-         }, , (FF, jF, pF) => {
+         }, , , , , , , , , (VV, XV, PV) => {
```

#### 1295. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22707` → after: `L23079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23079) · [Before (L22707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22707)

```diff
-             c: () => HF
+             e: () => tV
```

#### 1296. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22728` → after: `L23100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23100) · [Before (L22728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22728)

```diff
-             d: () => HF
+             b: () => tV
```

#### 1297. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22741` → after: `L23113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23113) · [Before (L22741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22741)

```diff
-         }, , , , , , , , (FF, jF, pF) => {
+         }, , , , , (VV, XV, PV) => {
```

#### 1298. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22743` → after: `L23115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23115) · [Before (L22743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22743)

```diff
-             d: () => HF
+             b: () => tV
```

#### 1299. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22757` → after: `L23129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23129) · [Before (L22757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22757)

```diff
-         }, , , , , , , (FF, jF, pF) => {
+         }, , , (VV, XV, PV) => {
```

#### 1300. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22759` → after: `L23131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23131) · [Before (L22759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22759)

```diff
-             d: () => HF
+             e: () => tV
```

#### 1301. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22779` → after: `L23151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23151) · [Before (L22779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22779)

```diff
-         }, , , (FF, jF, pF) => {
+         }, , , , , (VV, XV, PV) => {
```

#### 1302. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22781` → after: `L23153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23153) · [Before (L22781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22781)

```diff
-             c: () => HF
+             e: () => tV
```

#### 1303. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22795` → after: `L23167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23167) · [Before (L22795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22795)

```diff
-         }, , (FF, jF, pF) => {
+         }, , , (VV, XV, PV) => {
```

#### 1304. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22815` → after: `L23187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23187) · [Before (L22815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22815)

```diff
-         }, , , , , (FF, jF, pF) => {
+         }, , (VV, XV, PV) => {
```

#### 1305. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22833` → after: `L23205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23205) · [Before (L22833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22833)

```diff
-         }, , , , (FF, jF, pF) => {
+         }, , (VV, XV, PV) => {
```

#### 1306. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22835` → after: `L23207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23207) · [Before (L22835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22835)

```diff
-             d: () => HF
+             e: () => tV
```

#### 1307. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22849` → after: `L23221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23221) · [Before (L22849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22849)

```diff
-         }, , , , , (FF, jF, pF) => {
+         }, , , , , , , , , (VV, XV, PV) => {
```

#### 1308. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22851` → after: `L23223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23223) · [Before (L22851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22851)

```diff
-             c: () => HF
+             d: () => tV
```

#### 1309. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22885` → after: `L23257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23257) · [Before (L22885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22885)

```diff
-         }, , , , , , (FF, jF, pF) => {
+         }, , , , , (VV, XV, PV) => {
```

#### 1310. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22902` → after: `L23274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23274) · [Before (L22902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22902)

```diff
-         }, , (FF, jF, pF) => {
+         }, , , , , (VV, XV, PV) => {
```

#### 1311. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22917` → after: `L23289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23289) · [Before (L22917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22917)

```diff
-         }, , , , , , , , , (FF, jF, pF) => {
+         }, , , , (VV, XV, PV) => {
```

#### 1312. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22919` → after: `L23291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23291) · [Before (L22919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22919)

```diff
-             c: () => HF
+             e: () => tV
```

#### 1313. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22933` → after: `L23305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23305) · [Before (L22933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22933)

```diff
-         }, , , , , , , , (FF, jF, pF) => {
+         }, , , , (VV, XV, PV) => {
```

#### 1314. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22935` → after: `L23307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23307) · [Before (L22935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22935)

```diff
-             c: () => HF
+             b: () => tV
```

#### 1315. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22954` → after: `L23326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23326) · [Before (L22954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22954)

```diff
-         }, , (FF, jF, pF) => {
+         }, , , , , (VV, XV, PV) => {
```

#### 1316. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22956` → after: `L23328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23328) · [Before (L22956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22956)

```diff
-             d: () => HF
+             e: () => tV
```

#### 1317. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22987` → after: `L23359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23359) · [Before (L22987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22987)

```diff
-         }, , , , , , , (FF, jF, pF) => {
+         }, , , , (VV, XV, PV) => {
```

#### 1318. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22989` → after: `L23361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23361) · [Before (L22989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L22989)

```diff
-             e: () => oF
+             b: () => pV
```

#### 1319. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23003` → after: `L23375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23375) · [Before (L23003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23003)

```diff
-         }, , , , (FF, jF, pF) => {
+         }, , , , , , , , (VV, XV, PV) => {
```

#### 1320. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23005` → after: `L23377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23377) · [Before (L23005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23005)

```diff
-             d: () => HF
+             b: () => tV
```

#### 1321. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23021` → after: `L23393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23393) · [Before (L23021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23021)

```diff
-         }, , , , (FF, jF, pF) => {
+         }, , , , , , , (VV, XV, PV) => {
```

#### 1322. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23023` → after: `L23395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23395) · [Before (L23023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23023)

```diff
-             e: () => HF
+             c: () => tV
```

#### 1323. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23040` → after: `L23412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23412) · [Before (L23040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23040)

```diff
-         }, , , , , , (FF, jF, pF) => {
+         }, , , , , , , (VV, XV, PV) => {
```

#### 1324. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23044` → after: `L23416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23416) · [Before (L23044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23044)

```diff
-             k: () => qF
+             j: () => cV
```

#### 1325. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23046-L23051` → after: `L23418-L23423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23418-L23423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23418-L23423) · [Before (L23046-L23051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23046-L23051)

```diff
-           var HF = pF(1200),
-             oF = pF(1218),
-             vF = pF(1220),
-             WF = pF(1209),
-             tF = pF(930);
-           const KF = new Set([...vF.h, WF.n]);
+           var tV = PV(1232),
+             pV = PV(1239),
+             fV = PV(1242),
+             IV = PV(1236),
+             SV = PV(961);
+           const gV = new Set([...fV.e, IV.k]);
```

#### 1326. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23055` → after: `L23427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23427) · [Before (L23055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23055)

```diff
-             for (const pF of Object.keys(tF.c)) {
+             for (const PV of Object.keys(SV.d)) {
```

#### 1327. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23071` → after: `L23443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23443) · [Before (L23071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23071)

```diff
-             return null !== (jF = zF.find((jF => jF === FF))) && void 0 !== jF ? jF : null
+             return null !== (XV = jV.find((XV => XV === VV))) && void 0 !== XV ? XV : null
```

#### 1328. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23082` → after: `L23454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23454) · [Before (L23082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23082)

```diff
-         }, , , , , , , , (FF, jF, pF) => {
+         }, , , , , , , (VV, XV, PV) => {
```

#### 1329. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23084-L23085` → after: `L23456-L23457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23456-L23457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23456-L23457) · [Before (L23084-L23085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23084-L23085)

```diff
-             b: () => gF,
-             d: () => vF,
+             c: () => bV,
+             f: () => fV,
```

#### 1330. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23089-L23090` → after: `L23461-L23462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23461-L23462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23461-L23462) · [Before (L23089-L23090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23089-L23090)

```diff
-             m: () => CF,
-             q: () => lF,
+             p: () => ZV,
+             s: () => LV,
```

#### 1331. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23093-L23094` → after: `L23465-L23466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23465-L23466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23465-L23466) · [Before (L23093-L23094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23093-L23094)

```diff
-           var HF = pF(1209),
-             oF = pF(362);
+           var tV = PV(1236),
+             pV = PV(411);
```

#### 1332. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23099` → after: `L23471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23471) · [Before (L23099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23099)

```diff
-             return KF((0, oF.Tb)(FF))
+             return gV((0, pV.Vb)(VV))
```

#### 1333. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23112` → after: `L23484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23484) · [Before (L23112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23112)

```diff
-             return zF((0, oF.Tb)(FF))
+             return jV((0, pV.Vb)(VV))
```

#### 1334. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23116` → after: `L23488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23488) · [Before (L23116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23116)

```diff
-             return jF && jF !== vF ? `${HF.f}|${FF}|${jF}` : `${HF.f}|${FF}`
+             return XV && XV !== fV ? `${tV.f}|${VV}|${XV}` : `${tV.f}|${VV}`
```

#### 1335. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23120` → after: `L23492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23492) · [Before (L23120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23120)

```diff
-             return `classic_${qF(FF,jF)}`
+             return `classic_${cV(VV,XV)}`
```

#### 1336. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23134` → after: `L23506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23506) · [Before (L23134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23134)

```diff
-               const pF = (0, oF.Tb)(FF);
+               const PV = (0, pV.Vb)(VV);
```

#### 1337. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23142` → after: `L23514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23514) · [Before (L23142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23142)

```diff
-             return HF && HF !== vF ? HF : null
+             return tV && tV !== fV ? tV : null
```

#### 1338. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23146` → after: `L23518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23518) · [Before (L23146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23146)

```diff
-             return `${FF}|${jF&&jF!==vF?jF:vF}|${pF}`
+             return `${VV}|${XV&&XV!==fV?XV:fV}|${PV}`
```

#### 1339. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23148` → after: `L23520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23520) · [Before (L23148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23148)

```diff
-         }, , , , , , , , , (FF, jF, pF) => {
+         }, , , , (VV, XV, PV) => {
```

#### 1340. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23150` → after: `L23522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23522) · [Before (L23150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23150)

```diff
-             e: () => WF,
+             b: () => IV,
```

#### 1341. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23152-L23153` → after: `L23524-L23525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23524-L23525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23524-L23525) · [Before (L23152-L23153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23152-L23153)

```diff
-             j: () => vF,
-             n: () => oF
+             i: () => fV,
+             k: () => pV
```

#### 1342. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23161` → after: `L23533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23533) · [Before (L23161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23161)

```diff
-         }, , , , , , , , , (FF, jF, pF) => {
+         }, , , (VV, XV, PV) => {
```

#### 1343. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23163` → after: `L23535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23535) · [Before (L23163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23163)

```diff
-             c: () => KF,
+             b: () => gV,
```

#### 1344. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23165` → after: `L23537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23537) · [Before (L23165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23165)

```diff
-             e: () => zF
+             f: () => jV
```

#### 1345. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23167-L23169` → after: `L23539-L23541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23539-L23541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23539-L23541) · [Before (L23167-L23169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23167-L23169)

```diff
-           var HF = pF(1200),
-             oF = pF(362),
-             vF = pF(1209);
+           var tV = PV(1232),
+             pV = PV(411),
+             fV = PV(1236);
```

#### 1346. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23173` → after: `L23545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23545) · [Before (L23173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23173)

```diff
-             return (0, HF.k)(FF) ? KF((0, HF.m)(FF)) : FF !== vF.j || jF ? WF.includes(FF) ? "classic_survivalFactory" : "classic" === (0, oF.Yb)(FF) ? FF : (0, oF.Yb)(FF) : "classic_worlds"
+             return (0, tV.k)(VV) ? gV((0, tV.p)(VV)) : VV !== fV.i || XV ? IV.includes(VV) ? "classic_survivalFactory" : "classic" === (0, pV.bc)(VV) ? VV : (0, pV.bc)(VV) : "classic_worlds"
```

#### 1347. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23181-L23182` → after: `L23553-L23554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23553-L23554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23553-L23554) · [Before (L23181-L23182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23181-L23182)

```diff
-             const jF = (0, HF.m)(FF);
-             return jF && (0, oF.Sc)(jF) ? jF : null
+             const XV = (0, tV.p)(VV);
+             return XV && (0, pV.Wc)(XV) ? XV : null
```

#### 1348. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23184` → after: `L23556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23556) · [Before (L23184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23184)

```diff
-         }, , (FF, jF, pF) => {
+         }, , , (VV, XV, PV) => {
```

#### 1349. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23187` → after: `L23559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23559) · [Before (L23187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23187)

```diff
-             h: () => HF
+             e: () => tV
```

#### 1350. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23191` → after: `L23563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23563) · [Before (L23191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23191)

```diff
-         }, , , , , , , (FF, jF, pF) => {
+         }, , , (VV, XV, PV) => {
```

#### 1351. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23203` → after: `L23575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23575) · [Before (L23203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23203)

```diff
-             d: () => HF
+             b: () => tV
```

#### 1352. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23207` → after: `L23579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23579) · [Before (L23207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23207)

```diff
-             c: () => tF,
+             b: () => SV,
```

#### 1353. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23210-L23211` → after: `L23582-L23583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23582-L23583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23582-L23583) · [Before (L23210-L23211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23210-L23211)

```diff
-             i: () => zF,
-             j: () => oF
+             l: () => jV,
+             o: () => pV
```

#### 1354. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23291` → after: `L23663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23663) · [Before (L23291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23291)

```diff
-         }, , , (FF, jF) => {
+         }, , (VV, XV) => {
```

#### 1355. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23319` → after: `L23691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23691) · [Before (L23319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23319)

```diff
-         }, , , , (FF, jF, pF) => {
+         }, , , , , , , , , (VV, XV, PV) => {
```

#### 1356. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23321` → after: `L23693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23693) · [Before (L23321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23321)

```diff
-             b: () => cF
+             e: () => MV
```

#### 1357. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23323-L23329` → after: `L23695-L23701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23695-L23701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23695-L23701) · [Before (L23323-L23329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23323-L23329)

```diff
-           var HF = pF(51),
-             oF = pF(1239),
-             vF = pF(1247),
-             WF = pF(2200),
-             tF = pF(1314),
-             KF = pF(84),
-             zF = pF(1233),
+           var tV = PV(70),
+             pV = PV(1267),
+             fV = PV(1270),
+             IV = PV(2271),
+             SV = PV(1338),
+             gV = PV(112),
+             jV = PV(1250),
```

#### 1358. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23331-L23365` → after: `L23703-L23737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23703-L23737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23703-L23737) · [Before (L23331-L23365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23331-L23365)

```diff
-             qF = pF(2305),
-             gF = pF(1545),
-             iF = pF(1550),
-             lF = pF(121),
-             sF = pF(2332),
-             ZF = pF(20),
-             yF = pF(344),
-             JF = pF(3687),
-             RF = pF(3708),
-             DF = pF(1871),
-             hF = pF(1587),
-             bF = pF(1571),
-             OF = pF(3410),
-             YF = pF(3719),
-             XF = pF(3721),
-             QF = pF(1866),
- ... (19 more removed lines; see GitHub link above)
+             cV = PV(2455),
+             bV = PV(1593),
+             kV = PV(1596),
+             LV = PV(146),
+             TV = PV(2488),
+             wV = PV(24),
+             nV = PV(396),
+             eV = PV(3863),
+             sV = PV(3897),
+             YV = PV(1953),
+             UV = PV(1646),
+             CV = PV(1634),
+             lV = PV(3589),
+             EV = PV(3903),
+             OV = PV(3905),
+             FV = PV(1949),
+ ... (19 more added lines; see GitHub link above)
```

#### 1359. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23376` → after: `L23748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23748) · [Before (L23376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23376)

```diff
-             } = (0, tF.C)(), {
+             } = (0, SV.F)(), {
```

#### 1360. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23379-L23381` → after: `L23751-L23753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23751-L23753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23751-L23753) · [Before (L23379-L23381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23379-L23381)

```diff
-             } = (0, vF.c)();
-             (0, ZF.p)(["openEverythingMenuName", "initSdkSelectorFinished", "appBilling"]);
-             const Fj = (0, oF.g)(),
+             } = (0, fV.d)();
+             (0, wV.k)(["openEverythingMenuName", "initSdkSelectorFinished", "appBilling"]);
+             const VX = (0, pV.k)(),
```

#### 1361. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23386-L23388` → after: `L23758-L23760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23758-L23760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23758-L23760) · [Before (L23386-L23388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23386-L23388)

```diff
-               Hj = (0, DF.f)(jj).length,
-               oj = `${kF("socialBar:onlineFriendCount",{count:Hj})}. ${kF("socialBar:friendRequestCount",{count:pj.length})}`,
-               vj = (0, aF.G)(),
+               tX = (0, YV.h)(XX).length,
+               pX = `${xV("socialBar:onlineFriendCount",{count:tX})}. ${xV("socialBar:friendRequestCount",{count:PX.length})}`,
+               fX = (0, uV.I)(),
```

#### 1362. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23392-L23393` → after: `L23764-L23765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23764-L23765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23764-L23765) · [Before (L23392-L23393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23392-L23393)

```diff
-               } = (0, EF.h)(),
-               Kj = (0, nF.O)(),
+               } = (0, DV.f)(),
+               gX = (0, QV.S)(),
```

#### 1363. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23396-L23398` → after: `L23768-L23770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23768-L23770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23768-L23770) · [Before (L23396-L23398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23396-L23398)

```diff
-               gj = null !== (jF = null === Cj || void 0 === Cj ? void 0 : Cj.querySelector(".TitleContainer")) && void 0 !== jF ? jF : null,
-               ij = null !== (pF = null === Cj || void 0 === Cj ? void 0 : Cj.querySelector(".HomeHeaderRightContainer")) && void 0 !== pF ? pF : null,
-               lj = (0, qF.g)({
+               bX = null !== (XV = null === ZX || void 0 === ZX ? void 0 : ZX.querySelector(".TitleContainer")) && void 0 !== XV ? XV : null,
+               kX = null !== (PV = null === ZX || void 0 === ZX ? void 0 : ZX.querySelector(".HomeHeaderRightContainer")) && void 0 !== PV ? PV : null,
+               LX = (0, cV.f)({
```

#### 1364. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23404` → after: `L23776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23776) · [Before (L23404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23404)

```diff
-               yj = (0, SF.j)(),
+               nX = (0, NV.g)(),
```

#### 1365. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23415-L23418` → after: `L23787-L23790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23787-L23790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23787-L23790) · [Before (L23415-L23418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23415-L23418)

```diff
-                   return jF && ((0, mF.W)(), (0, OF.h)().then((FF => {
-                     oF || 0 === FF.length || "popup" === (0, YF.e)((0, XF.h)(FF[0]), {
-                       gameState: ZF.e.get("gameState"),
-                       isMenuOpen: (0, QF.i)()
+                   return XV && ((0, KV.Y)(), (0, lV.d)().then((VV => {
+                     pV || 0 === VV.length || "popup" === (0, EV.e)((0, OV.g)(VV[0]), {
+                       gameState: wV.b.get("gameState"),
+                       isMenuOpen: (0, FV.l)()
```

#### 1366. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23431` → after: `L23803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23803) · [Before (L23431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23431)

```diff
-                     oF = !0, clearTimeout(HF), pF && pF.tearDownNotification(), jF && (0, mF.X)()
+                     pV = !0, clearTimeout(tV), PV && PV.tearDownNotification(), XV && (0, KV.$)()
```

#### 1367. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23435` → after: `L23807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23807) · [Before (L23435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23435)

```diff
-             const Dj = kF((0, dF.n)("store:title")),
+             const YX = xV((0, BV.l)("store:title")),
```

#### 1368. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23437` → after: `L23809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23809) · [Before (L23437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23437)

```diff
-               bj = hj && (0, MF.jsx)(hF.f, {
+               CX = UX && (0, WV.jsx)(UV.h, {
```

#### 1369. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23448-L23450` → after: `L23820-L23822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23820-L23822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23820-L23822) · [Before (L23448-L23450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23448-L23450)

```diff
-                   ...fF.g,
-                   onPointerEnter: aF.s,
-                   onPointerDown: aF.s,
+                   ...zV.d,
+                   onPointerEnter: uV.u,
+                   onPointerDown: uV.u,
```

#### 1370. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23452` → after: `L23824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23824) · [Before (L23452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23452)

```diff
-                     tj && (0, EF.g)("homeHeader", FF.target), (0, aF.q)({
+                     SX && (0, DV.e)("homeHeader", VV.target), (0, uV.q)({
```

#### 1371. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23454` → after: `L23826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23826) · [Before (L23454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23454)

```diff
-                       source: (0, nF.l)(tj, zj, "homeHeader")
+                       source: (0, QV.o)(SX, jX, "homeHeader")
```

#### 1372. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23457` → after: `L23829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23829) · [Before (L23457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23457)

```diff
-                   children: [(0, MF.jsx)(VF.D, {}), (0, MF.jsx)(iF.e, {
+                   children: [(0, WV.jsx)(vV.E, {}), (0, WV.jsx)(kV.e, {
```

#### 1373. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23463` → after: `L23835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23835) · [Before (L23463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23463)

```diff
-                   }), zj && (0, MF.jsx)(BF.b, {
+                   }), jX && (0, WV.jsx)(oV.d, {
```

#### 1374. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23467` → after: `L23839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23839) · [Before (L23467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23467)

```diff
-                   }), tj && (0, MF.jsx)(EF.e, {
+                   }), SX && (0, WV.jsx)(DV.c, {
```

#### 1375. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23477-L23478` → after: `L23849-L23850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23849-L23850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23849-L23850) · [Before (L23477-L23478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23477-L23478)

```diff
-                 ZF.e.set({
-                   openEverythingMenuName: yF.q.SETTINGS
+                 wV.b.set({
+                   openEverythingMenuName: nV.m.SETTINGS
```

#### 1376. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23505` → after: `L23877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23877) · [Before (L23505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23505)

```diff
-                       ...fF.g,
+                       ...zV.d,
```

#### 1377. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23507-L23508` → after: `L23879-L23880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23879-L23880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23879-L23880) · [Before (L23507-L23508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23507-L23508)

```diff
-                         ZF.e.set({
-                           openEverythingMenuName: yF.q.SETTINGS,
+                         wV.b.set({
+                           openEverythingMenuName: nV.m.SETTINGS,
```

#### 1378. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23514` → after: `L23886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23886) · [Before (L23514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23514)

```diff
-                       }) : NF ? (0, MF.jsx)(gF.b, {
+                       }) : mV ? (0, WV.jsx)(bV.d, {
```

#### 1379. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23516` → after: `L23888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23888) · [Before (L23516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23516)

```diff
-                       }) : (0, MF.jsx)(TF.d, {
+                       }) : (0, WV.jsx)(dV.b, {
```

#### 1380. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23539` → after: `L23911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23911) · [Before (L23539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23539)

```diff
-                         ...fF.g,
+                         ...zV.d,
```

#### 1381. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23541` → after: `L23913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23913) · [Before (L23541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23541)

```diff
-                         children: (0, MF.jsx)(gF.b, {
+                         children: (0, WV.jsx)(bV.d, {
```

#### 1382. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23553` → after: `L23925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23925) · [Before (L23553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23553)

```diff
-                         ...fF.g,
+                         ...zV.d,
```

#### 1383. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23555` → after: `L23927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23927) · [Before (L23555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23555)

```diff
-                         children: !NF && (0, MF.jsx)(WF.d, {
+                         children: !mV && (0, WV.jsx)(IV.b, {
```

#### 1384. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23561-L23562` → after: `L23933-L23934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23933-L23934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23933-L23934) · [Before (L23561-L23562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23561-L23562)

```diff
-                       onPointerEnter: aF.s,
-                       onPointerDown: aF.s,
+                       onPointerEnter: uV.u,
+                       onPointerDown: uV.u,
```

#### 1385. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23565` → after: `L23937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23937) · [Before (L23565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23565)

```diff
-                       }), null !== yj && (0, MF.jsx)(wF.e, {
+                       }), null !== nX && (0, WV.jsx)(RV.c, {
```

#### 1386. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23567` → after: `L23939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23939) · [Before (L23567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23567)

```diff
-                         labelKeys: (0, GF.n)(Date.now()).socialBarKeys,
+                         labelKeys: (0, JV.r)(Date.now()).socialBarKeys,
```

#### 1387. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23573` → after: `L23945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23945) · [Before (L23573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23573)

```diff
-                     }), KF.featureFlags.useSocialFeatures && !uF && (0, MF.jsx)(hF.f, {
+                     }), gV.featureFlags.useSocialFeatures && !AV && (0, WV.jsx)(UV.h, {
```

#### 1388. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23595` → after: `L23967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23967) · [Before (L23595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23595)

```diff
-                         ...fF.g,
+                         ...zV.d,
```

#### 1389. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23597-L23598` → after: `L23969-L23970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23969-L23970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23969-L23970) · [Before (L23597-L23598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23597-L23598)

```diff
-                           ZF.e.set({
-                             openEverythingMenuName: yF.q.SOCIAL
+                           wV.b.set({
+                             openEverythingMenuName: nV.m.SOCIAL
```

#### 1390. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23603` → after: `L23975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23975) · [Before (L23603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23603)

```diff
-                         }), (0, MF.jsx)(LF.d, {})]
+                         }), (0, WV.jsx)(aV.c, {})]
```

#### 1391. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23606` → after: `L23978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23978) · [Before (L23606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23606)

```diff
-                   }), (0, MF.jsx)(RF.e, {
+                   }), (0, WV.jsx)(sV.c, {
```

#### 1392. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23617` → after: `L23989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23989) · [Before (L23617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23617)

```diff
-                       children: (0, MF.jsx)(sF.d, {
+                       children: (0, WV.jsx)(TV.b, {
```

#### 1393. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23627` → after: `L23999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L23999) · [Before (L23627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23627)

```diff
-         }, , (FF, jF, pF) => {
+         }, , , , , , , , (VV, XV, PV) => {
```

#### 1394. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23629-L23631` → after: `L24001-L24003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24001-L24003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24001-L24003) · [Before (L23629-L23631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23629-L23631)

```diff
-             c: () => oF,
-             d: () => vF,
-             g: () => WF
+             e: () => pV,
+             h: () => fV,
+             k: () => IV
```

#### 1395. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23633` → after: `L24005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24005) · [Before (L23633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23633)

```diff
-           var HF = pF(861);
+           var tV = PV(888);
```

#### 1396. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23644` → after: `L24016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24016) · [Before (L23644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23644)

```diff
-             return (0, HF.p)(HF.j)
+             return (0, tV.l)(tV.j)
```

#### 1397. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23646` → after: `L24018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24018) · [Before (L23646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23646)

```diff
-         }, , , , , , , , (FF, jF, pF) => {
+         }, , , (VV, XV, PV) => {
```

#### 1398. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23648` → after: `L24020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24020) · [Before (L23648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23648)

```diff
-             c: () => iF
+             d: () => kV
```

#### 1399. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23650-L23653` → after: `L24022-L24025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24022-L24025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24022-L24025) · [Before (L23650-L23653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23650-L23653)

```diff
-           var HF = pF(51),
-             oF = pF(68),
-             vF = pF(23),
-             WF = pF(1252);
+           var tV = PV(70),
+             pV = PV(87),
+             fV = PV(32),
+             IV = PV(1272);
```

#### 1400. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23671` → after: `L24043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24043) · [Before (L23671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23671)

```diff
-             return (0, HF.useEffect)((() => (zF || (zF = !0, vF.l.subscribe("userContextUpdated", (FF => {
+             return (0, tV.useEffect)((() => (jV || (jV = !0, fV.j.subscribe("userContextUpdated", (VV => {
```

#### 1401. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23676` → after: `L24048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24048) · [Before (L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23676)

```diff
-             })), vF.l.subscribe("userContextIsUpdating", (() => {
+             })), fV.j.subscribe("userContextIsUpdating", (() => {
```

#### 1402. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23697` → after: `L24069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24069) · [Before (L23697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23697)

```diff
-         }, , , , , (FF, jF, pF) => {
+         }, , (VV, XV, PV) => {
```

#### 1403. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23718-L23719` → after: `L24091-L24092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24091-L24092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24091-L24092) · [Before (L23718-L23719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23718-L23719)

```diff
-           var HF = pF(782),
-             oF = pF(1261),
+           var tV = PV(783),
+             pV = PV(1274),
```

#### 1404. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23721-L23728` → after: `L24094-L24100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24094-L24100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24094-L24100) · [Before (L23721-L23728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23721-L23728)

```diff
-             WF = pF(147),
-             tF = pF(657),
-             KF = pF(1307),
-             zF = pF(2195),
-             CF = pF(2161),
-             qF = pF(632);
-           const gF = "UNKNOWN";
-           var iF = pF(1209);
+             IV = PV(185),
+             SV = PV(676),
+             gV = PV(1326),
+             jV = PV(2234),
+             ZV = PV(663),
+             cV = PV(247),
+             bV = PV(1236);
```

#### 1405. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23733-L23735` → after: `L24105-L24107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24105-L24107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24105-L24107) · [Before (L23733-L23735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23733-L23735)

```diff
-           var sF = pF(930),
-             ZF = pF(1200),
-             yF = pF(1348);
+           var LV = PV(961),
+             TV = PV(1232),
+             wV = PV(1379);
```

#### 1406. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23739` → after: `L24111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24111) · [Before (L23739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23739)

```diff
-             const oF = null === (HF = sF.c[jF]) || void 0 === HF ? void 0 : HF.recentlyPlayedAs;
+             const pV = null === (tV = LV.d[XV]) || void 0 === tV ? void 0 : tV.recentlyPlayedAs;
```

#### 1407. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23744` → after: `L24116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24116) · [Before (L23744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23744)

```diff
-               schematicId: (0, ZF.m)(jF),
+               schematicId: (0, TV.p)(XV),
```

#### 1408. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23746` → after: `L24118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24118) · [Before (L23746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23746)

```diff
-             } : "classic" === jF && pF && !(0, yF.K)(pF) ? {
+             } : "classic" === XV && PV && !(0, wV.G)(PV) ? {
```

#### 1409. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23752` → after: `L24124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24124) · [Before (L23752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23752)

```diff
-               gameNameWithVariation: null !== oF && void 0 !== oF ? oF : jF,
+               gameNameWithVariation: null !== pV && void 0 !== pV ? pV : XV,
```

#### 1410. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23778` → after: `L24150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24150) · [Before (L23778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23778)

```diff
-             }(FF, vF, !!pF && (0, yF.v)(pF) === iF.e.STANDARD && !oF ? pF : void 0)
+             }(VV, fV, !!PV && (0, wV.p)(PV) === bV.b.STANDARD && !pV ? PV : void 0)
```

#### 1411. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23780-L23781` → after: `L24152-L24153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24152-L24153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24152-L24153) · [Before (L23780-L23781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23780-L23781)

```diff
-           var RF = pF(23),
-             DF = pF(1264);
+           var eV = PV(32),
+             sV = PV(1283);
```

#### 1412. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23795` → after: `L24167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24167) · [Before (L23795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23795)

```diff
-               return jF instanceof Error ? jF : OF(jF)
+               return XV instanceof Error ? XV : CV(XV)
```

#### 1413. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23856-L23857` → after: `L24228-L24229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24228-L24229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24228-L24229) · [Before (L23856-L23857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23856-L23857)

```diff
-                 }).intervalCap && FF.intervalCap >= 1)) throw new TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${FF.intervalCap?.toString()??""}\` (${typeof FF.intervalCap})`);
-               if (void 0 === FF.interval || !(Number.isFinite(FF.interval) && FF.interval >= 0)) throw new TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${FF.interval?.toString()??""}\` (${typeof FF.interval})`);
+                 }).intervalCap && VV.intervalCap >= 1)) throw new TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${VV.intervalCap?.toString()??""}\` (${typeof VV.intervalCap})`);
+               if (void 0 === VV.interval || !(Number.isFinite(VV.interval) && VV.interval >= 0)) throw new TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${VV.interval?.toString()??""}\` (${typeof VV.interval})`);
```

#### 1414. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23879` → after: `L24251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24251) · [Before (L23879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23879)

```diff
-                 this.#HF = this.#jF ? this.#CF : 0
+                 this.#tV = this.#XV ? this.#ZV : 0
```

#### 1415. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23900` → after: `L24272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24272) · [Before (L23900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23900)

```diff
-               0 === this.#HF && 0 === this.#CF && this.#tF && (clearInterval(this.#tF), this.#tF = void 0), this.#HF = this.#jF ? this.#CF : 0, this.#bF()
+               0 === this.#tV && 0 === this.#ZV && this.#SV && (clearInterval(this.#SV), this.#SV = void 0), this.#tV = this.#XV ? this.#ZV : 0, this.#CV()
```

#### 1416. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23909` → after: `L24281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24281) · [Before (L23909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23909)

```diff
-               if (!("number" === typeof FF && FF >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${FF}\` (${typeof FF})`);
+               if (!("number" === typeof VV && VV >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${VV}\` (${typeof VV})`);
```

#### 1417. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23947` → after: `L24319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24319) · [Before (L23947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23947)

```diff
-                         if ("number" !== typeof pF || 1 !== Math.sign(pF)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${pF}\``);
+                         if ("number" !== typeof PV || 1 !== Math.sign(PV)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${PV}\``);
```

#### 1418. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23963` → after: `L24335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24335) · [Before (L23963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L23963)

```diff
-                           } else "function" === typeof FF.cancel && FF.cancel(), !1 === oF ? tF() : oF instanceof Error ? KF(oF) : (zF.message = oF ?? `Promise timed out after ${pF} milliseconds`, KF(zF))
+                           } else "function" === typeof VV.cancel && VV.cancel(), !1 === pV ? SV() : pV instanceof Error ? gV(pV) : (jV.message = pV ?? `Promise timed out after ${PV} milliseconds`, gV(jV))
```

#### 1419. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24033` → after: `L24405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24405) · [Before (L24033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24033)

```diff
-           var mF = pF(1267),
+           var FV = PV(1289),
```

#### 1420. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24035-L24053` → after: `L24407-L24461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24407-L24461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24407-L24461) · [Before (L24035-L24053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24035-L24053)

```diff
-             MF = pF(29),
-             TF = (pF(1281), pF(1288)),
-             LF = pF(1300),
-             xF = pF(1310),
-             fF = pF(1486),
-             aF = pF(1508);
-           var VF = pF(2197),
-             EF = pF(1571),
-             dF = pF(1324),
-             nF = pF(1404),
-             BF = pF(654),
-             AF = pF(1389),
-             UF = pF(2002),
-             eF = pF(1314),
-             GF = pF(121),
-             SF = pF(2029),
- ... (3 more removed lines; see GitHub link above)
+             rV = PV(42),
+             WV = (PV(1309), PV(1313)),
+             dV = PV(1323),
+             aV = PV(1332),
+             iV = PV(1519),
+             zV = PV(1551);
+           var uV = PV(2263),
+             vV = PV(1634),
+             DV = PV(1351),
+             BV = PV(1427),
+             QV = PV(674),
+             oV = PV(1406),
+             hV = PV(2062),
+             qV = PV(1338),
+             GV = PV(146),
+             JV = PV(2094),
+ ... (39 more added lines; see GitHub link above)
```

#### 1421. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24055-L24063` → after: `L24463-L24471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24463-L24471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24463-L24471) · [Before (L24055-L24063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24055-L24063)

```diff
-           var kF = pF(1937),
-             PF = pF(20),
-             NF = pF(152),
-             Fj = pF(1951),
-             jj = pF(1985),
-             pj = pF(2038),
-             Hj = pF(2059),
-             oj = pF(2074),
-             vj = pF(691);
+           var mV = PV(1999),
+             VX = PV(24),
+             XX = PV(188),
+             PX = PV(2012),
+             tX = PV(2036),
+             pX = PV(2114),
+             fX = PV(2137),
+             IX = PV(2152),
+             SX = PV(701);
```

#### 1422. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24070` → after: `L24478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24478) · [Before (L24070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24070)

```diff
-               if (FF instanceof jj.e && "timeout" === FF.code) return;
+               if (VV instanceof tX.b && "timeout" === VV.code) return;
```

#### 1423. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24073` → after: `L24481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24481) · [Before (L24073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24073)

```diff
-             (0, pj.reportClientError)("app_check", jF, void 0 === pF ? FF : `${FF}_${pF}`)
+             (0, pX.reportClientError)("app_check", XV, void 0 === PV ? VV : `${VV}_${PV}`)
```

#### 1424. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24079` → after: `L24487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24487) · [Before (L24079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24079)

```diff
-               } = await (0, oj.c)(Wj);
+               } = await (0, IX.e)(gX);
```

#### 1425. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24086` → after: `L24494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24494) · [Before (L24086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24086)

```diff
-                 return FF instanceof jj.e && "failed" === FF.code ? "failed" : FF instanceof jj.e && "timeout" === FF.code ? "timeout" : "error"
+                 return VV instanceof tX.b && "failed" === VV.code ? "failed" : VV instanceof tX.b && "timeout" === VV.code ? "timeout" : "error"
```

#### 1426. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24093` → after: `L24501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24501) · [Before (L24093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24093)

```diff
-             const pF = () => (null === jF && ((0, uF.d)("appCheck_b"), jF = async function() {
+             const PV = () => (null === XV && ((0, xV.f)("appCheck_b"), XV = async function() {
```

#### 1427. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24097` → after: `L24505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24505) · [Before (L24097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24097)

```diff
-                     token: await TF.d.getRecaptchaToken()
+                     token: await WV.e.getRecaptchaToken()
```

#### 1428. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24107` → after: `L24515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24515) · [Before (L24107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24107)

```diff
-               vF = await Promise.race([oF, (0, BF.Z)(2500).then((() => "tooSlow"))]),
+               fV = await Promise.race([pV, (0, QV.U)(2500).then((() => "tooSlow"))]),
```

#### 1429. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24122` → after: `L24530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24530) · [Before (L24122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24122)

```diff
-                   } = await Ep(`${dF.clientSideServerUrls.indexUrl}/index/app-traffic-code`, {
+                   } = await hP(`${DV.clientSideServerUrls.indexUrl}/index/app-traffic-code`, {
```

#### 1430. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24135` → after: `L24543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24543) · [Before (L24135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24135)

```diff
-             const CF = "b" === (null === WF || void 0 === WF ? void 0 : WF.method) ? WF : await pF();
+             const ZV = "b" === (null === IV || void 0 === IV ? void 0 : IV.method) ? IV : await PV();
```

#### 1431. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24140` → after: `L24548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24548) · [Before (L24140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24140)

```diff
-             return (0, Hj.t)(`appCheck_b_${zF?"refused":null!==KF&&void 0!==KF?KF:"late"}`), qF
+             return (0, fX.t)(`appCheck_b_${jV?"refused":null!==gV&&void 0!==gV?gV:"late"}`), cV
```

#### 1432. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24145` → after: `L24553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24553) · [Before (L24145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24145)

```diff
-             } = await Ep(`${dF.clientSideServerUrls.indexUrl}/index/traffic-code`, {
+             } = await hP(`${DV.clientSideServerUrls.indexUrl}/index/traffic-code`, {
```

#### 1433. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24150` → after: `L24558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24558) · [Before (L24150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24150)

```diff
-               [WF.Q]: vj.t.client
+               [IV.O]: SX.v.client
```

#### 1434. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24154-L24166` → after: `L24562-L24574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24562-L24574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24562-L24574) · [Before (L24154-L24166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24154-L24166)

```diff
-           var qj = pF(2083),
-             gj = pF(2090),
-             ij = pF(1906),
-             lj = pF(1891),
-             sj = pF(362),
-             Zj = pF(1329),
-             yj = pF(2095),
-             Jj = pF(1451),
-             Rj = pF(175),
-             Dj = pF(1695),
-             hj = pF(1710),
-             bj = pF(1702),
-             Oj = pF(1497);
+           var kX = PV(2156),
+             LX = PV(2163),
+             TX = PV(1964),
+             wX = PV(1961),
+             nX = PV(411),
+             eX = PV(1353),
+             sX = PV(2170),
+             YX = PV(1475),
+             UX = PV(207),
+             CX = PV(1768),
+             lX = PV(1780),
+             EX = PV(1772),
+             OX = PV(1541);
```

#### 1435. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24168` → after: `L24576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24576) · [Before (L24168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24168)

```diff
-             Xj = Oj.d;
+             KX = OX.b;
```

#### 1436. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24174` → after: `L24582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24582) · [Before (L24174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24174)

```diff
-               durationMs: (0, bj.c)(jF, Rj.S),
+               durationMs: (0, EX.b)(XV, UX.W),
```

#### 1437. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24176` → after: `L24584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24584) · [Before (L24176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24176)

```diff
-               ...(0, Dj.e)()
+               ...(0, CX.d)()
```

#### 1438. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24178` → after: `L24586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24586) · [Before (L24178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24178)

```diff
-           }(0, uF.y)((FF => {
+           }(0, xV.z)((VV => {
```

#### 1439. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24186` → after: `L24594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24594) · [Before (L24186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24186)

```diff
-             if (!Oj.d || Yj >= 3) return;
+             if (!OX.b || FX >= 3) return;
```

#### 1440. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24189` → after: `L24597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24597) · [Before (L24189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24189)

```diff
-             Qj(`${Rj.Cb}:${jF}:${pF}:${WF}`, oF), null !== vF && (Qj(`widget_blocked:${WF}`, vF.blockedMs), Qj(`widget_longest:${WF}`, vF.longestMs), null !== vF.crossOriginTaskMs && Qj(`widget_xorigin:${WF}`, vF.crossOriginTaskMs))
+             rX(`${UX.Bb}:${XV}:${PV}:${IV}`, pV), null !== fV && (rX(`widget_blocked:${IV}`, fV.blockedMs), rX(`widget_longest:${IV}`, fV.longestMs), null !== fV.crossOriginTaskMs && rX(`widget_xorigin:${IV}`, fV.crossOriginTaskMs))
```

#### 1441. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24191-L24200` → after: `L24599-L24608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24599-L24608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24599-L24608) · [Before (L24191-L24200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24191-L24200)

```diff
-           var mj = pF(2103),
-             Ij = pF(2110),
-             Mj = pF(2113),
-             Tj = pF(2118),
-             Lj = pF(2126),
-             xj = pF(2134),
-             fj = pF(2143),
-             aj = pF(2169),
-             Vj = pF(2178),
-             Ej = pF(2171);
+           var WX = PV(2178),
+             dX = PV(2187),
+             aX = PV(2189),
+             iX = PV(2193),
+             zX = PV(2199),
+             uX = PV(2207),
+             vX = PV(2217),
+             DX = PV(2237),
+             BX = PV(2249),
+             QX = PV(2241);
```

#### 1442. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24203-L24204` → after: `L24611-L24612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24611-L24612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24611-L24612) · [Before (L24203-L24204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24203-L24204)

```diff
-               this.bridge = FF, this.appVersionPolicySettled = jF, this.logInLate = pF, this.dz = null, FF.on("gameCenter.signedIn", (jF => {
-                 (0, Ej.h)("gameCenter", jF), this.logInOnHomepage(new xj.b(FF, jF))
+               this.bridge = VV, this.appVersionPolicySettled = XV, this.logInLate = PV, this.Zg = null, VV.on("gameCenter.signedIn", (XV => {
+                 (0, QX.k)("gameCenter", XV), this.logInOnHomepage(new uX.b(VV, XV))
```

#### 1443. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24208-L24209` → after: `L24616-L24617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24616-L24617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24616-L24617) · [Before (L24208-L24209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24208-L24209)

```diff
-               if (await this.appVersionPolicySettled, (0, fj.g)()) return void await this.logIn(FF);
-               if (console.log("Holding a late Game Center sign-in until the homepage"), null !== this.dz) return void(this.dz.latest = FF);
+               if (await this.appVersionPolicySettled, (0, vX.f)()) return void await this.logIn(VV);
+               if (console.log("Holding a late Game Center sign-in until the homepage"), null !== this.Zg) return void(this.Zg.latest = VV);
```

#### 1444. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24213-L24214` → after: `L24621-L24622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24621-L24622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24621-L24622) · [Before (L24213-L24214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24213-L24214)

```diff
-               this.dz = jF, (0, fj.i)((() => {
-                 this.dz = null, this.logIn(jF.latest)
+               this.Zg = XV, (0, vX.j)((() => {
+                 this.Zg = null, this.logIn(XV.latest)
```

#### 1445. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24226` → after: `L24634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24634) · [Before (L24226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24226)

```diff
-               } else console.log(`Dropping a late Game Center sign-in: ${jF}`)
+               } else console.log(`Dropping a late Game Center sign-in: ${XV}`)
```

#### 1446. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24229` → after: `L24637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24637) · [Before (L24229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24229)

```diff
-               return (0, Lj.q)(this.bridge, KF.c.GAME_CENTER) ? null !== PF.e.get("appUpdateStoreUrl") ? "the app must update first" : (0, Vj.j)(FF) ? "the player kept playing as a guest" : null !== PF.e.get("gameAccountSwitchPrompt") ? "the player is already asked to switch acco … [truncated]
+               return (0, zX.u)(this.bridge, gV.d.GAME_CENTER) ? null !== VX.b.get("appUpdateStoreUrl") ? "the app must update first" : (0, BX.g)(VV) ? "the player kept playing as a guest" : null !== VX.b.get("gameAccountSwitchPrompt") ? "the player is already asked to switch acco … [truncated]
```

#### 1447. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24238` → after: `L24646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24646) · [Before (L24238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24238)

```diff
-             return FF.currentType() === KF.c.ANONYMOUS && (0, fj.g)()
+             return VV.currentType() === gV.d.ANONYMOUS && (0, vX.f)()
```

#### 1448. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24242` → after: `L24650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24650) · [Before (L24242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24242)

```diff
-               this.runLoginJob = FF, this.bridge = jF, this.appVersionPolicySettled = pF, this.refresh = void 0, this.silentLink = void 0, this.refresh = new fj.d(jF, {
+               this.runLoginJob = VV, this.bridge = XV, this.appVersionPolicySettled = PV, this.refresh = void 0, this.silentLink = void 0, this.refresh = new vX.c(XV, {
```

#### 1449. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24257` → after: `L24665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24665) · [Before (L24257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24257)

```diff
-               }), new dj(jF, pF, (FF => this.logInLate(KF.c.GAME_CENTER, FF)))
+               }), new oX(XV, PV, (VV => this.logInLate(gV.d.GAME_CENTER, VV)))
```

#### 1450. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24263-L24264` → after: `L24671-L24672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24671-L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24671-L24672) · [Before (L24263-L24264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24263-L24264)

```diff
-                 const pF = (0, Lj.f)(this.bridge);
-                 if (null === pF || (0, Lj.l)()) return !1;
+                 const PV = (0, zX.i)(this.bridge);
+                 if (null === PV || (0, zX.p)()) return !1;
```

#### 1451. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24268` → after: `L24676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24676) · [Before (L24268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24268)

```diff
-                 const HF = this.signInSilently(pF, (() => !jF || (0, fj.g)())).then((FF => {
+                 const tV = this.signInSilently(PV, (() => !XV || (0, vX.f)())).then((VV => {
```

#### 1452. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24272` → after: `L24680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24680) · [Before (L24272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24272)

```diff
-                     return null !== jF && (0, Vj.j)(jF.accountId) ? (console.log(`Not logging in with ${pF}: the player kept playing as a guest`), null) : jF
+                     return null !== XV && (0, BX.g)(XV.accountId) ? (console.log(`Not logging in with ${PV}: the player kept playing as a guest`), null) : XV
```

#### 1453. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24279` → after: `L24687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24687) · [Before (L24279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24279)

```diff
-                 return "timedOut" === oF ? (console.warn(`No ${pF} sign-in within 6000ms, so starting as a guest`), HF.then((FF => null !== FF && this.logInLate(pF, FF))), !1) : null !== oF && await this.logInSilently(pF, oF, {
+                 return "timedOut" === pV ? (console.warn(`No ${PV} sign-in within 6000ms, so starting as a guest`), tV.then((VV => null !== VV && this.logInLate(PV, VV))), !1) : null !== pV && await this.logInSilently(PV, pV, {
```

#### 1454. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24289-L24290` → after: `L24697-L24698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24697-L24698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24697-L24698) · [Before (L24289-L24290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24289-L24290)

```diff
-               const pF = Lj.c[FF];
-               if (await this.appVersionPolicySettled, !(0, Lj.q)(this.bridge, FF)) throw new Ij.h("unavailable");
+               const PV = zX.g[VV];
+               if (await this.appVersionPolicySettled, !(0, zX.u)(this.bridge, VV)) throw new dX.i("unavailable");
```

#### 1455. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24292-L24295` → after: `L24700-L24707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24700-L24707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24700-L24707) · [Before (L24292-L24295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24292-L24295)

```diff
-                 const oF = await this.bridge.request(`${pF}.signIn`, {});
-                 if ((0, Ej.h)(pF, oF), "reason" in oF) throw new Ij.h(oF.reason);
-                 const vF = (0, xj.c)(this.bridge, oF);
-                 if (jF) return await HF.link(FF, vF);
+                 const pV = await this.bridge.request(`${PV}.signIn`, {});
+                 if ((0, QX.k)(PV, pV), "reason" in pV) throw new dX.i(pV.reason);
+                 const fV = (0, uX.f)(this.bridge, pV);
+                 if (XV) try {
+                   return await tV.link(VV, fV)
+                 } catch (SV) {
+                   throw "linkedElsewhere" === (0, iX.p)(SV) && (0, BX.j)(fV.accountId, !1), SV
+                 }
```

#### 1456. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24299` → after: `L24711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24711) · [Before (L24299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24299)

```diff
-                 return (0, Vj.n)(vF.accountId, !0), WF
+                 return (0, BX.j)(fV.accountId, !0), IV
```

#### 1457. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24305-L24306` → after: `L24717-L24718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24717-L24718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24717-L24718) · [Before (L24305-L24306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24305-L24306)

```diff
-               (0, Lj.f)(this.bridge) === FF && ((0, Lj.n)(), this.bridge.request(`${Lj.c[FF]}.signOut`, {}).catch((jF => {
-                 console.warn(`Failed to sign the app's ${FF} sign-in out:`, jF)
+               (0, zX.i)(this.bridge) === VV && ((0, zX.q)(), this.bridge.request(`${zX.g[VV]}.signOut`, {}).catch((XV => {
+                 console.warn(`Failed to sign the app's ${VV} sign-in out:`, XV)
```

#### 1458. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24310` → after: `L24722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24722) · [Before (L24310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24310)

```diff
-               const pF = Lj.c[FF];
+               const PV = zX.g[VV];
```

#### 1459. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24312-L24316` → after: `L24724-L24728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24724-L24728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24724-L24728) · [Before (L24312-L24316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24312-L24316)

```diff
-                 if (await this.appVersionPolicySettled, !(0, Lj.q)(this.bridge, FF)) return console.log(`Not signing in with ${FF}: the app version policy switches ${pF} off`), nj;
-                 if (null !== PF.e.get("appUpdateStoreUrl")) return console.log(`Not signing in with ${FF}: the app must update first`), nj;
-                 if (!jF()) return console.log(`Not signing in with ${FF}: the player left the homepage or signed out while the app version policy loaded`), nj;
-                 const HF = await this.bridge.request(`${pF}.signInSilently`, {});
-                 return (0, Ej.h)(pF, HF), "reason" in HF ? (console.log(`No silent ${FF} sign-in: ${HF.reason}`), "dismissed" === HF.reason && (0, Lj.n)(), {
+                 if (await this.appVersionPolicySettled, !(0, zX.u)(this.bridge, VV)) return console.log(`Not signing in with ${VV}: the app version policy switches ${PV} off`), hX;
+                 if (null !== VX.b.get("appUpdateStoreUrl")) return console.log(`Not signing in with ${VV}: the app must update first`), hX;
+                 if (!XV()) return console.log(`Not signing in with ${VV}: the player left the homepage or signed out while the app version policy loaded`), hX;
+                 const tV = await this.bridge.request(`${PV}.signInSilently`, {});
+                 return (0, QX.k)(PV, tV), "reason" in tV ? (console.log(`No silent ${VV} sign-in: ${tV.reason}`), "dismissed" === tV.reason && (0, zX.q)(), {
```

#### 1460. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24320` → after: `L24732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24732) · [Before (L24320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24320)

```diff
-                   credential: (0, xj.c)(this.bridge, HF),
+                   credential: (0, uX.f)(this.bridge, tV),
```

#### 1461. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24324` → after: `L24736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24736) · [Before (L24324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24324)

```diff
-                 return console.warn(`The app's silent ${FF} sign-in failed:`, HF), nj
+                 return console.warn(`The app's silent ${VV} sign-in failed:`, tV), hX
```

#### 1462. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24348` → after: `L24760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24760) · [Before (L24348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24348)

```diff
-                 if (void 0 !== oF && KF.whamm !== oF) throw new Ij.c(`The ${KF.type} login now goes to another account`);
+                 if (void 0 !== pV && gV.whamm !== pV) throw new dX.c(`The ${gV.type} login now goes to another account`);
```

#### 1463. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24354` → after: `L24766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24766) · [Before (L24354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24354)

```diff
-                 return (0, Vj.g)(FF.accountId) ? {
+                 return (0, BX.e)(VV.accountId) ? {
```

#### 1464. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24361-L24362` → after: `L24773-L24774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24773-L24774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24773-L24774) · [Before (L24361-L24362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24361-L24362)

```diff
-                 const pF = (0, Ij.w)(oF);
-                 return "switchNeedsConfirm" === (null === pF || void 0 === pF ? void 0 : pF.errorCode) ? this.offerSwitch(FF, jF, pF.name) : null !== pF ? console.log(`The index server refused the silent ${FF} login: ${pF.errorCode}`) : console.warn(`Failed to log in with ${FF} a … [truncated]
+                 const PV = (0, dX.u)(pV);
+                 return "switchNeedsConfirm" === (null === PV || void 0 === PV ? void 0 : PV.errorCode) ? this.offerSwitch(VV, XV, PV.name) : null !== PV ? console.log(`The index server refused the silent ${VV} login: ${PV.errorCode}`) : console.warn(`Failed to log in with ${VV} a … [truncated]
```

#### 1465. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24369-L24370` → after: `L24781-L24782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24781-L24782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24781-L24782) · [Before (L24369-L24370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24369-L24370)

```diff
-                   const pF = !(0, Lj.l)() && Bj(jF);
-                   return pF || console.log(`Dropping a late ${FF} sign-in`), pF
+                   const PV = !(0, zX.p)() && qX(XV);
+                   return PV || console.log(`Dropping a late ${VV} sign-in`), PV
```

#### 1466. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24375` → after: `L24787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24787) · [Before (L24375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24375)

```diff
-               PF.e.set({
+               VX.b.set({
```

#### 1467. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24380` → after: `L24792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24792) · [Before (L24380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24380)

```diff
-                     PF.e.set({
+                     VX.b.set({
```

#### 1468. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24382` → after: `L24794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24794) · [Before (L24382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24382)

```diff
-                     }), (0, Vj.n)(jF.accountId, !0);
+                     }), (0, BX.j)(XV.accountId, !0);
```

#### 1469. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24388` → after: `L24800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24800) · [Before (L24388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24388)

```diff
-                     }) || console.log(`Didn't switch to the ${FF} account: the player is no longer a guest on the homepage`)
+                     }) || console.log(`Didn't switch to the ${VV} account: the player is no longer a guest on the homepage`)
```

#### 1470. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24391` → after: `L24803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24803) · [Before (L24391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24391)

```diff
-                     PF.e.set({
+                     VX.b.set({
```

#### 1471. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24393` → after: `L24805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24805) · [Before (L24393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24393)

```diff
-                     }), (0, Vj.n)(jF.accountId, !1)
+                     }), (0, BX.j)(XV.accountId, !1)
```

#### 1472. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24399-L24402` → after: `L24811-L24814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24811-L24814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24811-L24814) · [Before (L24399-L24402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24399-L24402)

```diff
-           var Uj = pF(2186),
-             ej = pF(2138),
-             Gj = pF(1692);
-           const Sj = `${KF.c.CRAZY_GAMES}:login:cg_page`;
+           var JX = PV(2256),
+             NX = PV(2213),
+             RX = PV(1763);
+           const MX = `${gV.d.CRAZY_GAMES}:login:cg_page`;
```

#### 1473. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24422-L24423` → after: `L24834-L24835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24834-L24835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24834-L24835) · [Before (L24422-L24423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24422-L24423)

```diff
-               isOnHomepage: fj.g,
-               whenOnHomepage: fj.i,
+               isOnHomepage: vX.f,
+               whenOnHomepage: vX.j,
```

#### 1474. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24437` → after: `L24849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24849) · [Before (L24437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24437)

```diff
-             return TF.d.getRecaptchaToken().catch((FF => (console.error("Failed to get token via method B:", FF), null)))
+             return WV.e.getRecaptchaToken().catch((VV => (console.error("Failed to get token via method B:", VV), null)))
```

#### 1475. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24441` → after: `L24853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24853) · [Before (L24441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24441)

```diff
-             if ((0, uF.d)("pending"), await kF.c.ready, ip && FF.buysTrafficCodeWithAppCheck() && await (uj ??= new Promise((FF => {
+             if ((0, xV.f)("pending"), await mV.appBridge.ready, TP && VV.usesAppCheck() && await (xX ??= new Promise((VV => {
```

#### 1476. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24446-L24447` → after: `L24858-L24859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24858-L24859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24858-L24859) · [Before (L24446-L24447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24446-L24447)

```diff
-               })), uj), FF.buysTrafficCodeWithAppCheck()) return (0, uF.d)("appCheck"), zj(pF);
-             TF.d.preload();
+               })), xX), VV.usesAppCheck()) return (0, xV.f)("appCheck"), cX(PV);
+             WV.e.preload();
```

#### 1477. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24455` → after: `L24867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24867) · [Before (L24455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24455)

```diff
-               oF = (0, LF.o)();
+               pV = (0, dV.l)();
```

#### 1478. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24457` → after: `L24869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24869) · [Before (L24457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24457)

```diff
-               (0, uF.d)("a");
+               (0, xV.f)("a");
```

#### 1479. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24469` → after: `L24881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24881) · [Before (L24469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24469)

```diff
-               HF.x.a = await (null !== pF && void 0 !== pF ? pF : xF.k.whenTurnstileLoaded().then((() => xF.k.getTurnstileToken(FF.whamm, jF)))).catch((FF => (console.error("Failed to get token via method A:", FF), (0, xF.d)(FF) || (0, LF.r)(), null)))
+               tV.x.a = await (null !== PV && void 0 !== PV ? PV : aV.l.whenTurnstileLoaded().then((() => aV.l.getTurnstileToken(VV.whamm, XV)))).catch((VV => (console.error("Failed to get token via method A:", VV), (0, aV.f)(VV) || (0, dV.m)(), null)))
```

#### 1480. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24472` → after: `L24884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24884) · [Before (L24472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24472)

```diff
-             null !== HF.x.a ? HF.x.w = null !== (vF = null === (tF = (0, fF.e)()) || void 0 === tF ? void 0 : tF.id) && void 0 !== vF ? vF : null : ((0, uF.d)(oF ? "a_b" : "b"), HF.x.b = await rj());
+             null !== tV.x.a ? tV.x.w = null !== (fV = null === (SV = (0, iV.d)()) || void 0 === SV ? void 0 : SV.id) && void 0 !== fV ? fV : null : ((0, xV.f)(pV ? "a_b" : "b"), tV.x.b = await HX());
```

#### 1481. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24474-L24475` → after: `L24886-L24887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24886-L24887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24886-L24887) · [Before (L24474-L24475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24474-L24475)

```diff
-             for (const WF in HF.x)(0, BF.P)(HF.x[WF]) && delete HF.x[WF];
-             if (0 === Object.keys(HF.x).length) throw new gj.c("No anti-bot token, as both methods failed");
+             for (const IV in tV.x)(0, QV.K)(tV.x[IV]) && delete tV.x[IV];
+             if (0 === Object.keys(tV.x).length) throw new LX.e("No anti-bot token, as both methods failed");
```

#### 1482. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24480-L24481` → after: `L24892-L24893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24892-L24893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24892-L24893) · [Before (L24480-L24481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24480-L24481)

```diff
-               if ((0, BF.P)(HF.x.w) || !(CF instanceof WF.e) || 400 !== CF.httpCode) throw CF;
-               console.error("The index refused a code for the page's extra Turnstile widget's token:", CF), (0, uF.d)("a_b");
+               if ((0, QV.K)(tV.x.w) || !(ZV instanceof IV.e) || 400 !== ZV.httpCode) throw ZV;
+               console.error("The index refused a code for the page's extra Turnstile widget's token:", ZV), (0, xV.f)("a_b");
```

#### 1483. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24483` → after: `L24895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24895) · [Before (L24483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24483)

```diff
-               if (null === FF) throw new gj.c("No anti-bot token, as the index refused the Turnstile widget and method B failed");
+               if (null === VV) throw new LX.e("No anti-bot token, as the index refused the Turnstile widget and method B failed");
```

#### 1484. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24514` → after: `L24926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24926) · [Before (L24514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24514)

```diff
-               return !!(0, LF.l)(jF, Date.now()) && (FF(), this.hasDoneOneTimeCleanup = !0, !0)
+               return !!(0, dV.i)(XV, Date.now()) && (VV(), this.hasDoneOneTimeCleanup = !0, !0)
```

#### 1485. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24523` → after: `L24935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24935) · [Before (L24523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24523)

```diff
-                 const pF = JSON.parse(null !== (jF = MF.j.getItem(this.storageKey)) && void 0 !== jF ? jF : "{}");
+                 const PV = JSON.parse(null !== (XV = rV.l.getItem(this.storageKey)) && void 0 !== XV ? XV : "{}");
```

#### 1486. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24534` → after: `L24946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24946) · [Before (L24534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24534)

```diff
-               this.hadFreshCodeAtBoot = !(0, LF.i)(FF, Date.now()), this.hadAccountCodeAtBoot = (0, LF.e)(FF), NF.b || (0, LF.o)() && this.hadFreshCodeAtBoot || TF.d.preload()
+               this.hadFreshCodeAtBoot = !(0, dV.e)(VV, Date.now()), this.hadAccountCodeAtBoot = (0, dV.b)(VV), XX.d || (0, dV.l)() && this.hadFreshCodeAtBoot || WV.e.preload()
```

#### 1487. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24539` → after: `L24951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24951) · [Before (L24539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24539)

```diff
-               let oF = null !== (pF = this.cache[HF]) && void 0 !== pF ? pF : null;
+               let pV = null !== (PV = this.cache[tV]) && void 0 !== PV ? PV : null;
```

#### 1488. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24553` → after: `L24965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24965) · [Before (L24553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24553)

```diff
-               return null === FF.whamm ? null : (0, LF.u)(FF.whamm, FF.type)
+               return null === VV.whamm ? null : (0, dV.p)(VV.whamm, VV.type)
```

#### 1489. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24558` → after: `L24970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24970) · [Before (L24558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24558)

```diff
-               MF.j.setItem(this.storageKey, JSON.stringify(FF))
+               rV.l.setItem(this.storageKey, JSON.stringify(VV))
```

#### 1490. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24563` → after: `L24975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24975) · [Before (L24563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24563)

```diff
-               null !== (null !== (jF = this.cache[pF]) && void 0 !== jF ? jF : null) && (delete this.cache[pF], await this.onCacheUpdated())
+               null !== (null !== (XV = this.cache[PV]) && void 0 !== XV ? XV : null) && (delete this.cache[PV], await this.onCacheUpdated())
```

#### 1491. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24570` → after: `L24982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24982) · [Before (L24570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24570)

```diff
-             const jF = MF.j.getItem("pendingRecentlyPlayedJoin");
+             const XV = rV.l.getItem("pendingRecentlyPlayedJoin");
```

#### 1492. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24573-L24574` → after: `L24985-L24986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24985-L24986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24985-L24986) · [Before (L24573-L24574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24573-L24574)

```diff
-               HF = [jF[0], jF[1], jF[2], FF ? pF : null, pF];
-             MF.j.setItem("pendingRecentlyPlayedJoin", HF)
+               tV = [XV[0], XV[1], XV[2], VV ? PV : null, PV];
+             rV.l.setItem("pendingRecentlyPlayedJoin", tV)
```

#### 1493. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24578` → after: `L24990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24990) · [Before (L24578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24578)

```diff
-           }), 6e4), RF.l.subscribe("leaveGame", (() => {
+           }), 6e4), eV.j.subscribe("leaveGame", (() => {
```

#### 1494. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24582-L24585` → after: `L24994-L24997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24994-L24997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24994-L24997) · [Before (L24582-L24585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24582-L24585)

```diff
-             constructor(FF, jF, pF, oF, vF, WF, tF, KF, zF, CF, qF, gF, iF, lF, sF, ZF, yF, JF, RF) {
-               let DF = arguments.length > 19 && void 0 !== arguments[19] ? arguments[19] : null,
-                 hF = arguments.length > 20 && void 0 !== arguments[20] && arguments[20];
-               if (this.type = FF, this.loggedInInfo = jF, this.playerName = pF, this.cosmetics = oF, this.ranks = vF, this.requiresTrafficCode = zF, this.totalPlayMinutes = sF, this.countryCode = ZF, this.appTrafficCodeOn = yF, this.ranksMayChange = JF, this.trafficCodePrefetchDe … [truncated]
+             constructor(VV, XV, PV, pV, fV, IV, SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV, nV, eV, sV, YV) {
+               let UV = arguments.length > 20 && void 0 !== arguments[20] ? arguments[20] : null,
+                 CV = arguments.length > 21 && void 0 !== arguments[21] && arguments[21];
+               if (this.type = VV, this.loggedInInfo = XV, this.playerName = PV, this.cosmetics = pV, this.ranks = fV, this.requiresTrafficCode = jV, this.totalPlayMinutes = TV, this.countryCode = wV, this.appTrafficCodeOn = nV, this.ranksMayChange = eV, this.deleted = YV, this.tr … [truncated]
```

#### 1495. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24587` → after: `L24999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L24999) · [Before (L24587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24587)

```diff
-                 }, this._newPlayerDeal = RF, this._gifting = DF, this.whamm = null !== tF && void 0 !== tF ? tF : function(FF) {
+                 }, this._newPlayerDeal = sV, this._gifting = UV, this.whamm = null !== SV && void 0 !== SV ? SV : function(VV) {
```

#### 1496. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24589` → after: `L25001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25001) · [Before (L24589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24589)

```diff
-                   return FF["3PSIDMC"] ? null === (jF = (0, HF.b)(FF["3PSIDMC"])) || void 0 === jF ? void 0 : jF.x : null
+                   return VV["3PSIDMC"] ? null === (XV = (0, tV.c)(VV["3PSIDMC"])) || void 0 === XV ? void 0 : XV.x : null
```

#### 1497. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24592` → after: `L25004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25004) · [Before (L24592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24592)

```diff
-                   this.buysTrafficCodeWithAppCheck() || this.prefetchDeferredTrafficCode()
+                   this.usesAppCheck() || this.prefetchDeferredTrafficCode()
```

#### 1498. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24594` → after: `L25006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25006) · [Before (L24594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24594)

```diff
-                 kF.c.ready.then(FF).then((() => mj.b)).then(FF)
+                 mV.appBridge.ready.then(VV).then((() => WX.b)).then(VV)
```

#### 1499. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24619` → after: `L25031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25031) · [Before (L24619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24619)

```diff
-               this.recentlyPlayedGames = FF, MF.j.setItem("recentlyPlayedGames", FF), this.publishUpdateIfCurrent()
+               this.recentlyPlayedGames = VV, rV.l.setItem("recentlyPlayedGames", VV), this.publishUpdateIfCurrent()
```

#### 1500. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24622` → after: `L25034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25034) · [Before (L24622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24622)

```diff
-               Fp = [this.playerName, FF, jF, null, Date.now()], MF.j.setItem("pendingRecentlyPlayedJoin", Fp), this.setRecentlyPlayedGames(JF(this.recentlyPlayedGames, FF, jF))
+               PP = [this.playerName, VV, XV, null, Date.now()], rV.l.setItem("pendingRecentlyPlayedJoin", PP), this.setRecentlyPlayedGames(nV(this.recentlyPlayedGames, VV, XV))
```

#### 1501. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24625` → after: `L25037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25037) · [Before (L24625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24625)

```diff
-               const FF = MF.j.getItem("pendingRecentlyPlayedJoin");
+               const VV = rV.l.getItem("pendingRecentlyPlayedJoin");
```

#### 1502. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24628` → after: `L25040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25040) · [Before (L24628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24628)

```diff
-               Date.now() - (null !== HF && void 0 !== HF ? HF : oF) >= 3e5 || vF()(WF, this.recentlyPlayedGames) ? MF.j.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = WF
+               Date.now() - (null !== tV && void 0 !== tV ? tV : pV) >= 3e5 || fV()(IV, this.recentlyPlayedGames) ? rV.l.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = IV
```

#### 1503. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24632` → after: `L25044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25044) · [Before (L24632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24632)

```diff
-                 FF === this && RF.l.Hq("userContextUpdated", FF)
+                 VV === this && eV.j.mZ("userContextUpdated", VV)
```

#### 1504. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24642-L24643` → after: `L25054-L25055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25054-L25055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25054-L25055) · [Before (L24642-L24643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24642-L24643)

```diff
-             buysTrafficCodeWithAppCheck() {
-               return NF.b && this.appTrafficCodeOn && kF.c.supports("appCheck")
+             usesAppCheck() {
+               return XX.d && this.appTrafficCodeOn && mV.appBridge.supports("appCheck")
```

#### 1505. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24665` → after: `L25077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25077) · [Before (L24665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24665)

```diff
-               return this.availableUserContextTypes.some((jF => jF !== KF.c.ANONYMOUS && jF !== FF))
+               return this.availableUserContextTypes.some((XV => XV !== gV.d.ANONYMOUS && XV !== VV))
```

#### 1506. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24668-L24671` → after: `L25080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25080) · [Before (L24668-L24671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24668-L24671)

```diff
-               return null === this.type || this.type === KF.c.ANONYMOUS ? null : this.whamm
-             }
-             mayBuy() {
-               return this.isLoggedIn() && (0, zF.b)(this.availableUserContextTypes)
+               return null === this.type || this.type === gV.d.ANONYMOUS ? null : this.whamm
```

#### 1507. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24720` → after: `L25129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25129) · [Before (L24720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24720)

```diff
-               return (0, yF.w)(this.ranks, this.getPlayerName(), qF.d)
+               return (0, wV.t)(this.ranks, this.getPlayerName(), ZV.c)
```

#### 1508. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24728` → after: `L25137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25137) · [Before (L24728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24728)

```diff
-               return xF.k.showWidgetPopupWhile(FF), (0, Hj.s)(FF),
+               return aV.l.showWidgetPopupWhile(VV), (0, fX.r)(VV),
```

#### 1509. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24734` → after: `L25143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25143) · [Before (L24734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24734)

```diff
-                     Qj(`${Rj.xb}:${(0,uF.C)()}`, performance.now() - jF)
+                     rX(`${UX.xb}:${(0,xV.F)()}`, performance.now() - XV)
```

#### 1510. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24741` → after: `L25150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25150) · [Before (L24741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24741)

```diff
-                 (0, qj.d)(FF) && Nj.getTrafficCode(this, "refetch").catch((() => {}))
+                 (0, kX.g)(VV) && XP.getTrafficCode(this, "refetch").catch((() => {}))
```

#### 1511. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24762` → after: `L25171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25171) · [Before (L24762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24762)

```diff
-           }, null, [], !1, null, [], null, null, [], 0, gF, !1, !1, null);
+           }, null, [], !1, null, [], null, null, [], 0, cV.g, !1, !1, null, !1);
```

#### 1512. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24774-L24775` → after: `L25183-L25184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25183-L25184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25183-L25184) · [Before (L24774-L24775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24774-L24775)

```diff
-             aF.j.firebase().then((jF => null === jF || void 0 === jF ? void 0 : jF.signOut(FF))).catch((FF => {
-               console.error("Failed to sign out of Firebase:", FF), (0, Jj.es)(new Error("Failed to sign out of Firebase"), {
+             zV.l.firebase().then((XV => null === XV || void 0 === XV ? void 0 : XV.signOut(VV))).catch((VV => {
+               console.error("Failed to sign out of Firebase:", VV), (0, YX.WT)(new Error("Failed to sign out of Firebase"), {
```

#### 1513. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24781-L24782` → after: `L25190-L25191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25190-L25191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25190-L25191) · [Before (L24781-L24782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24781-L24782)

```diff
-               [KF.c.GOOGLE]: () => {
-                 tp(KF.c.GOOGLE)
+               [gV.d.GOOGLE]: () => {
+                 jP(gV.d.GOOGLE)
```

#### 1514. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24784` → after: `L25193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25193) · [Before (L24784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24784)

```diff
-               [KF.c.DISCORD]: () => {
+               [gV.d.DISCORD]: () => {
```

#### 1515. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24786` → after: `L25195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25195) · [Before (L24786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24786)

```diff
-                 aF.j.discord().then((FF => {
+                 zV.l.discord().then((VV => {
```

#### 1516. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24790-L24792` → after: `L25199-L25201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25199-L25201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25199-L25201) · [Before (L24790-L24792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24790-L24792)

```diff
-               [KF.c.CRAZY_GAMES]: () => {},
-               [KF.c.APPLE]: () => {
-                 tp(KF.c.APPLE)
+               [gV.d.CRAZY_GAMES]: () => {},
+               [gV.d.APPLE]: () => {
+                 jP(gV.d.APPLE)
```

#### 1517. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24794-L24795` → after: `L25203-L25204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25203-L25204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25203-L25204) · [Before (L24794-L24795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24794-L24795)

```diff
-               [KF.c.MICROSOFT]: () => {
-                 tp(KF.c.MICROSOFT)
+               [gV.d.MICROSOFT]: () => {
+                 jP(gV.d.MICROSOFT)
```

#### 1518. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24797-L24799` → after: `L25206-L25208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25206-L25208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25206-L25208) · [Before (L24797-L24799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24797-L24799)

```diff
-               [KF.c.MSN]: () => {},
-               [KF.c.PLAY_GAMES]: () => {
-                 gp().signOut(KF.c.PLAY_GAMES)
+               [gV.d.MSN]: () => {},
+               [gV.d.PLAY_GAMES]: () => {
+                 LP().signOut(gV.d.PLAY_GAMES)
```

#### 1519. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24801-L24802` → after: `L25210-L25211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25210-L25211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25210-L25211) · [Before (L24801-L24802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24801-L24802)

```diff
-               [KF.c.GAME_CENTER]: () => {
-                 gp().signOut(KF.c.GAME_CENTER)
+               [gV.d.GAME_CENTER]: () => {
+                 LP().signOut(gV.d.GAME_CENTER)
```

#### 1520. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24806-L24810` → after: `L25215-L25219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25215-L25219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25215-L25219) · [Before (L24806-L24810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24806-L24810)

```diff
-               [KF.c.GOOGLE]: "/index/google/login",
-               [KF.c.APPLE]: "/index/apple/login",
-               [KF.c.MICROSOFT]: "/index/microsoft/login",
-               [KF.c.GAME_CENTER]: "/index/game-center/login",
-               [KF.c.PLAY_GAMES]: "/index/play-games/login"
+               [gV.d.GOOGLE]: "/index/google/login",
+               [gV.d.APPLE]: "/index/apple/login",
+               [gV.d.MICROSOFT]: "/index/microsoft/login",
+               [gV.d.GAME_CENTER]: "/index/game-center/login",
+               [gV.d.PLAY_GAMES]: "/index/play-games/login"
```

#### 1521. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24825-L24826` → after: `L25234-L25235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25234-L25235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25234-L25235) · [Before (L24825-L24826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24825-L24826)

```diff
-                   const pF = null !== (FF = this.userContexts.get(this.currentUserContextType)) && void 0 !== FF ? FF : Hp;
-                   pF.prefetchDeferredTrafficCode(), (0, hj.setClientAnalyticsUserContext)(null !== (jF = this.userContexts.get(this.currentUserContextType)) && void 0 !== jF ? jF : null), RF.l.Hq("userContextUpdated", pF), this.isCurrentUserContextUpdating = !1, this.shouldPublis … [truncated]
+                   const PV = null !== (VV = this.userContexts.get(this.currentUserContextType)) && void 0 !== VV ? VV : fP;
+                   PV.prefetchDeferredTrafficCode(), (0, lX.setClientAnalyticsUserContext)(null !== (XV = this.userContexts.get(this.currentUserContextType)) && void 0 !== XV ? XV : null), eV.j.mZ("userContextUpdated", PV), this.isCurrentUserContextUpdating = !1, this.shouldPublis … [truncated]
```

#### 1522. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24836` → after: `L25245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25245) · [Before (L24836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24836)

```diff
-                   return null !== (FF = this.userContexts.get(this.currentUserContextType)) && void 0 !== FF ? FF : null
+                   return null !== (VV = this.userContexts.get(this.currentUserContextType)) && void 0 !== VV ? VV : null
```

#### 1523. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24838` → after: `L25247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25247) · [Before (L24838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24838)

```diff
-                 loadGuest: () => this.getOrCreateUserContext(KF.c.ANONYMOUS, cj.LOGIN),
+                 loadGuest: () => this.getOrCreateUserContext(gV.d.ANONYMOUS, yX.LOGIN),
```

#### 1524. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24843` → after: `L25252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25252) · [Before (L24843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24843)

```diff
-                   const HF = await this.getOrCreateUserContext(KF.c.ANONYMOUS, cj.LOGIN);
+                   const tV = await this.getOrCreateUserContext(gV.d.ANONYMOUS, yX.LOGIN);
```

#### 1525. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24857` → after: `L25266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25266) · [Before (L24857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24857)

```diff
-                   this.userContexts.set(FF.type, FF), this.onFirstUserContext(FF), MF.j.setItem("recentlyPlayedGames", FF.getRecentlyPlayedGames()), this.updateCurrentUserContext(FF.type)
+                   this.userContexts.set(VV.type, VV), this.onFirstUserContext(VV), rV.l.setItem("recentlyPlayedGames", VV.getRecentlyPlayedGames()), this.updateCurrentUserContext(VV.type)
```

#### 1526. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24871` → after: `L25280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25280) · [Before (L24871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24871)

```diff
-               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, RF.l.Hq("userContextIsUpdating"))
+               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, eV.j.mZ("userContextIsUpdating"))
```

#### 1527. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24890` → after: `L25299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25299) · [Before (L24890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24890)

```diff
-               return await this.synchronize((async () => this.currentUserContextType !== KF.c.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Cr … [truncated]
+               return await this.synchronize((async () => this.currentUserContextType !== gV.d.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Cr … [truncated]
```

#### 1528. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24896` → after: `L25305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25305) · [Before (L24896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24896)

```diff
-                 throw console.error(`Failed to set current user context to ${FF}:`, jF.message), pF !== cj.LINK && UF.g.reloadIfScheduled(), this.currentUserContextType === FF ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), jF
+                 throw console.error(`Failed to set current user context to ${VV}:`, XV.message), PV !== yX.LINK && hV.e.reloadIfScheduled(), this.currentUserContextType === VV ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), XV
```

#### 1529. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24906` → after: `L25315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25315) · [Before (L24906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24906)

```diff
-                 null === this.tryGetUserContext(KF.c.ANONYMOUS) && await this.createUserContext(KF.c.ANONYMOUS, cj.LOGIN, !1, !1, !0)
+                 null === this.tryGetUserContext(gV.d.ANONYMOUS) && await this.createUserContext(gV.d.ANONYMOUS, yX.LOGIN, !1, !1, !0)
```

#### 1530. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24911-L24912` → after: `L25320-L25321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25320-L25321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25320-L25321) · [Before (L24911-L24912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24911-L24912)

```diff
-                 (0, SF.e)() === FF && (0, cF.p)();
-                 const jF = this.currentAccountId();
+                 const XV = this.currentAccountId(),
+                   PV = null === XV || XV === VV;
```

#### 1531. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24914-L24915` → after: `L25323-L25324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25323-L25324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25323-L25324) · [Before (L24914-L24915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24914-L24915)

```diff
-                 if (null !== jF && jF !== FF) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (pF = this.userContexts.get(KF.c.ANONYMOUS)) || void 0 === pF ? void 0 : pF.whamm) === FF && this.userContexts. … [truncated]
-                 await this.setCurrentUserContextNow(KF.c.ANONYMOUS, !0, cj.LOGIN, !1), this.userContexts.get(KF.c.ANONYMOUS).hasLogin() && ((0, cF.p)(), await this.setCurrentUserContextNow(KF.c.ANONYMOUS, !0, cj.LOGIN, !1))
+                 if (PV && this.onCurrentUserContextIsUpdating(), (0, JV.d)() === VV && await (0, RV.u)(), !PV) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (tV = this.userContexts.get(gV.d.ANONYMOUS)) | … [truncated]
+                 await this.setCurrentUserContextNow(gV.d.ANONYMOUS, !0, yX.LOGIN, !1), this.userContexts.get(gV.d.ANONYMOUS).hasLogin() && (await (0, RV.u)(), await this.setCurrentUserContextNow(gV.d.ANONYMOUS, !0, yX.LOGIN, !1))
```

#### 1532. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24919-L24920` → after: `L25328-L25329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25328-L25329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25328-L25329) · [Before (L24919-L24920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24919-L24920)

```diff
-               const FF = this.userContexts.get(KF.c.ANONYMOUS);
-               return (null === FF || void 0 === FF ? void 0 : FF.whamm) === (0, SF.e)() && FF.whamm !== this.currentAccountId() && !FF.hasLogin()
+               const VV = this.userContexts.get(gV.d.ANONYMOUS);
+               return (null === VV || void 0 === VV ? void 0 : VV.whamm) === (0, JV.d)() && VV.whamm !== this.currentAccountId() && !VV.hasLogin()
```

#### 1533. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24924` → after: `L25333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25333) · [Before (L24924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24924)

```diff
-               return null !== (FF = null === (jF = this.userContexts.get(this.currentUserContextType)) || void 0 === jF ? void 0 : jF.whamm) && void 0 !== FF ? FF : null
+               return null !== (VV = null === (XV = this.userContexts.get(this.currentUserContextType)) || void 0 === XV ? void 0 : XV.whamm) && void 0 !== VV ? VV : null
```

#### 1534. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24930` → after: `L25339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25339) · [Before (L24930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24930)

```diff
-               null !== jF && (0, CF.e)(jF) && await gp().refresh.refreshIfDue(jF, this.userContexts.get(jF));
+               null !== XV && (0, jV.c)(XV) && await LP().refresh.refreshIfDue(XV, this.userContexts.get(XV));
```

#### 1535. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24933` → after: `L25342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25342) · [Before (L24933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24933)

```diff
-                 if ((0, CF.e)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
+                 if ((0, jV.c)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
```

#### 1536. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24939` → after: `L25348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25348) · [Before (L24939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24939)

```diff
-                   throw console.error("Failed to get current user context:", FF.message), UF.g.reloadIfScheduled(), this.updateCurrentUserContext(null), FF
+                   throw console.error("Failed to get current user context:", VV.message), hV.e.reloadIfScheduled(), this.updateCurrentUserContext(null), VV
```

#### 1537. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24960` → after: `L25369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25369) · [Before (L24960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24960)

```diff
-               return null !== (FF = this.peekCurrentUserContext()) && void 0 !== FF ? FF : pF
+               return null !== (VV = this.peekCurrentUserContext()) && void 0 !== VV ? VV : PV
```

#### 1538. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24967` → after: `L25376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25376) · [Before (L24967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24967)

```diff
-               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (FF = this.userContexts.get(this.currentUserContextType)) && void 0 !== FF ? FF : null
+               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (VV = this.userContexts.get(this.currentUserContextType)) && void 0 !== VV ? VV : null
```

#### 1539. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24972` → after: `L25381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25381) · [Before (L24972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24972)

```diff
-               return null !== (pF = this.tryGetUserContext(FF)) && void 0 !== pF ? pF : await this.createUserContext(FF, jF, HF)
+               return null !== (PV = this.tryGetUserContext(VV)) && void 0 !== PV ? PV : await this.createUserContext(VV, XV, tV)
```

#### 1540. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24976` → after: `L25385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25385) · [Before (L24976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24976)

```diff
-               return jF && !((0, CF.e)(FF) ? jF.isPastHardExpiry() : jF.hasExpired()) ? jF : null
+               return XV && !((0, jV.c)(VV) ? XV.isPastHardExpiry() : XV.hasExpired()) ? XV : null
```

#### 1541. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24982-L24983` → after: `L25391-L25392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25391-L25392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25391-L25392) · [Before (L24982-L24983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24982-L24983)

```diff
-               if (jF === cj.LINK && FF === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${FF}`);
-               if ((0, CF.e)(FF)) throw new Error(`${FF} logs in only through GameAccountLogin`);
+               if (XV === yX.LINK && VV === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${VV}`);
+               if ((0, jV.c)(VV)) throw new Error(`${VV} logs in only through GameAccountLogin`);
```

#### 1542. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24987` → after: `L25396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25396) · [Before (L24987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24987)

```diff
-                       return this.getOrCreateUserContext(KF.c.ANONYMOUS, jF);
+                       return this.getOrCreateUserContext(gV.d.ANONYMOUS, XV);
```

#### 1543. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24992` → after: `L25401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25401) · [Before (L24992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24992)

```diff
-                 tF = FF === KF.c.CRAZY_GAMES;
+                 SV = VV === gV.d.CRAZY_GAMES;
```

#### 1544. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24995-L24999` → after: `L25404-L25408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25404-L25408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25404-L25408) · [Before (L24995-L24999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L24995-L24999)

```diff
-                   case KF.c.ANONYMOUS:
-                     return await Rp(!(0, GF.isDiscordClient)(), oF, NF.b && Nj.hadAccountCodeAtBoot);
-                   case KF.c.GOOGLE:
-                   case KF.c.APPLE:
-                   case KF.c.MICROSOFT: {
+                   case gV.d.ANONYMOUS:
+                     return await UP(!(0, GV.isDiscordClient)(), pV, XX.d && XP.hadAccountCodeAtBoot);
+                   case gV.d.GOOGLE:
+                   case gV.d.APPLE:
+                   case gV.d.MICROSOFT: {
```

#### 1545. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25002` → after: `L25411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25411) · [Before (L25002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25002)

```diff
-                         const pF = await aF.j.firebase();
+                         const PV = await zV.l.firebase();
```

#### 1546. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25020` → after: `L25429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25429) · [Before (L25020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25020)

```diff
-                           return HF ? "auth/popup-closed-by-user" === pF.code || "auth/cancelled-popup-request" === pF.code ? (WF = !1, oF = pF.code, tF = "sign_in_closed") : (oF = (0, sj.u)(pF.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === pF.code ? tF … [truncated]
+                           return tV ? "auth/popup-closed-by-user" === PV.code || "auth/cancelled-popup-request" === PV.code ? (IV = !1, pV = PV.code, SV = "sign_in_closed") : (pV = (0, nX.A)(PV.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === PV.code ? SV … [truncated]
```

#### 1547. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25037` → after: `L25446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25446) · [Before (L25037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25037)

```diff
-                   case KF.c.DISCORD: {
+                   case gV.d.DISCORD: {
```

#### 1548. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25043` → after: `L25452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25452) · [Before (L25043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25043)

```diff
-                         const jF = await aF.j.discordActivity();
+                         const XV = await zV.l.discordActivity();
```

#### 1549. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25060` → after: `L25469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25469) · [Before (L25060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25060)

```diff
-                           return await Ep(`${dF.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
+                           return await hP(`${DV.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
```

#### 1550. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25062` → after: `L25471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25471) · [Before (L25062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25062)

```diff
-                             bloxdClientEnvironment: Zj.b.clientEnvironment,
+                             bloxdClientEnvironment: eX.d.clientEnvironment,
```

#### 1551. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25066` → after: `L25475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25475) · [Before (L25066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25066)

```diff
-                           }, HF.getMetricsCookies()).catch(Mj.j)
+                           }, tV.getMetricsCookies()).catch(aX.i)
```

#### 1552. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25073` → after: `L25482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25482) · [Before (L25073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25073)

```diff
-                             confirmText: (0, nF.p)(oF),
+                             confirmText: (0, BV.q)(pV),
```

#### 1553. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25088` → after: `L25497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25497) · [Before (L25088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25088)

```diff
-                         const jF = await aF.j.discord(),
+                         const XV = await zV.l.discord(),
```

#### 1554. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25091` → after: `L25500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25500) · [Before (L25091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25091)

```diff
-                             if ((0, Mj.g)(FF)) throw new Op(KF.c.DISCORD, Mj.e, {
+                             if ((0, aX.f)(VV)) throw new OP(gV.d.DISCORD, aX.b, {
```

#### 1555. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25108-L25109` → after: `L25517-L25518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25517-L25518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25517-L25518) · [Before (L25108-L25109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25108-L25109)

```diff
-                             jF = (0, Mj.g)(WF);
-                           throw new Op(KF.c.DISCORD, jF ? Mj.e : null !== (vF = null === WF || void 0 === WF ? void 0 : WF.error) && void 0 !== vF ? vF : null === WF || void 0 === WF ? void 0 : WF.message, {
+                             XV = (0, aX.f)(IV);
+                           throw new OP(gV.d.DISCORD, XV ? aX.b : null !== (fV = null === IV || void 0 === IV ? void 0 : IV.error) && void 0 !== fV ? fV : null === IV || void 0 === IV ? void 0 : IV.message, {
```

#### 1556. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25124` → after: `L25533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25533) · [Before (L25124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25124)

```diff
-                       if (!FF) throw new Op(KF.c.DISCORD, "No Discord token");
+                       if (!VV) throw new OP(gV.d.DISCORD, "No Discord token");
```

#### 1557. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25127` → after: `L25536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25536) · [Before (L25127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25127)

```diff
-                         vF = (await aF.j.discordActivity()).getInstanceId()
+                         fV = (await zV.l.discordActivity()).getInstanceId()
```

#### 1558. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25153` → after: `L25562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25562) · [Before (L25153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25153)

```diff
-                       } = await Ep(`${dF.clientSideServerUrls.indexUrl}/index/discord/login`, {
+                       } = await hP(`${DV.clientSideServerUrls.indexUrl}/index/discord/login`, {
```

#### 1559. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25160-L25162` → after: `L25569-L25571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25569-L25571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25569-L25571) · [Before (L25160-L25162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25160-L25162)

```diff
-                         onFailedAttempt: Mj.n
-                       }, tF, Jp()).catch((FF => (console.error("Bad response from the server when trying to login with Discord:", FF), zF = FF instanceof WF.e && 401 === FF.httpCode, {
-                         error: (0, Mj.g)(FF) ? Mj.e : (0, Ij.s)(FF, "An error occurred when logging in with Discord! Please report on discord what steps you took to get this error message.")
+                         onFailedAttempt: aX.l
+                       }, SV, YP()).catch((VV => (FP(gV.d.DISCORD, VV, XV, tV), console.error("Bad response from the server when trying to login with Discord:", VV), jV = VV instanceof IV.e && 401 === VV.httpCode, {
+                         error: (0, aX.f)(VV) ? aX.b : (0, dX.r)(VV, "An error occurred when logging in with Discord! Please report on discord what steps you took to get this error message.")
```

#### 1560. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25164` → after: `L25573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25573) · [Before (L25164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25164)

```diff
-                       if (RF) throw new Op(KF.c.DISCORD, RF, {
+                       if (sV) throw new OP(gV.d.DISCORD, sV, {
```

#### 1561. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25170` → after: `L25579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25579) · [Before (L25170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25170)

```diff
-                         const jF = await aF.j.discordActivity();
+                         const XV = await zV.l.discordActivity();
```

#### 1562. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25173-L25174` → after: `L25582-L25583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25582-L25583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25582-L25583) · [Before (L25173-L25174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25173-L25174)

```diff
-                         if (pF instanceof Error) throw new Op(KF.c.DISCORD, `Discord authentication failed: ${pF.message}`);
-                         if (!1 === pF) throw new Op(KF.c.DISCORD, "Discord authentication failed for some unknown reason");
+                         if (PV instanceof Error) throw new OP(gV.d.DISCORD, `Discord authentication failed: ${PV.message}`);
+                         if (!1 === PV) throw new OP(gV.d.DISCORD, "Discord authentication failed for some unknown reason");
```

#### 1563. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25178-L25180` → after: `L25587-L25589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25587-L25589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25587-L25589) · [Before (L25178-L25180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25178-L25180)

```diff
-                       console.log("Successfully logged in with Discord!"), (0, GF.isDiscordClient)() && PF.e.holdWebGpuForAccountLoss(TF);
-                       return tF["3PSIDMCPP"] = yF, (0, Uj.d)(JF, !0 === XF), new pp(KF.c.DISCORD, {
-                         authProvider: KF.e.DISCORD,
+                       console.log("Successfully logged in with Discord!"), (0, GV.isDiscordClient)() && VX.b.holdWebGpuForAccountLoss(dV);
+                       return SV["3PSIDMCPP"] = nV, (0, JX.e)(eV, !0 === OV), new pP(gV.d.DISCORD, {
+                         authProvider: gV.g.DISCORD,
```

#### 1564. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25182` → after: `L25591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25591) · [Before (L25182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25182)

```diff
-                       }, qF, iF, lF, tF, JF, sF, !(0, GF.isDiscordClient)(), DF, null !== bF && void 0 !== bF ? bF : [], null !== OF && void 0 !== OF ? OF : null, null !== mF && void 0 !== mF ? mF : null, null !== IF && void 0 !== IF ? IF : [], null !== MF && void 0 !== MF ? MF : … [truncated]
+                       }, bV, kV, LV, SV, eV, TV, !(0, GV.isDiscordClient)(), YV, null !== CV && void 0 !== CV ? CV : [], null !== lV && void 0 !== lV ? lV : null, null !== KV && void 0 !== KV ? KV : null, null !== rV && void 0 !== rV ? rV : [], null !== WV && void 0 !== WV ? WV : … [truncated]
```

#### 1565. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25185-L25187` → after: `L25594-L25596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25594-L25596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25594-L25596) · [Before (L25185-L25187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25185-L25187)

```diff
-                   case KF.c.CRAZY_GAMES: {
-                     const FF = await aF.j.crazyGames();
-                     if (null === FF) throw (0, Tj.k)();
+                   case gV.d.CRAZY_GAMES: {
+                     const VV = await zV.l.crazyGames();
+                     if (null === VV) throw (0, iX.i)();
```

#### 1566. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25191-L25192` → after: `L25600-L25601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25600-L25601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25600-L25601) · [Before (L25191-L25192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25191-L25192)

```diff
-                       if (!FF) throw new Op(KF.c.CRAZY_GAMES, "No CrazyGames token");
-                       return await Mp(KF.c.CRAZY_GAMES, "/index/crazy-games/context", {
+                       if (!VV) throw new OP(gV.d.CRAZY_GAMES, "No CrazyGames token");
+                       return await iP(gV.d.CRAZY_GAMES, "/index/crazy-games/context", {
```

#### 1567. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25195` → after: `L25604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25604) · [Before (L25195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25195)

```diff
-                     }(pF, oF), tF = WF.includes(KF.c.ANONYMOUS), zF = oF.availableUserContextTypes.includes(KF.c.CRAZY_GAMES), CF = HF ? null === (0, cF.e)() : cF.i;
+                     }(PV, pV), SV = IV.includes(gV.d.ANONYMOUS), jV = pV.availableUserContextTypes.includes(gV.d.CRAZY_GAMES), ZV = tV ? null === (0, RV.g)() : await RV.m;
```

#### 1568. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25197` → after: `L25606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25606) · [Before (L25197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25197)

```diff
-                     if (CF ? (console.log("CrazyGames user type: first time"), qF = !0) : tF || zF ? (console.log("CrazyGames user type: automatic tie required"), qF = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), qF = await FF.doesUserWant … [truncated]
+                     if (ZV ? (console.log("CrazyGames user type: first time"), cV = !0) : SV || jV ? (console.log("CrazyGames user type: automatic tie required"), cV = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), cV = await VV.doesUserWant … [truncated]
```

#### 1569. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25202-L25203` → after: `L25611-L25612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25611-L25612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25611-L25612) · [Before (L25202-L25203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25202-L25203)

```diff
-                       if (!FF) throw new Op(KF.c.CRAZY_GAMES, "No CrazyGames token");
-                       return await Tp(KF.c.CRAZY_GAMES, "/index/crazy-games/login", {
+                       if (!VV) throw new OP(gV.d.CRAZY_GAMES, "No CrazyGames token");
+                       return await zP(gV.d.CRAZY_GAMES, "/index/crazy-games/login", {
```

#### 1570. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25210` → after: `L25619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25619) · [Before (L25210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25210)

```diff
-                   case KF.c.MSN: {
+                   case gV.d.MSN: {
```

#### 1571. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25214-L25215` → after: `L25623-L25624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25623-L25624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25623-L25624) · [Before (L25214-L25215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25214-L25215)

```diff
-                     }, WF = (await Mp(KF.c.MSN, "/index/msn/context", oF, HF)).includes(KF.c.ANONYMOUS);
-                     return await Tp(KF.c.MSN, "/index/msn/login", {
+                     }, IV = (await iP(gV.d.MSN, "/index/msn/context", pV, tV)).includes(gV.d.ANONYMOUS);
+                     return await zP(gV.d.MSN, "/index/msn/login", {
```

#### 1572. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25217` → after: `L25626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25626) · [Before (L25217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25217)

```diff
-                       preferMsnName: cF.i && !WF,
+                       preferMsnName: await RV.m && !IV,
```

#### 1573. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25222` → after: `L25631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25631) · [Before (L25222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25222)

```diff
-                     throw new Error(`Unknown user context type: ${FF}`)
+                     throw new Error(`Unknown user context type: ${VV}`)
```

#### 1574. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25226-L25227` → after: `L25635-L25636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25635-L25636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25635-L25636) · [Before (L25226-L25227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25226-L25227)

```diff
-               })).then((jF => (this.userContexts.set(FF, jF), MF.j.setItem("recentlyPlayedGames", jF.getRecentlyPlayedGames()), this.onFirstUserContext(jF), jF))).catch((jF => {
-                 throw this.userContexts.delete(FF), new Error(`Failed to create ${FF} user context: ${jF.message}`, {
+               })).then((XV => (this.userContexts.set(VV, XV), rV.l.setItem("recentlyPlayedGames", XV.getRecentlyPlayedGames()), this.onFirstUserContext(XV), XV))).catch((XV => {
+                 throw this.userContexts.delete(VV), new Error(`Failed to create ${VV} user context: ${XV.message}`, {
```

#### 1575. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25235` → after: `L25644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25644) · [Before (L25235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25235)

```diff
-             return Cp ??= new Aj((FF => qp.runLoginJob(FF)), kF.c, mj.b), Cp
+             return bP ??= new GX((VV => kP.runLoginJob(VV)), mV.appBridge, WX.b), bP
```

#### 1576. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25240-L25241` → after: `L25649-L25650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25649-L25650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25649-L25650) · [Before (L25240-L25241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25240-L25241)

```diff
-             const FF = RF.l.subscribe("userContextUpdated", (jF => {
-               null !== jF.type && (RF.l.unsubscribe(FF), console.log(`Boot login: ${jF.type}, set ${Math.round(performance.now())} ms after page start`))
+             const VV = eV.j.subscribe("userContextUpdated", (XV => {
+               null !== XV.type && (eV.j.unsubscribe(VV), console.log(`Boot login: ${XV.type}, set ${Math.round(performance.now())} ms after page start`))
```

#### 1577. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25246-L25247` → after: `L25655-L25656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25655-L25656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25655-L25656) · [Before (L25246-L25247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25246-L25247)

```diff
-               if (null !== rF || FF || (0, wF.isMobileApp)() || (0, GF.isDiscordClient)() || !(0, LF.o)()) return;
-               const jF = (0, SF.h)((0, SF.i)());
+               if (null !== HV || VV || (0, NV.isMobileApp)() || (0, GV.isDiscordClient)() || !(0, dV.l)()) return;
+               const XV = (0, RV.i)((0, RV.p)());
```

#### 1578. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25253` → after: `L25662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25662) · [Before (L25253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25253)

```diff
-                   token: xF.k.whenTurnstileLoaded().then((() => xF.k.getTurnstileToken(jF, "boot", pF.signal))).then((FF => (HF.issuedAt = Date.now(), FF))),
+                   token: aV.l.whenTurnstileLoaded().then((() => aV.l.getTurnstileToken(XV, "boot", PV.signal))).then((VV => (tV.issuedAt = Date.now(), VV))),
```

#### 1579. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25258-L25259` → after: `L25667-L25668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25667-L25668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25667-L25668) · [Before (L25258-L25259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25258-L25259)

```diff
-                 HF.timedOut = (0, xF.d)(FF)
-               })), (0, uF.d)("a"), rF = HF
+                 tV.timedOut = (0, aV.f)(VV)
+               })), (0, xV.f)("a"), HV = tV
```

#### 1580. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25266-L25270` → after: `L25675-L25679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25675-L25679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25675-L25679) · [Before (L25266-L25270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25266-L25270)

```diff
-               WF = await aF.j.firebase();
-             null !== (null !== (FF = await (null === WF || void 0 === WF ? void 0 : WF.getCurrentUser(KF.c.GOOGLE))) && void 0 !== FF ? FF : null) && vF.push(KF.c.GOOGLE);
-             null !== (null !== (jF = await (null === WF || void 0 === WF ? void 0 : WF.getCurrentUser(KF.c.APPLE))) && void 0 !== jF ? jF : null) && vF.push(KF.c.APPLE);
-             null !== (null !== (pF = await (null === WF || void 0 === WF ? void 0 : WF.getCurrentUser(KF.c.MICROSOFT))) && void 0 !== pF ? pF : null) && vF.push(KF.c.MICROSOFT);
-             const tF = await aF.j.crazyGames();
+               IV = await zV.l.firebase();
+             null !== (null !== (VV = await (null === IV || void 0 === IV ? void 0 : IV.getCurrentUser(gV.d.GOOGLE))) && void 0 !== VV ? VV : null) && fV.push(gV.d.GOOGLE);
+             null !== (null !== (XV = await (null === IV || void 0 === IV ? void 0 : IV.getCurrentUser(gV.d.APPLE))) && void 0 !== XV ? XV : null) && fV.push(gV.d.APPLE);
+             null !== (null !== (PV = await (null === IV || void 0 === IV ? void 0 : IV.getCurrentUser(gV.d.MICROSOFT))) && void 0 !== PV ? PV : null) && fV.push(gV.d.MICROSOFT);
+             const SV = await zV.l.crazyGames();
```

#### 1581. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25272-L25275` → after: `L25681-L25684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25681-L25684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25681-L25684) · [Before (L25272-L25275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25272-L25275)

```diff
-             null !== (null !== (HF = await (null === tF || void 0 === tF ? void 0 : tF.getCurrentUser().catch((FF => (console.error("Failed to get the current CrazyGames user:", FF), null))))) && void 0 !== HF ? HF : null) && vF.push(KF.c.CRAZY_GAMES);
-             const zF = await aF.j.discordActivity();
-             if (null !== zF) vF.push(KF.c.DISCORD), qp.getCurrentUserContext().then((FF => {
-               if (FF.type !== KF.c.DISCORD) throw new Error(`Current user context is ${FF.type} not ${KF.c.DISCORD} in the Discord client`)
+             null !== (null !== (tV = await (null === SV || void 0 === SV ? void 0 : SV.getCurrentUser().catch((VV => (console.error("Failed to get the current CrazyGames user:", VV), null))))) && void 0 !== tV ? tV : null) && fV.push(gV.d.CRAZY_GAMES);
+             const jV = await zV.l.discordActivity();
+             if (null !== jV) fV.push(gV.d.DISCORD), kP.getCurrentUserContext().then((VV => {
+               if (VV.type !== gV.d.DISCORD) throw new Error(`Current user context is ${VV.type} not ${gV.d.DISCORD} in the Discord client`)
```

#### 1582. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25277` → after: `L25686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25686) · [Before (L25277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25277)

```diff
-               FF && RF.l.Hq("discordContextUpdated", FF)
+               VV && eV.j.mZ("discordContextUpdated", VV)
```

#### 1583. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25282` → after: `L25691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25691) · [Before (L25282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25282)

```diff
-               (await aF.j.discord()).hasCurrentUser() && vF.push(KF.c.DISCORD)
+               (await zV.l.discord()).hasCurrentUser() && fV.push(gV.d.DISCORD)
```

#### 1584. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L25284-L25286` → after: `L25693-L25695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R25693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L25693-L25695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/main.js#L25693-L25695) · [Before (L25284-L25286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/main.js#L25284-L25286)

```diff
-             const CF = await aF.j.msn();
-             null !== (null !== (oF = await (null === CF || void 0 === CF ? void 0 : CF.getSignedInUser())) && void 0 !== oF ? oF : null) && vF.push(KF.c.MSN);
-             ip && (0 === vF.length && await kF.c.ready, yj.b.markHomepageLoadEnd());
+             const ZV = await zV.l.msn();
+             null !== (null !== (pV = await (null === ZV || void 0 === ZV ? void 0 : ZV.getSignedInUser())) && void 0 !== pV ? pV : null) && fV.push(gV.d.MSN);
+             TP && (0 === fV.length && await mV.appBridge.ready, sX.d.markHomepageLoadEnd());
```
