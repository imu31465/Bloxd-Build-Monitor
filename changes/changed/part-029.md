# Changed — Bundle Modifications Report (Part 029 / 106)

- **Updated at**: `2026-12-15T01:35 JST`
- **Part**: `29 / 106` (**318** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 028](part-028.md) · [Part 030 →](part-030.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/175.js` (li2brt.08939313 → wzxp2c.0107583b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/175.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff)

#### 5. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L10-L23` → after: `L220-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L220-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/175.js#L220-L237) · [Before (L10-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/175.js#L10-L23)

```diff
-       f_: () => yT,
-       VZ: () => rT,
-       default: () => JT,
-       k_: () => xT,
-       U_: () => YT,
-       initSync: () => vT,
-       sw: () => GT,
-       uZ: () => oT,
-       l_: () => VT,
-       b_: () => hT,
-       Fq: () => mT,
-       L_: () => WT,
-       eZ: () => BT,
-       E_: () => FT
+       forgetOwnShaderPack: () => vp,
+       forgetShaderPackActiveHint: () => mp,
+       isOtherApiVersion: () => kp,
+       isShaderPackActive: () => Jp,
+       loadOwnShaderPack: () => Vp,
+       pageShaderPackValidationVersion: () => Mp,
+       reconcileStoredShaderPackHint: () => Xp,
+       removeShaderPack: () => yp,
+       removeShaderPackIf: () => sp,
+       replaceShaderPack: () => Rp,
+       restoreOwnShaderPack: () => dp,
+       saveShaderPack: () => Up,
+       saveShaderPackIfNone: () => Sp,
+       shaderPackNeedsCheck: () => np,
+       storedPackOutcome: () => Lp,
+       storedShaderPackFiles: () => qp,
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L25-L44` → after: `L239-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L239-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/175.js#L239-L256) · [Before (L25-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/175.js#L25-L44)

```diff
-     class yT {
-       static __wrap(TT) {
-         const wT = Object.create(yT.prototype);
-         return wT.__wbg_ptr = TT, ST.register(wT, wT.__wbg_ptr, wT), wT
-       }
-       __destroy_into_raw() {
-         const TT = this.__wbg_ptr;
-         return this.__wbg_ptr = 0, ST.unregister(this), TT
-       }
-       free() {
-         const TT = this.__destroy_into_raw();
-         aT.AOsu(TT, 0)
-       }
-       get i_() {
-         let TT, wT;
-         try {
- ... (4 more removed lines; see GitHub link above)
+     var Zp = gp(5610),
+       Tp = gp(5607),
+       zp = gp(33),
+       Op = gp(5583),
+       Dp = gp(1150),
+       ap = gp(5626),
+       Bp = gp(5617),
+       Ip = gp(5635);
+     const lp = "shaderPackOwn";
+     let bp = null;
+ 
+     function jp(pp, op, gp) {
+       return {
+         manifest: pp.manifest,
+         files: (0, Zp.C)(pp.files),
+         validation: op,
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L47-L131` → after: `L259-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L259-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/175.js#L259-L297) · [Before (L47-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/175.js#L47-L131)

```diff
-       get features() {
-         const TT = aT.gztH(this.__wbg_ptr);
-         var wT = DT(TT[0], TT[1]);
-         return aT.mwki(TT[0], 4 * TT[1], 4), wT
-       }
-       get hooks() {
-         const TT = aT.Vcvz(this.__wbg_ptr);
-         var wT = MT(TT[0], TT[1]).slice();
-         return aT.mwki(TT[0], 1 * TT[1], 1), wT
-       }
-       mapValidationMessage(TT, wT, NT, dT, yT) {
-         let rT, xT;
-         try {
-           const oT = aT.hrP6(this.__wbg_ptr, TT, wT, NT, AT(dT), AT(yT));
-           var YT = oT[0],
-             GT = oT[1];
- ... (69 more removed lines; see GitHub link above)
+     }
+ 
+     function qp(pp) {
+       return Object.keys(pp.files).map((op => ({
+         path: op,
+         source: pp.files[op]
+       })))
+     }
+     let Cp = Promise.resolve();
+ 
+     function ip(pp) {
+       const op = Cp.then(pp);
+       return Cp = op.catch((() => {})), op
+     }
+ 
+     function Up(pp, op) {
+ ... (23 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L135-L137` → after: `L301-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L301-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/175.js#L301-L318) · [Before (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/175.js#L135-L137)

```diff
-       const TT = aT.CheP();
-       var wT = DT(TT[0], TT[1]);
-       return aT.mwki(TT[0], 4 * TT[1], 4), wT
+       return ip((async () => {
+         await zp.h.removeItem(lp)
+       }))
+     }
+ 
+     function Sp(pp, op) {
+       return ip((async () => null === await (0, Bp.c)(!0) && Fp(pp, op)))
+     }
+ 
+     function Rp(pp, op, gp) {
+       return ip((async () => JSON.stringify(await (0, Bp.c)()) === JSON.stringify(pp) && (null === op ? (await Ap(), !0) : Fp(op, gp))))
+     }
+     async function Fp(pp, op) {
+       const gp = await zp.h.setItem(Bp.b, pp);
+       return gp && Wp(pp, op), gp
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L141-L143` → after: `L322-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L322-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/175.js#L322-L386) · [Before (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/175.js#L141-L143)

```diff
-       const TT = aT.Zq3V();
-       var wT = DT(TT[0], TT[1]);
-       return aT.mwki(TT[0], 4 * TT[1], 4), wT
+       return ip(Ap)
+     }
+ 
+     function sp(pp) {
+       return ip((async () => {
+         const op = await (0, Bp.c)(!0);
+         return !(null === op || !pp(op)) && (await Ap(), !0)
+       }))
+     }
+ 
+     function Jp(pp, op) {
+       return "active" === Lp(pp, op).kind
+     }
+ 
+     function Lp(pp, op) {
+       var gp;
+ ... (49 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L147-L766` → after: `L390-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L390-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/175.js#L390-L396) · [Before (L147-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/175.js#L147-L766)

```diff
-       aT.FxcC()
-     }
- 
-     function oT(TT, wT, NT, dT, yT) {
-       let rT, xT;
-       try {
-         const oT = iT(TT, aT.knaG),
-           VT = pT,
-           hT = ET(wT, aT.knaG),
-           mT = pT,
-           WT = iT(NT, aT.knaG),
-           BT = pT,
-           FT = ET(dT, aT.knaG),
-           RT = pT,
-           ST = function(TT, wT) {
-             const NT = wT(1 * TT.length, 1) >>> 0;
- ... (604 more removed lines; see GitHub link above)
+       return ip((async () => {
+         (0, Dp.f)(null)
+       }))
+     }
+ 
+     function Wp(pp, op) {
+       null !== pp && Jp(pp, op) && !(0, ap.shaderPackPresetTestStopsForcing)(pp) ? (0, Dp.f)(null !== (0, Op.g)(pp) ? "builtIn" : "active") : (0, Dp.f)(null)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/176.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/176.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L2)

```diff
- export const ids = [176, 259];
+ export const ids = [176];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L4)

```diff
-   37134: (TT, wT, NT) => {
+   9287: (pp, op, gp) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => rT,
-       reportCappedWasmFailure: () => GT,
-       reportUncappedWasmFailure: () => YT,
-       reportWasmCrash: () => yT,
-       reportWasmFailure: () => xT
+       loadPageShaderPackCompiler: () => io
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L12-L15` → after: `L8-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L8-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L8-L111) · [Before (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L12-L15)

```diff
-     var dT = NT(2279);
- 
-     function yT(TT) {
-       (0, dT.reportClientError)("wasm_load", TT.message, TT.code)
+     var Zp = {};
+     gp.r(Zp), gp.d(Zp, {
+       oN: () => Tp,
+       FW: () => zp,
+       default: () => Ep,
+       zN: () => Op,
+       lN: () => Dp,
+       initSync: () => Qp,
+       Do: () => ap,
+       wW: () => Bp,
+       qN: () => Ip,
+       dN: () => lp,
+       dL: () => bp,
+       yN: () => jp,
+       eW: () => qp,
+       kN: () => Cp
+ ... (88 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L19-L22` → after: `L114-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L114-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L114-L131) · [Before (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L19-L22)

```diff
-     function xT(TT, wT, NT, yT) {
-       (0, dT.reportClientError)(TT, wT, NT, !1, dT.MAX_ERRORS_PER_VISIT, {
-         context: yT
-       })
+     function zp(pp, op, gp, Zp, zp, Op, Dp) {
+       const ap = np(pp, Hp.wzp2),
+         Bp = Yp,
+         Ip = np(op, Hp.wzp2),
+         lp = Yp,
+         bp = np(gp, Hp.wzp2),
+         jp = Yp,
+         qp = Mp(Zp, Hp.wzp2),
+         Cp = Yp,
+         ip = np(zp, Hp.wzp2),
+         Up = Yp,
+         rp = np(Op, Hp.wzp2),
+         dp = Yp,
+         Vp = np(Dp, Hp.wzp2),
+         vp = Yp,
+         Sp = Hp.cPBY(ap, Bp, Ip, lp, bp, jp, qp, Cp, ip, Up, rp, dp, Vp, vp);
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L25-L28` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L134-L137) · [Before (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L25-L28)

```diff
-     function YT(TT, wT, NT, yT) {
-       (0, dT.reportClientError)(TT, wT, NT, !1, 1 / 0, {
-         context: yT
-       })
+     function Op() {
+       const pp = Hp.ZGC0();
+       var op = dp(pp[0], pp[1]);
+       return Hp.XwSw(pp[0], 4 * pp[1], 4), op
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L31-L34` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L140-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L140-L143) · [Before (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L31-L34)

```diff
-     function GT(TT, wT, NT, yT) {
-       (0, dT.reportClientError)(TT, wT, NT, !1, rT, {
-         context: yT
-       })
+     function Dp() {
+       const pp = Hp.rVla();
+       var op = dp(pp[0], pp[1]);
+       return Hp.XwSw(pp[0], 4 * pp[1], 4), op
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L47` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L147) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L47)

```diff
-       return xT()('(()=>{var TT={d:(wT,NT)=>{for(var dT in NT)TT.o(NT,dT)&&!TT.o(wT,dT)&&Object.defineProperty(wT,dT,{enumerable:!0,get:NT[dT]})},o:(TT,wT)=>Object.prototype.hasOwnProperty.call(TT,wT),r:TT=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(T … [truncated]
+       Hp.pRnX()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L54-L61` → after: `L150-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L150-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L150-L173) · [Before (L54-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L54-L61)

```diff
-     function mT() {
-       return hT ??= (async () => (0, oT.d)((() => (0, GT.I)(new URL(new URL(new NT.U(NT(39563)).href, globalThis.location?.href).href), (0, VT.b)("bloxd_wasm_textures", "optional")))))().catch((TT => {
-         throw function(TT, wT) {
-           return new Error(`${TT}: ${wT instanceof Error?`${wT.name}: ${wT.message}`:String(wT)}`, {
-             cause: wT
-           })
-         }((0, GT.O)(TT), TT)
-       })), hT
+     function Bp(pp, op, gp, Zp, Tp) {
+       let zp, Op;
+       try {
+         const Bp = np(pp, Hp.wzp2),
+           Ip = Yp,
+           lp = Mp(op, Hp.wzp2),
+           bp = Yp,
+           jp = np(gp, Hp.wzp2),
+           qp = Yp,
+           Cp = Mp(Zp, Hp.wzp2),
+           ip = Yp,
+           Up = function(pp, op) {
+             const gp = op(1 * pp.length, 1) >>> 0;
+             return sp().set(pp, gp / 1), Yp = pp.length, gp
+           }(Tp, Hp.wzp2),
+           rp = Yp,
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L69` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L177-L183) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L69)

```diff
-       return "undefined" === typeof WebAssembly
+       let pp, op;
+       try {
+         const gp = Hp.sWlx();
+         return pp = gp[0], op = gp[1], Rp(gp[0], gp[1])
+       } finally {
+         Hp.XwSw(pp, op, 1)
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L76` → after: `L187-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L187-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L187-L196) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L76)

```diff
-       return "" === TT ? [] : TT.split("\0")
+       let op, gp;
+       try {
+         const zp = Hp.hIlO(pp);
+         var Zp = zp[0],
+           Tp = zp[1];
+         if (zp[3]) throw Zp = 0, Tp = 0, Xp(zp[2]);
+         return op = Zp, gp = Tp, Rp(Zp, Tp)
+       } finally {
+         Hp.XwSw(op, gp, 1)
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L79-L81` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L199-L200) · [Before (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L79-L81)

```diff
-     function MT(TT) {
-       if ("" !== TT)
-         for (const wT of TT.split("\n")) console.error(wT)
+     function bp() {
+       return Hp.EUrQ() >>> 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L84-L129` → after: `L203-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L203-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L203-L210) · [Before (L84-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L84-L129)

```diff
-     function uT(TT, wT) {
-       return async function(TT, wT) {
-         const NT = Object.keys(TT),
-           dT = [],
-           yT = new Map,
-           rT = new Uint32Array(NT.length);
-         for (const [xT, YT] of NT.entries()) {
-           const {
-             url: wT
-           } = TT[YT];
-           yT.has(wT) || (yT.set(wT, dT.length), dT.push(wT)), rT[xT] = yT.get(wT)
-         }
-         return {
-           sources: await wT(dT),
-           names: NT.join("\0"),
-           sourceOfName: rT
- ... (30 more removed lines; see GitHub link above)
+     function jp() {
+       let pp, op;
+       try {
+         const gp = Hp.xAw9();
+         return pp = gp[0], op = gp[1], Rp(gp[0], gp[1])
+       } finally {
+         Hp.XwSw(pp, op, 1)
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L133-L134` → after: `L214-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L214-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L214-L227) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L133-L134)

```diff
-       const NT = RT.u.from(TT, wT ? RT.q.Optional : RT.q.Error);
-       return NT.code !== RT.q.Fetch && NT.code !== RT.q.Error && (0, BT.i)(NT.message), NT
+       let gp, Zp;
+       try {
+         const Op = np(pp, Hp.wzp2),
+           Dp = Yp,
+           ap = Mp(op, Hp.wzp2),
+           Bp = Yp,
+           Ip = Hp.gp1A(Op, Dp, ap, Bp);
+         var Tp = Ip[0],
+           zp = Ip[1];
+         if (Ip[3]) throw Tp = 0, zp = 0, Xp(Ip[2]);
+         return gp = Tp, Zp = zp, Rp(Tp, zp)
+       } finally {
+         Hp.XwSw(gp, Zp, 1)
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L138-L144` → after: `L231-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L231-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L231-L239) · [Before (L138-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L138-L144)

```diff
-       return TT.message ? new Error(`the texture worker failed: ${TT.message}`) : new RT.u(RT.q.Load, "the texture worker failed to start")
-     }
-     class XT {
-       constructor(TT) {
-         this.worker = TT, this.failure = void 0, this.abandonStep = null, TT.addEventListener("error", (TT => {
-           TT.preventDefault(), this.failure ??= kT(TT)
-         }))
+       let op, gp;
+       try {
+         const zp = Hp.QKwD(rp(pp));
+         var Zp = zp[0],
+           Tp = zp[1];
+         if (zp[3]) throw Zp = 0, Tp = 0, Xp(zp[2]);
+         return op = Zp, gp = Tp, Rp(Zp, Tp)
+       } finally {
+         Hp.XwSw(op, gp, 1)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L146-L185` → after: `L241-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L241-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L241-L268) · [Before (L146-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L146-L185)

```diff
-       static async generateRequired(TT, wT, NT, rT) {
-         let xT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : RT.e,
-           GT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         const oT = function() {
-           if (FT()) return "this browser has no WebAssembly";
-           const TT = (0, WT.s)();
-           return "compile" === TT || "instantiate" === TT ? `the core wasm didn't load here (${(0,WT.h)()})` : null
-         }();
-         if (null !== oT) throw fT(new RT.u(RT.q.Load, oT), !1);
-         let VT;
-         const hT = new AbortController;
-         try {
-           VT = new XT(function() {
-             try {
-               return new YT
-             } catch (TT) {
- ... (24 more removed lines; see GitHub link above)
+     }
+ 
+     function ip() {
+       return {
+         __proto__: null,
+         vqLT: {
+           __proto__: null,
+           kt14: function(pp, op) {
+             return rp(Error(Rp(pp, op)))
+           },
+           Bqte: function(pp) {
+             return null === Jp(pp)
+           },
+           iSZB: function(pp) {
+             return "string" === typeof Jp(pp)
+           },
+ ... (12 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L187-L204` → after: `L270-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L270-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L270-L273) · [Before (L187-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L187-L204)

```diff
-                 for (const WT in TT) {
-                   const wT = TT[WT];
-                   xT.push(rT(WT));
-                   const NT = (wT.transTex ? 1 : 0) | (wT.Rm ? 2 : 0) | (wT.particlesIgnoreBlack ? 4 : 0),
-                     dT = "string" === typeof wT.itemTexture ? rT(wT.itemTexture) : 4294967295,
-                     yT = `${NT},${dT}`,
-                     hT = wT.textureInfo,
-                     mT = GT.get(hT);
-                   if ((null === mT || void 0 === mT ? void 0 : mT.fields) !== yT)
-                     if (GT.set(hT, {
-                         entry: VT++,
-                         fields: yT
-                       }), xT.push(1, NT, dT), "string" === typeof hT) xT.push(1, rT(hT));
-                     else if (Array.isArray(hT)) {
-                     xT.push(3, hT.length);
-                     for (const TT of hT) "string" === typeof TT ? xT.push(0, rT(TT)) : "number" === typeof TT ? (xT.push(2, YT.length), YT.push(TT)) : (xT.push(1), oT(TT, WT))
- ... (2 more removed lines; see GitHub link above)
+                 for (; Op < Zp; Op++) {
+                   const op = pp.charCodeAt(Op);
+                   if (op > 127) break;
+                   zp[Tp + Op] = op
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L206-L214` → after: `L275-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L275-L278) · [Before (L206-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L206-L214)

```diff
-                 const hT = [];
-                 for (const WT in wT) hT.push(rT(WT), wT[WT]);
-                 const mT = new Uint32Array(NT.map(rT));
-                 return {
-                   strings: dT.join("\0"),
-                   blocks: new Uint32Array(xT),
-                   numbers: new Float64Array(YT),
-                   index: new Uint32Array(hT),
-                   armour: mT
+                 if (Op !== Zp) {
+                   0 !== Op && (pp = pp.slice(Op)), Tp = gp(Tp, Zp, Zp = Op + 3 * pp.length, 1) >>> 0;
+                   const op = sp().subarray(Tp + Op, Tp + Zp);
+                   Op += Gp.encodeInto(pp, op).written, Tp = gp(Tp, Zp, Op, 1) >>> 0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L216-L255` → after: `L280-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L280-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L280-L301) · [Before (L216-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L216-L255)

```diff
-               }(TT, wT, dT.e.map(yT.f));
-               return {
-                 inputs: rT,
-                 sources: await uT(NT, hT.signal)
-               }
-             })(),
-             [BT, {
-               inputs: FT,
-               sources: AT
-             }] = await Promise.all([oT, WT]),
-             DT = [FT.blocks.buffer, FT.numbers.buffer, FT.index.buffer, FT.armour.buffer, AT.sourceOfName.buffer];
-           for (const TT of AT.sources) DT.push(TT.buffer);
-           const fT = [],
-             {
-               assets: kT,
-               layerCap: UT,
- ... (24 more removed lines; see GitHub link above)
+                 return Yp = Op, Tp
+               }(Zp, Hp.wzp2, Hp.X4AV),
+               Op = Yp;
+             Sp().setInt32(pp + 4, Op, !0), Sp().setInt32(pp + 0, zp, !0)
+           },
+           Tlyx: function(pp, op) {
+             throw new Error(Rp(pp, op))
+           },
+           xdQx: function(pp, op) {
+             return Jp(pp).charCodeAt(op >>> 0)
+           },
+           zvta: function(pp, op) {
+             console.error(Rp(pp, op))
+           },
+           vNIe: function(pp) {
+             return Jp(pp).length
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L262-L336` → after: `L305-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L305-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L305-L315) · [Before (L262-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L262-L336)

```diff
-       async generateOptional() {
-         let TT;
-         try {
-           TT = await this.request({
-             type: "optional"
-           }, [])
-         } catch (wT) {
-           throw fT(wT, !0)
-         } finally {
-           this.terminate()
-         }
-         return MT(TT.warnings),
-           function(TT) {
-             let {
-               blocks: wT,
-               counts: NT,
- ... (59 more removed lines; see GitHub link above)
+     }
+     Symbol.dispose && (Tp.prototype[Symbol.dispose] = Tp.prototype.free);
+     const Up = "undefined" === typeof FinalizationRegistry ? {
+       register: () => {},
+       unregister: () => {}
+     } : new FinalizationRegistry((pp => Hp.lDo3(pp, 1)));
+ 
+     function rp(pp) {
+       kp === Lp.length && Lp.push(Lp.length + 1);
+       const op = kp;
+       return kp = Lp[op], Lp[op] = pp, op
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L340` → after: `L319-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L319-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L319-L323) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L340)

```diff
-       return wT > 0 ? `${TT}, its module's memory ${Math.round(wT/2**20)} MiB` : TT
+       pp >>>= 0;
+       const gp = Sp(),
+         Zp = [];
+       for (let Tp = pp; Tp < pp + 4 * op; Tp += 4) Zp.push(Xp(gp.getUint32(Tp, !0)));
+       return Zp
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L352-L353` → after: `L326-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L326-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L326-L349) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L352-L353)

```diff
-     function rT(TT) {
-       return (TT / yT).toFixed(1)
+     function Vp(pp, op) {
+       return pp >>>= 0, sp().subarray(pp / 1, pp / 1 + op)
+     }
+     let vp = null;
+ 
+     function Sp() {
+       return null !== vp && vp.buffer === Hp.memory.buffer || (vp = new DataView(Hp.memory.buffer)), vp
+     }
+ 
+     function Rp(pp, op) {
+       return function(pp, op) {
+         cp += op, cp >= Wp && (mp = new TextDecoder("utf-8", {
+           ignoreBOM: !0,
+           fatal: !0
+         }), mp.decode(), cp = op);
+         return mp.decode(sp().subarray(pp, pp + op))
+ ... (8 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L366-L368` → after: `L353-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L353-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L353-L368) · [Before (L366-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L366-L368)

```diff
-       if (TT instanceof WebAssembly.RuntimeError) return !0;
-       const wT = TT instanceof Error ? TT.stack : void 0;
-       return "string" === typeof wT && yT.test(wT)
+       return Lp[pp]
+     }
+     let Lp = new Array(1024).fill(void 0);
+     Lp.push(void 0, null, !0, !1);
+     let kp = Lp.length;
+ 
+     function Mp(pp, op) {
+       const gp = op(4 * pp.length, 4) >>> 0;
+       return (null !== Ap && 0 !== Ap.byteLength || (Ap = new Uint32Array(Hp.memory.buffer)), Ap).set(pp, gp / 4), Yp = pp.length, gp
+     }
+ 
+     function np(pp, op) {
+       const gp = op(4 * pp.length, 4) >>> 0,
+         Zp = Sp();
+       for (let Tp = 0; Tp < pp.length; Tp++) Zp.setUint32(gp + 4 * Tp, rp(pp[Tp]), !0);
+       return Yp = pp.length, gp
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L373-L380` → after: `L372-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L372-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L372-L389) · [Before (L373-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L373-L380)

```diff
-       var wT;
-       let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(TT instanceof Error) || !xT.test(TT.message)) return {};
-       if (!("detached" in NT)) return {
-         arrayBufferDetached: "absent"
-       };
-       return {
-         arrayBufferDetached: (0, dT.S)(null === (wT = (0, dT.I)(NT, "detached")) || void 0 === wT ? void 0 : wT.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       const op = Jp(pp);
+       return function(pp) {
+         pp < 1028 || (Lp[pp] = kp, kp = pp)
+       }(pp), op
+     }
+     let mp = new TextDecoder("utf-8", {
+       ignoreBOM: !0,
+       fatal: !0
+     });
+     mp.decode();
+     const Wp = 2146435072;
+     let cp = 0;
+     const Gp = new TextEncoder;
+     "encodeInto" in Gp || (Gp.encodeInto = function(pp, op) {
+       const gp = Gp.encode(pp);
+       return op.set(gp), {
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L386-L396` → after: `L399-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L399-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L399-L405) · [Before (L386-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L386-L396)

```diff
-       let wT = "[object Object]";
-       try {
-         wT = String(TT)
-       } catch {}
-       if ("[object Object]" !== wT) return wT;
-       try {
-         var NT, dT;
-         return null !== (NT = null === (dT = JSON.stringify(TT)) || void 0 === dT ? void 0 : dT.slice(0, GT)) && void 0 !== NT ? NT : wT
-       } catch {
-         return wT
-       }
+       if (void 0 !== Hp) return Hp;
+       void 0 !== pp && (Object.getPrototypeOf(pp) === Object.prototype ? ({
+         module: pp
+       } = pp) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
+       const op = ip();
+       pp instanceof WebAssembly.Module || (pp = new WebAssembly.Module(pp));
+       return xp(new WebAssembly.Instance(pp, op), pp)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L398-L406` → after: `L407-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L407-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L407-L421) · [Before (L398-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L398-L406)

```diff
-   },
-   39531: TT => {
-     TT.exports = function(TT, wT, NT, dT) {
-       var yT = self || window;
-       try {
-         try {
-           var rT;
-           try {
-             rT = new yT.Blob([TT])
+     async function Ep(pp) {
+       if (void 0 !== Hp) return Hp;
+       void 0 !== pp && (Object.getPrototypeOf(pp) === Object.prototype ? ({
+         module_or_path: pp
+       } = pp) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
+       const op = ip();
+       ("string" === typeof pp || "function" === typeof Request && pp instanceof Request || "function" === typeof URL && pp instanceof URL) && (pp = fetch(pp));
+       const {
+         instance: gp,
+         module: Zp
+       } = await async function(pp, op) {
+         if ("function" === typeof Response && pp instanceof Response) {
+           if (!pp.ok) throw new Error(`failed to fetch Wasm: ${pp.status} ${pp.statusText} fetching '${pp.url}'`);
+           if ("function" === typeof WebAssembly.instantiateStreaming) try {
+             return await WebAssembly.instantiateStreaming(pp, op)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L408` → after: `L423-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L423-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L423-L432) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L408)

```diff
-             (rT = new(yT.BlobBuilder || yT.WebKitBlobBuilder || yT.MozBlobBuilder || yT.MSBlobBuilder)).append(TT), rT = rT.getBlob()
+             if (! function(pp) {
+                 switch (pp) {
+                   case "basic":
+                   case "cors":
+                   case "default":
+                     return !0
+                 }
+                 return !1
+               }(pp.type) || "application/wasm" === pp.headers.get("Content-Type")) throw gp;
+             console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", gp)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L410-L415` → after: `L434-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L434-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L434-L441) · [Before (L410-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L410-L415)

```diff
-           var xT = yT.URL || yT.webkitURL,
-             YT = xT.createObjectURL(rT),
-             GT = new yT[wT](YT, NT);
-           return xT.revokeObjectURL(YT), GT
-         } catch (oT) {
-           return new yT[wT]("data:application/javascript,".concat(encodeURIComponent(TT)), NT)
+           const Zp = await pp.arrayBuffer();
+           return await WebAssembly.instantiate(Zp, op)
+         } {
+           const gp = await WebAssembly.instantiate(pp, op);
+           return gp instanceof WebAssembly.Instance ? {
+             instance: gp,
+             module: pp
+           } : gp
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L417-L419` → after: `L443-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L443-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L443-L453) · [Before (L417-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L417-L419)

```diff
-       } catch (oT) {
-         if (!dT) throw Error("Inline worker is not supported");
-         return new yT[wT](dT, NT)
+       }(await pp, op);
+       return xp(gp, Zp)
+     }
+     var hp = gp(3341),
+       tp = gp(9293);
+     class ep extends Error {
+       stage;
+       constructor(pp, op) {
+         super((0, hp.w)(pp, op), {
+           cause: op
+         }), this.name = "BloxdShaderPackWasmLoadError", this.stage = pp
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L422-L434` → after: `L456-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L456-L457) · [Before (L422-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L422-L434)

```diff
-   },
-   39563: (TT, wT, NT) => {
-     TT.exports = NT.p + "static/media/bloxd_wasm_textures_bg.110d5606734d8261f6d4.wasm"
-   },
-   39557: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => GT,
-       g: () => oT,
-       i: () => VT,
-       k: () => rT
-     });
-     var dT = NT(3226);
-     let yT = null;
+     let fp = null,
+       Kp = null;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L437-L443` → after: `L460-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L460-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L460-L465) · [Before (L437-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L437-L443)

```diff
-       if (null === yT) {
-         const TT = (0, dT.f)((TT => {
-           TT()
-         }));
-         yT = {
-           core: TT,
-           optional: TT
+       return fp ? Promise.resolve(fp) : (Kp || (Kp = async function() {
+         let pp;
+         try {
+           pp = await (0, hp.A)(new gp.U(gp(9297)), (0, tp.b)("bloxd_wasm_shader_pack", "optional"))
+         } catch (op) {
+           throw new ep((0, hp.G)(op), op)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L445` → after: `L467-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L467-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L467-L477) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L445)

```diff
-       }
+         try {
+           await Ep({
+             module_or_path: pp
+           })
+         } catch (op) {
+           throw new ep("instantiate", op)
+         }
+         return fp = Zp, fp
+       }(), Kp.then(void 0, (() => {
+         Kp = null
+       }))), Kp)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L449-L454` → after: `L482-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L482-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L482-L492) · [Before (L449-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L449-L454)

```diff
-       return (0, dT.f)((wT => {
-         const NT = () => {
-           wT()
-         };
-         (0, dT.n)(TT, NT, NT)
-       }))
+       let [op, gp, Zp, Tp] = pp;
+       const zp = {
+         file: op,
+         line: gp,
+         message: Zp
+       };
+       return Tp && (zp.variants = Tp.map(po.i)), zp
+     }
+ 
+     function go(pp) {
+       return JSON.parse(pp).map(oo)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L458-L468` → after: `L496-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L496-L497) · [Before (L458-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L458-L468)

```diff
-       return (0, dT.f)(((NT, yT) => {
-         const rT = () => {
-           let TT;
-           try {
-             TT = wT()
-           } catch (rT) {
-             return void yT(rT)
-           }(0, dT.n)(TT, NT, yT)
-         };
-         (0, dT.n)(TT, rT, rT)
-       }))
+       if (!Number.isInteger(pp) || pp < 0 || pp > 4294967295) throw new Error(`${op} ${pp} is not a whole number from 0 to 4294967295`);
+       return pp
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L472-L474` → after: `L501-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L501-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L501-L513) · [Before (L472-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L472-L474)

```diff
-       if (null === yT) return TT();
-       const wT = YT(yT.core, TT);
-       return yT.core = xT(wT), wT
+       return [pp.named.map((pp => pp.name)), Uint32Array.from(pp.named, (pp => Zo(pp.id, "Texture ID")))]
+     }
+     const zo = new WeakMap;
+     const Oo = new WeakMap,
+       Do = new WeakSet;
+ 
+     function ao(pp, op) {
+       if (Do.has(pp)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
+       try {
+         return op()
+       } catch (gp) {
+         throw gp instanceof WebAssembly.RuntimeError && Do.add(pp), gp
+       }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L478-L492` → after: `L517-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L517-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L517-L536) · [Before (L478-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L478-L492)

```diff
-       if (null === yT) return TT();
-       const wT = yT.optional,
-         NT = YT((0, dT.f)((TT => {
-           const NT = () => {
-               TT()
-             },
-             rT = () => {
-               (0, dT.n)((0, dT.f)((TT => {
-                 const wT = () => {
-                   const NT = yT?.core;
-                   if (void 0 === NT) return void TT();
-                   const rT = () => {
-                     yT?.core === NT ? TT() : wT()
-                   };
-                   (0, dT.n)(NT, rT, rT)
+       let op = Oo.get(pp);
+       if (!op) {
+         let gp, Zp;
+         op = {
+           FW: (op, gp) => ao(pp, (() => function(pp, op, gp) {
+             const Zp = pp.FW(op.map((pp => pp.path)), op.map((pp => pp.source)), ...To(gp), gp.aliases.map((pp => pp.name)), gp.aliases.map((pp => pp.texture)), gp.aliases.map((pp => pp.kind)));
+             let Tp = !1;
+             try {
+               const pp = Zp.validationModuleCodes,
+                 op = Array.from(Zp.validationModuleKeys, ((op, gp) => ({
+                   key: (0, po.i)(op),
+                   code: pp[gp]
+                 }))),
+                 gp = {
+                   errors: go(Zp.fN),
+                   offInStrict: go(Zp.O4),
+ ... (4 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L494-L499` → after: `L538-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L538-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L538-L579) · [Before (L494-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L494-L499)

```diff
-                 wT()
-               })), NT, NT)
-             };
-           (0, dT.n)(wT, rT, rT)
-         })), TT);
-       return yT.optional = xT(NT), NT
+               return op.forEach(((pp, op) => {
+                 zo.set(pp, {
+                   pack: Zp,
+                   index: op
+                 })
+               })), Tp = op.length > 0, gp
+             } finally {
+               Tp || Zp.free()
+             }
+           }(pp, op, gp))),
+           mapValidationMessage: (op, gp) => {
+             const Zp = zo.get(op);
+             if (!Zp) throw new Error("mapValidationMessage takes a validation module this compiler made");
+             return oo(JSON.parse(ao(pp, (() => Zp.pack.mapValidationMessage(Zp.index, gp.lineNum, gp.linePos, gp.message, gp.type)))))
+           },
+           wW: op => ao(pp, (() => function(pp, op) {
+ ... (26 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L503` → after: `L588-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L588-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L588-L606) · [Before (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L503)

```diff
-       return null !== yT
+       return Co ??= async function() {
+         if ("undefined" === typeof WebAssembly) return Uo("unsupported", "This browser has no WebAssembly"), null;
+         const pp = (0, jo.e)().then((() => !0), (pp => (console.error("Could not load the shader pack textures, so shader packs can't run", pp), !1)));
+         try {
+           await (0, bo.o)();
+           const op = await async function() {
+             let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Np;
+             return Bo(await pp())
+           }();
+           return await pp ? op : null
+         } catch (op) {
+           const pp = op instanceof Error ? op.message : String(op);
+           return Uo(Io.c[op instanceof ep ? op.stage : "instantiate"], pp), null
+         }
+       }(), Co
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L506` → after: `L609-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L609-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L609-L612) · [Before (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L506)

```diff
-   9040: (TT, wT, NT) => {
+   9297: (pp, op, gp) => {
+     pp.exports = gp.p + "static/media/bloxd_wasm_shader_pack_bg.d6b14f155c88e944d884.wasm"
+   },
+   9293: (pp, op, gp) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L510` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L616) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L510)

```diff
-     var dT = NT(3213);
+     var Zp = gp(3341);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L512-L523` → after: `L618-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L618-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L618-L629) · [Before (L512-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L512-L523)

```diff
-       bloxd_wasm: () => "e1e324b0046174d92ac81eadc3f7fa21084e8f605feb846766350a1147ae6991",
-       bloxd_wasm_client: () => "c3adba44815cd7375b3e8c1b769a15c8ff5187029a3359562847051dfcfda816",
-       bloxd_wasm_workers: () => "f349a19b92be1b5ce527a6ad526b98345db6c3dea6e28bddc9f4d64bf69634dd",
-       bloxd_wasm_models: () => "31b6a4e0e5290d7371be3e546dcb2d6dd7cbe34da8a39a1a5ba1003345c501c0",
-       bloxd_wasm_webgpu: () => "052bced11ac425cf5e49c8c46dbd2a75b00c9244c4f572cc66fd3bc73f15b8bf",
-       bloxd_wasm_webgl: () => "0b5d18fd4315d10391e2aa95caf0d74d70cb518b4a1131df9c4895bc60dc97f8",
-       bloxd_wasm_webgl1: () => "c9adb5b218e9303fa71328f7ad1466c671871b4481c6ec715cd727aa721bba62",
-       bloxd_wasm_replay: () => "5d744fd7043464cfcd7cb0ae3e964464094c1bd22c632b2bccf0498cc8824260",
-       bloxd_wasm_recorder: () => "72a9f9814f04a9814720d3bead967caaffc607b7a903af3542c44adad31364db",
-       bloxd_wasm_anim: () => "a76decae7c233ff3952c7722a3bc144b05e4b93cf2ab77ddf55c181ae4290ef0",
-       bloxd_wasm_textures: () => "feba85286ed92c1779d1cceceaa0f20b75597ce60f2dcee86bb2935552f83da8",
-       bloxd_wasm_shader_pack: () => "dac1759497902cec2aace25a4586adf134bf81e5f53481ff83055923c64b7d9f"
+       bloxd_wasm: () => "55fdb021467d36a07712fe136c0c80dd0450a34a7ddfbc2abb48f78265fb37f5",
+       bloxd_wasm_client: () => "8b297022599d52e29b8a0d0980090f094ec2b07948c0bc5fdf5a21e1d25d6d3f",
+       bloxd_wasm_workers: () => "c770fd42c79efd6c4991b154ecafdf0518e2b3d77e6a84784d0b0d9820e5495d",
+       bloxd_wasm_models: () => "bdffb2cbeabc3ab55c8806f78f63bd530efe0a0e94623504f59264f7709959f5",
+       bloxd_wasm_webgpu: () => "de6d6369c90d8911c865893bc37a0280d65b1999a747bd9f334eec26275447ed",
+       bloxd_wasm_webgl: () => "982aa9c3cfbd6ed204b778535cbf7a698dfa5a72cd138f4f6082a9ec21672dc2",
+       bloxd_wasm_webgl1: () => "4615864545992fbf9bfaa5170ecb052cb228af9577d0c8e233dfa3d6a8ad4355",
+       bloxd_wasm_replay: () => "ccf207f8bf8ca12e5243cdec6b380199b3904725f065ef2e84bebcb11c1d97b0",
+       bloxd_wasm_recorder: () => "b770fe20fb1b1280c1317ce4816e5b769992031aeb79ec90f9af6d4b883cf9d4",
+       bloxd_wasm_anim: () => "4939c3a337ccc020cdf13410737fe79f04ccd8b257bee4916a4f5997c01599bb",
+       bloxd_wasm_textures: () => "cf1858202e8af4636fc6726370d503264042a1758c31a35f28da180be60b8ea6",
+       bloxd_wasm_shader_pack: () => "9bc3d7b9a6a557d2fc0a5196a839697ff6e186b74e20ed04c7ad59eeae0d9070"
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L525` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L631) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L525)

```diff
-     var rT = NT(7086);
+     var zp = gp(7247);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L532` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L638) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L532)

```diff
-           (0, rT.p)(TT, wT)
+           (0, zp.q)(pp, op)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L535` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L641) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L535)

```diff
-           (0, rT.p)(TT, "reload")
+           (0, zp.q)(pp, "reload")
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L538` → after: `L644-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L644-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/176.js#L644-L766) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/176.js#L538)

```diff
-       throw new dT.k(`${TT} has no release digest, so this build refuses it`)
+       throw new Zp.g(`${pp} has no release digest, so this build refuses it`)
+     }
+   },
+   9301: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => sp,
+       e: () => Jp,
+       g: () => Fp,
+       i: () => Rp
+     });
+     var Zp = gp(5600);
+     const Tp = 8,
+       zp = 3,
+       Op = 1,
+       Dp = 2,
+       ap = 4,
+ ... (107 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/177.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/177.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L2)

```diff
- export const ids = [177];
+ export const ids = [177, 265];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L4-L7` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L4-L10) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L4-L7)

```diff
-   41956: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => YT,
-       f: () => GT
+   37741: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       CAPPED_COUNTS_VISIT_CAP: () => zp,
+       reportCappedWasmFailure: () => ap,
+       reportUncappedWasmFailure: () => Dp,
+       reportWasmCrash: () => Tp,
+       reportWasmFailure: () => Op
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L9-L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L12) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L9-L12)

```diff
-     var dT = NT(39557),
-       yT = NT(41959),
-       rT = NT(5568),
-       xT = NT(2961);
+     var Zp = gp(2397);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L14-L15` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L14-L15) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L14-L15)

```diff
-     function YT() {
-       (0, xT.i)() && (0, dT.k)()
+     function Tp(pp) {
+       (0, Zp.reportClientError)("wasm_load", pp.message, pp.code)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L18-L19` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L19-L22) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L18-L19)

```diff
-     function GT() {
-       (0, rT.e)() && (0, yT.j)()
+     function Op(pp, op, gp, Tp) {
+       (0, Zp.reportClientError)(pp, op, gp, !1, Zp.MAX_ERRORS_PER_VISIT, {
+         context: Tp
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L21-L36` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L24-L27) · [Before (L21-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L21-L36)

```diff
-   },
-   41978: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => oT,
-       h: () => VT
-     });
-     var dT = NT(41983),
-       yT = NT(41935),
-       rT = NT(6377),
-       xT = NT(991),
-       YT = NT(39792),
-       GT = NT(41956);
-     async function oT(TT, wT) {
-       return await Promise.all([(0, rT.f)(void 0, !0), (0, xT.f)()]), (0, GT.b)(), (0, GT.f)(), (0, dT.r)(TT, yT.e, {
-         ...wT,
-         memoryMaximumBytes: (0, YT.q)()
+ 
+     function Dp(pp, op, gp, Tp) {
+       (0, Zp.reportClientError)(pp, op, gp, !1, 1 / 0, {
+         context: Tp
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L39-L40` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L30-L34) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L39-L40)

```diff
-     async function VT() {
-       return await (0, rT.f)(void 0, !0), (0, dT.y)((0, YT.q)())
+ 
+     function ap(pp, op, gp, Tp) {
+       (0, Zp.reportClientError)(pp, op, gp, !1, zp, {
+         context: Tp
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L43-L58` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L37-L39) · [Before (L43-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L43-L58)

```diff
-   41949: (TT, wT, NT) => {
-     TT.exports = NT.p + "static/media/bloxd_wasm_models_bg.60e89b2110d829673a1b.wasm"
-   },
-   41943: (TT, wT, NT) => {
-     TT.exports = NT.p + "static/media/bloxd_wasm_workers_bg.35466195e7645fcd989d.wasm"
-   },
-   41983: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => ST,
-       f: () => uT,
-       j: () => UT,
-       m: () => FT,
-       o: () => kT,
-       r: () => RT,
-       v: () => AT,
-       y: () => MT
+   40550: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       WasmTextureWorker: () => Fp
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L60-L76` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L41-L44) · [Before (L60-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L60-L76)

```diff
-     var dT = NT(3207),
-       yT = NT(3226),
-       rT = NT(39557),
-       xT = NT(9040),
-       YT = NT(7086),
-       GT = NT(41959);
-     let oT = null,
-       VT = !1;
-     const hT = new Map,
-       mT = new Map;
-     let WT = null;
- 
-     function BT(TT) {
-       const wT = wT => TT.filter((TT => hT.get(TT)?.state === wT)).length,
-         NT = wT("compiled");
-       return NT > 0 && NT === TT.length ? "compiled" : NT + wT("compiling") > 0 ? "compiling" : "none"
- ... (1 more removed lines; see GitHub link above)
+     var Zp = gp(767),
+       Tp = gp(5970),
+       zp = gp(40553),
+       Op = gp.n(zp);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L79-L87` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L47) · [Before (L79-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L79-L87)

```diff
-       return WT ?? BT([...hT.keys()])
-     }
- 
-     function RT(TT, wT, NT) {
-       if (null === oT) oT = fT(TT, wT, NT?.memoryMaximumBytes);
-       else if (function(TT, wT, NT) {
-           wT !== TT.build ? console.warn(`Bloxd wasm: ${wT.name} was asked for after ${TT.build.name} started loading, which this thread keeps`) : NT.name !== TT.workers.name && console.warn(`Bloxd wasm: ${NT.name} was asked for workers after ${TT.workers.name}, which this thread … [truncated]
-         }(oT, TT, wT), oT.recycled && null !== oT.gh.compiled) return oT = DT(oT.build, oT.workers, oT.gh.compiled, NT?.memoryMaximumBytes ?? oT.memoryMaximumBytes), oT.loaded;
-       return NT?.reloadFailedDownload && !VT && (0, dT.$)() && (VT = !0, oT = fT(oT.build, oT.workers, oT.memoryMaximumBytes)), oT.loaded
+       return Op()('(()=>{var pp={d:(op,gp)=>{for(var Zp in gp)pp.o(gp,Zp)&&!pp.o(op,Zp)&&Object.defineProperty(op,Zp,{enumerable:!0,get:gp[Zp]})},o:(pp,op)=>Object.prototype.hasOwnProperty.call(pp,op),r:pp=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(p … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L91` → after: `L55-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L55-L61) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L91)

```diff
-       return null !== oT && !oT.recycled && null !== oT.gh.compiled && "ready" === (0, dT.x)() && (0, dT.l)() === oT.build && "function" === typeof oT.build.bindings.sm
+       return lp ??= (async () => (0, Bp.e)((() => (0, ap.A)(new URL(new URL(new gp.U(gp(40582)).href, globalThis.location?.href).href), (0, Ip.b)("bloxd_wasm_textures", "optional")))))().catch((pp => {
+         throw function(pp, op) {
+           return new Error(`${pp}: ${op instanceof Error?`${op.name}: ${op.message}`:String(op)}`, {
+             cause: op
+           })
+         }((0, ap.G)(pp), pp)
+       })), lp
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L95-L101` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L69) · [Before (L95-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L95-L101)

```diff
-       return !(null === oT || !ST()) && (oT.build.bindings.sm(), (0, dT.ab)(), mT.clear(), oT = {
-         ...oT,
-         loaded: (0, yT.f)((TT => {
-           TT(!1)
-         })),
-         recycled: !0
-       }, !0)
+       return "undefined" === typeof WebAssembly
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L104-L121` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L75-L76) · [Before (L104-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L104-L121)

```diff
-     function DT(TT, wT, NT, yT) {
-       const rT = (0, dT.G)((() => ((0, YT.t)(), mT.clear(), mT.set(TT.name, {
-         path: "gh",
-         ms: 0
-       }), mT.set(wT.name, {
-         path: "gh",
-         ms: 0
-       }), Promise.resolve(NT))), TT, yT);
-       return {
-         build: TT,
-         workers: wT,
-         memoryMaximumBytes: yT,
-         loaded: rT,
-         gh: {
-           compiled: NT
-         },
- ... (2 more removed lines; see GitHub link above)
+     function dp(pp) {
+       return "" === pp ? [] : pp.split("\0")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L125-L136` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L80-L81) · [Before (L125-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L125-L136)

```diff
-       if (null === oT) return (0, yT.f)((TT => {
-         TT(!1)
-       }));
-       if (!oT.recycled && (0, dT.Z)()) {
-         const {
-           build: wT,
-           workers: NT,
-           gh: dT
-         } = oT, yT = TT ?? oT.memoryMaximumBytes;
-         oT = null === dT.compiled ? fT(wT, NT, yT) : DT(wT, NT, dT.compiled, yT)
-       }
-       return oT.loaded
+       if ("" !== pp)
+         for (const op of pp.split("\n")) console.error(op)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L140-L155` → after: `L85-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L85-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L85-L117) · [Before (L140-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L140-L155)

```diff
-       if (null !== oT) return (0, yT.e)([]);
-       const NT = TT.filter((TT => !hT.has(TT.name))).map((TT => {
-         const NT = new AbortController,
-           dT = () => {
-             YT.downloaded = !1, null !== oT && NT.abort()
-           },
-           YT = {
-             compiled: (0, rT.d)((() => (0, GT.e)(TT, (0, xT.b)(TT.name, "ahead"), {
-               priority: wT,
-               Vd: NT.signal,
-               onDownloaded: () => {
-                 YT.downloaded = !0
-               },
-               onRefetch: dT,
-               retries: {
-                 onRetry: dT
+       return async function(pp, op) {
+         const gp = Object.keys(pp),
+           Zp = [],
+           Tp = new Map,
+           zp = new Uint32Array(gp.length);
+         for (const [Op, Dp] of gp.entries()) {
+           const {
+             url: op
+           } = pp[Dp];
+           Tp.has(op) || (Tp.set(op, Zp.length), Zp.push(op)), zp[Op] = Tp.get(op)
+         }
+         return {
+           sources: await op(Zp),
+           names: gp.join("\0"),
+           sourceOfName: zp
+         }
+ ... (17 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L157-L170` → after: `L119-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L119-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L119-L129) · [Before (L157-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L157-L170)

```diff
-             }))),
-             cancel: NT,
-             downloaded: !1,
-             state: "compiling"
-           };
-         return hT.set(TT.name, YT), (0, yT.f)((wT => {
-           (0, yT.n)(YT.compiled, (() => {
-             YT.downloaded = !0, YT.state = "compiled", wT()
-           }), (dT => {
-             YT.state = "failed", NT.signal.aborted || console.warn(`Bloxd wasm: ${TT.name}'s compile ahead of the load failed: the load compiles it afresh`, dT), wT()
-           }))
-         }))
-       }));
-       return (0, yT.e)(NT)
+             })));
+             return new Map(op)
+           } finally {
+             op.removeEventListener("abort", Zp)
+           }
+         }(pp.filter((pp => !pp.startsWith("data:"))), op);
+         return Promise.all(pp.map((pp => {
+           var op;
+           return (0, rp.h)(null !== (op = gp.get(pp)) && void 0 !== op ? op : pp)
+         })))
+       }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L173-L201` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L132-L134) · [Before (L173-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L173-L201)

```diff
-     function fT(TT, wT, NT) {
-       WT ??= BT(wT.name === TT.name ? [TT.name] : [TT.name, wT.name]);
-       const rT = {
-           compiled: null
-         },
-         xT = (0, dT.G)((async () => {
-           (0, YT.t)(), mT.clear();
-           const NT = XT(TT),
-             dT = wT.name === TT.name ? NT : XT(wT);
-           for (const {
-               cancel: TT
-             }
-             of hT.values()) TT.abort();
-           hT.clear(), await (0, yT.e)([NT, dT]);
-           const xT = await NT,
-             GT = await dT;
- ... (13 more removed lines; see GitHub link above)
+     function Sp(pp, op) {
+       const gp = ip.m.from(pp, op ? ip.k.Optional : ip.k.Error);
+       return gp.code !== ip.k.Fetch && gp.code !== ip.k.Error && (0, qp.e)(gp.message), gp
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L205` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L138) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L205)

```diff
-       return mT.get(TT)
+       return pp.message ? new Error(`the texture worker failed: ${pp.message}`) : new ip.m(ip.k.Load, "the texture worker failed to start")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L207-L223` → after: `L140-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L140-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L140-L312) · [Before (L207-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L207-L223)

```diff
- 
-     function XT(TT) {
-       let wT = performance.now();
-       const NT = hT.get(TT.name);
-       hT.delete(TT.name);
-       const dT = !0 === NT?.downloaded ? NT : void 0;
-       return void 0 !== NT && void 0 === dT && NT.cancel.abort(), (0, yT.f)(((NT, xT) => {
-         const YT = (dT, yT) => {
-             mT.set(TT.name, {
-               path: yT,
-               ms: performance.now() - wT
-             }), NT(dT)
-           },
-           GT = () => {
-             (0, yT.n)(lT(TT, "load", {}, (() => {
-               (0, rT.i)() && (wT = performance.now())
- ... (1 more removed lines; see GitHub link above)
+     class Fp {
+       constructor(pp) {
+         this.worker = pp, this.failure = void 0, this.abandonStep = null, pp.addEventListener("error", (pp => {
+           pp.preventDefault(), this.failure ??= Rp(pp)
+         }))
+       }
+       static async generateRequired(pp, op, gp, zp) {
+         let Op = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ip.b,
+           ap = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const Bp = function() {
+           if (Cp()) return "this browser has no WebAssembly";
+           const pp = (0, jp.n)();
+           return "compile" === pp || "instantiate" === pp ? `the core wasm didn't load here (${(0,jp.f)()})` : null
+         }();
+         if (null !== Bp) throw Sp(new ip.m(ip.k.Load, Bp), !1);
+         let Ip;
+ ... (157 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L225-L226` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L314-L315) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L225-L226)

```diff
-                 module: wT,
-                 path: NT
+                 reason: gp,
+                 stack: Zp
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L228-L229` → after: `L317-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L317-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L317-L324) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L228-L229)

```diff
-               YT(wT, NT)
-             }), xT)
+               const Tp = new Error(Ap(gp, op));
+               void 0 !== Zp && (Tp.stack = Zp);
+               return Tp
+             }(Bp, Op)) : Bp.type !== pp.type ? Tp(new Error(`the texture worker answered ${Bp.type} to ${pp.type}`)) : Zp(Bp))
+           }, this.worker.onerror = pp => {
+             ap(), Tp(Rp(pp))
+           }, this.worker.onmessageerror = () => {
+             ap(), Tp(new Error("the texture worker's answer couldn't be read"))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L231-L234` → after: `L326-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L326-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L326-L336) · [Before (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L231-L234)

```diff
-         void 0 === dT ? GT() : (0, yT.n)(dT.compiled, (TT => {
-           YT(TT, "ahead")
-         }), GT)
-       }))
+           try {
+             this.worker.postMessage(pp, op), Dp = (0, ip.s)((() => {
+               ap();
+               const op = new ip.m("required" === pp.type ? `${ip.k.Stalled}${zp}` : ip.k.Optional, Ap("the texture worker stopped responding", Op));
+               Tp(op)
+             }))
+           } catch (Bp) {
+             ap(), Tp(Bp)
+           }
+         }))
+       }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L236-L242` → after: `L338-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L338-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L338-L340) · [Before (L236-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L236-L242)

```diff
-     async function UT(TT, wT) {
-       const {
-         module: NT
-       } = await lT(TT, "optional", {
-         retries: wT
-       });
-       return NT
+ 
+     function Ap(pp, op) {
+       return op > 0 ? `${pp}, its module's memory ${Math.round(op/2**20)} MiB` : pp
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L244-L248` → after: `L342-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L342-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L342-L353) · [Before (L244-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L244-L248)

```diff
-     async function lT(TT, wT) {
-       let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         dT = arguments.length > 3 ? arguments[3] : void 0;
-       const yT = () => (dT?.(), (0, GT.f)(TT, (0, xT.b)(TT.name, wT), NT));
-       return await ("optional" === wT ? (0, rT.g)(yT) : (0, rT.d)(yT))
+   },
+   40561: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Zp,
+       f: () => Tp,
+       j: () => zp
+     });
+     const Zp = 1024,
+       Tp = 1024 * Zp;
+ 
+     function zp(pp) {
+       return (pp / Tp).toFixed(1)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L251` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L356) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L251)

```diff
-   41935: (TT, wT, NT) => {
+   40569: (pp, op, gp) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L253-L254` → after: `L358-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L358-L360) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L253-L254)

```diff
-       b: () => yT,
-       e: () => dT
+       d: () => Dp,
+       h: () => zp,
+       j: () => Bp
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L256-L259` → after: `L362-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L362-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L362-L380) · [Before (L256-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L256-L259)

```diff
-     const dT = {
-       name: "bloxd_wasm_workers",
-       url: function() {
-         return new NT.U(NT(41943))
+     var Zp = gp(8);
+     const Tp = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+ 
+     function zp(pp) {
+       if (pp instanceof WebAssembly.RuntimeError) return !0;
+       const op = pp instanceof Error ? pp.stack : void 0;
+       return "string" === typeof op && Tp.test(op)
+     }
+     const Op = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
+ 
+     function Dp(pp) {
+       var op;
+       let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(pp instanceof Error) || !Op.test(pp.message)) return {};
+       if (!("detached" in gp)) return {
+         arrayBufferDetached: "absent"
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L261-L265` → after: `L382-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L382-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L382-L395) · [Before (L261-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L261-L265)

```diff
-     };
-     const yT = {
-       name: "bloxd_wasm_models",
-       url: function() {
-         return new NT.U(NT(41949))
+     }
+     const ap = 500;
+ 
+     function Bp(pp) {
+       let op = "[object Object]";
+       try {
+         op = String(pp)
+       } catch {}
+       if ("[object Object]" !== op) return op;
+       try {
+         var gp, Zp;
+         return null !== (gp = null === (Zp = JSON.stringify(pp)) || void 0 === Zp ? void 0 : Zp.slice(0, ap)) && void 0 !== gp ? gp : op
+       } catch {
+         return op
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L269` → after: `L399-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L399-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L399-L426) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L269)

```diff
-   39557: (TT, wT, NT) => {
+   40553: pp => {
+     pp.exports = function(pp, op, gp, Zp) {
+       var Tp = self || window;
+       try {
+         try {
+           var zp;
+           try {
+             zp = new Tp.Blob([pp])
+           } catch (Bp) {
+             (zp = new(Tp.BlobBuilder || Tp.WebKitBlobBuilder || Tp.MozBlobBuilder || Tp.MSBlobBuilder)).append(pp), zp = zp.getBlob()
+           }
+           var Op = Tp.URL || Tp.webkitURL,
+             Dp = Op.createObjectURL(zp),
+             ap = new Tp[op](Dp, gp);
+           return Op.revokeObjectURL(Dp), ap
+         } catch (Bp) {
+ ... (12 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L271-L272` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L428) · [Before (L271-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L271-L272)

```diff
-       d: () => GT,
-       g: () => oT,
+       e: () => ap,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L274` → after: `L430-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L430-L431) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L274)

```diff
-       k: () => rT
+       l: () => Ip,
+       o: () => zp
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L276` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L433) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L276)

```diff
-     var dT = NT(3226);
+     var Zp = gp(3350);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L281` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L438) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L281)

```diff
-         const TT = (0, dT.f)((TT => {
+         const pp = (0, Zp.i)((pp => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L292` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L449) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L292)

```diff
-       return (0, dT.f)((wT => {
+       return (0, Zp.i)((op => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L296` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L453) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L296)

```diff
-         (0, dT.n)(TT, NT, NT)
+         (0, Zp.p)(pp, gp, gp)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L301` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L458) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L301)

```diff
-       return (0, dT.f)(((NT, yT) => {
+       return (0, Zp.i)(((gp, Tp) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L308` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L465) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L308)

```diff
-           }(0, dT.n)(TT, NT, yT)
+           }(0, Zp.p)(pp, gp, Tp)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L310` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L467) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L310)

```diff
-         (0, dT.n)(TT, rT, rT)
+         (0, Zp.p)(pp, zp, zp)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L323` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L480) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L323)

```diff
-         NT = YT((0, dT.f)((TT => {
+         gp = Dp((0, Zp.i)((pp => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L328` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L485) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L328)

```diff
-               (0, dT.n)((0, dT.f)((TT => {
+               (0, Zp.p)((0, Zp.i)((pp => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L335` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L492) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L335)

```diff
-                   (0, dT.n)(NT, rT, rT)
+                   (0, Zp.p)(gp, zp, zp)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L340` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L497) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L340)

```diff
-           (0, dT.n)(wT, rT, rT)
+           (0, Zp.p)(op, zp, zp)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L349` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L506) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L349)

```diff
-   9040: (TT, wT, NT) => {
+   9293: (pp, op, gp) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L353` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L510) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L353)

```diff
-     var dT = NT(3213);
+     var Zp = gp(3341);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L355-L366` → after: `L512-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L512-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L512-L523) · [Before (L355-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L355-L366)

```diff
-       bloxd_wasm: () => "e1e324b0046174d92ac81eadc3f7fa21084e8f605feb846766350a1147ae6991",
-       bloxd_wasm_client: () => "c3adba44815cd7375b3e8c1b769a15c8ff5187029a3359562847051dfcfda816",
-       bloxd_wasm_workers: () => "f349a19b92be1b5ce527a6ad526b98345db6c3dea6e28bddc9f4d64bf69634dd",
-       bloxd_wasm_models: () => "31b6a4e0e5290d7371be3e546dcb2d6dd7cbe34da8a39a1a5ba1003345c501c0",
-       bloxd_wasm_webgpu: () => "052bced11ac425cf5e49c8c46dbd2a75b00c9244c4f572cc66fd3bc73f15b8bf",
-       bloxd_wasm_webgl: () => "0b5d18fd4315d10391e2aa95caf0d74d70cb518b4a1131df9c4895bc60dc97f8",
-       bloxd_wasm_webgl1: () => "c9adb5b218e9303fa71328f7ad1466c671871b4481c6ec715cd727aa721bba62",
-       bloxd_wasm_replay: () => "5d744fd7043464cfcd7cb0ae3e964464094c1bd22c632b2bccf0498cc8824260",
-       bloxd_wasm_recorder: () => "72a9f9814f04a9814720d3bead967caaffc607b7a903af3542c44adad31364db",
-       bloxd_wasm_anim: () => "a76decae7c233ff3952c7722a3bc144b05e4b93cf2ab77ddf55c181ae4290ef0",
-       bloxd_wasm_textures: () => "feba85286ed92c1779d1cceceaa0f20b75597ce60f2dcee86bb2935552f83da8",
-       bloxd_wasm_shader_pack: () => "dac1759497902cec2aace25a4586adf134bf81e5f53481ff83055923c64b7d9f"
+       bloxd_wasm: () => "55fdb021467d36a07712fe136c0c80dd0450a34a7ddfbc2abb48f78265fb37f5",
+       bloxd_wasm_client: () => "8b297022599d52e29b8a0d0980090f094ec2b07948c0bc5fdf5a21e1d25d6d3f",
+       bloxd_wasm_workers: () => "c770fd42c79efd6c4991b154ecafdf0518e2b3d77e6a84784d0b0d9820e5495d",
+       bloxd_wasm_models: () => "bdffb2cbeabc3ab55c8806f78f63bd530efe0a0e94623504f59264f7709959f5",
+       bloxd_wasm_webgpu: () => "de6d6369c90d8911c865893bc37a0280d65b1999a747bd9f334eec26275447ed",
+       bloxd_wasm_webgl: () => "982aa9c3cfbd6ed204b778535cbf7a698dfa5a72cd138f4f6082a9ec21672dc2",
+       bloxd_wasm_webgl1: () => "4615864545992fbf9bfaa5170ecb052cb228af9577d0c8e233dfa3d6a8ad4355",
+       bloxd_wasm_replay: () => "ccf207f8bf8ca12e5243cdec6b380199b3904725f065ef2e84bebcb11c1d97b0",
+       bloxd_wasm_recorder: () => "b770fe20fb1b1280c1317ce4816e5b769992031aeb79ec90f9af6d4b883cf9d4",
+       bloxd_wasm_anim: () => "4939c3a337ccc020cdf13410737fe79f04ccd8b257bee4916a4f5997c01599bb",
+       bloxd_wasm_textures: () => "cf1858202e8af4636fc6726370d503264042a1758c31a35f28da180be60b8ea6",
+       bloxd_wasm_shader_pack: () => "9bc3d7b9a6a557d2fc0a5196a839697ff6e186b74e20ed04c7ad59eeae0d9070"
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L368` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L525) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L368)

```diff
-     var rT = NT(7086);
+     var zp = gp(7247);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L375` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L532) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L375)

```diff
-           (0, rT.p)(TT, wT)
+           (0, zp.q)(pp, op)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L378` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L535) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L378)

```diff
-           (0, rT.p)(TT, "reload")
+           (0, zp.q)(pp, "reload")
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L381-L921` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/177.js#L538) · [Before (L381-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/177.js#L381-L921)

```diff
-       throw new dT.k(`${TT} has no release digest, so this build refuses it`)
-     }
-   },
-   41966: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => VT,
-       g: () => hT,
-       k: () => oT,
-       n: () => GT
-     });
-     var dT = NT(3218),
-       yT = NT(3213),
-       rT = NT(41975);
-     const xT = new Map;
-     let YT = null;
- 
- ... (525 more removed lines; see GitHub link above)
+       throw new Zp.g(`${pp} has no release digest, so this build refuses it`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/178.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/178.js` (83 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L4)

```diff
-   37137: (TT, wT, NT) => {
+   43e3: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L6-L7)

```diff
-       d: () => xT,
-       g: () => rT
+       c: () => Dp,
+       e: () => ap
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L9-L10` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L9-L12) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L9-L10)

```diff
-     var dT = NT(918),
-       yT = NT(37141);
+     var Zp = gp(40575),
+       Tp = gp(43008),
+       zp = gp(5785),
+       Op = gp(3084);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L13-L14` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L15) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L13-L14)

```diff
-       var TT;
-       return null !== (TT = (0, dT.u)()) && void 0 !== TT ? TT : "unknown"
+       (0, Op.i)() && (0, Zp.o)()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L17-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L18-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L17-L19)

```diff
-     function xT(TT, wT, NT, dT, rT) {
-       const xT = null === wT ? "untimed" : `${Math.round(wT)} ms`;
-       return `frames stalled, ${NT}, gpu ${(0,yT.c)(rT)}, blocking ${xT}, drawn ${Math.round(TT)} ms apart, timers ${dT.timers}, timer gap ${Math.round(dT.longestGapMs)} ms`
+     function ap() {
+       (0, zp.e)() && (0, Tp.l)()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L22)

```diff
-   11687: (TT, wT, NT) => {
+   43022: (pp, op, gp) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L24-L26` → after: `L24-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L24-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L24-L53) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L24-L26)

```diff
-       e: () => rT,
-       g: () => GT,
-       i: () => xT,
+       b: () => Bp,
+       e: () => Ip
+     });
+     var Zp = gp(43031),
+       Tp = gp(42983),
+       zp = gp(6558),
+       Op = gp(1050),
+       Dp = gp(40831),
+       ap = gp(43e3);
+     async function Bp(pp, op) {
+       return await Promise.all([(0, zp.f)(void 0, !0), (0, Op.o)()]), (0, ap.c)(), (0, ap.e)(), (0, Zp.q)(pp, Tp.g, {
+         ...op,
+         memoryMaximumBytes: (0, Dp.p)()
+       })
+     }
+     async function Ip() {
+ ... (14 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L29-L30` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L56-L58) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L29-L30)

```diff
-       o: () => WT,
-       p: () => mT
+       q: () => ip,
+       r: () => rp,
+       u: () => Vp
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L32-L33` → after: `L60-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L60-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L60-L70) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L32-L33)

```diff
-     var dT = NT(884),
-       yT = NT(6587);
+     var Zp = gp(3339),
+       Tp = gp(3350),
+       zp = gp(40575),
+       Op = gp(9293),
+       Dp = gp(7247),
+       ap = gp(43008);
+     let Bp = null,
+       Ip = !1;
+     const lp = new Map,
+       bp = new Map;
+     let jp = null;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L36` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L73-L75) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L36)

```diff
-       return xT(TT) === dT.c.gameOrPluginOnPlayerAuthRejected.code
+       const op = op => pp.filter((pp => lp.get(pp)?.state === op)).length,
+         gp = op("compiled");
+       return gp > 0 && gp === pp.length ? "compiled" : gp + op("compiling") > 0 ? "compiling" : "none"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L39-L40` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L78-L79) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L39-L40)

```diff
-     function xT(TT) {
-       return "object" === typeof TT && null !== TT ? TT.code : void 0
+     function Cp() {
+       return jp ?? qp([...lp.keys()])
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L44-L45` → after: `L82-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L82-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L82-L87) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L44-L45)

```diff
-     function GT(TT) {
-       return "refused" === (null === TT || void 0 === TT ? void 0 : TT.at) && YT.has(TT.code)
+     function ip(pp, op, gp) {
+       if (null === Bp) Bp = Sp(pp, op, gp?.memoryMaximumBytes);
+       else if (function(pp, op, gp) {
+           op !== pp.build ? console.warn(`Bloxd wasm: ${op.name} was asked for after ${pp.build.name} started loading, which this thread keeps`) : gp.name !== pp.workers.name && console.warn(`Bloxd wasm: ${gp.name} was asked for workers after ${pp.workers.name}, which this thread … [truncated]
+         }(Bp, pp, op), Bp.recycled && null !== Bp.Ol.compiled) return Bp = dp(Bp.build, Bp.workers, Bp.Ol.compiled, gp?.memoryMaximumBytes ?? Bp.memoryMaximumBytes), Bp.loaded;
+       return gp?.reloadFailedDownload && !Ip && (0, Zp.W)() && (Ip = !0, Bp = Sp(Bp.build, Bp.workers, Bp.memoryMaximumBytes)), Bp.loaded
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L50` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L91) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L50)

```diff
-       return oT++, 1 === oT ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+       return null !== Bp && !Bp.recycled && null !== Bp.Ol.compiled && "ready" === (0, Zp.u)() && (0, Zp.g)() === Bp.build && "function" === typeof Bp.build.bindings.qb
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L53-L55` → after: `L94-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L94-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L94-L101) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L53-L55)

```diff
-     function hT(TT) {
-       var wT;
-       return null !== (wT = Object.keys(yT.e).find((wT => yT.e[wT] === TT))) && void 0 !== wT ? wT : null
+     function rp() {
+       return !(null === Bp || !Up()) && (Bp.build.bindings.qb(), (0, Zp.Y)(), bp.clear(), Bp = {
+         ...Bp,
+         loaded: (0, Tp.i)((pp => {
+           pp(!1)
+         })),
+         recycled: !0
+       }, !0)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L58-L65` → after: `L104-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L104-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L104-L121) · [Before (L58-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L58-L65)

```diff
-     function mT(TT) {
-       return "notWhitelisted" === TT ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const WT = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+     function dp(pp, op, gp, Tp) {
+       const zp = (0, Zp.G)((() => ((0, Dp.r)(), bp.clear(), bp.set(pp.name, {
+         path: "Ol",
+         ms: 0
+       }), bp.set(op.name, {
+         path: "Ol",
+         ms: 0
+       }), Promise.resolve(gp))), pp, Tp);
+       return {
+         build: pp,
+         workers: op,
+         memoryMaximumBytes: Tp,
+         loaded: zp,
+         Ol: {
+           compiled: gp
+         },
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L67-L68` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L123) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L67-L68)

```diff
-   },
-   37141: (TT, wT, NT) => {
+ 
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L70-L138` → after: `L125-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L125-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L125-L134) · [Before (L70-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L70-L138)

```diff
-       return String(TT).replace(/\d/g, (TT => String.fromCharCode(97 + Number(TT))))
-     }
-     NT.d(wT, {
-       c: () => dT
-     })
-   },
-   39900: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => rT,
-       i: () => xT
-     });
-     var dT = NT(39890);
-     const yT = ["boot", "core_ready", "joined"];
-     class rT {
-       constructor(TT, wT) {
-         let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
- ... (53 more removed lines; see GitHub link above)
+       if (null === Bp) return (0, Tp.i)((pp => {
+         pp(!1)
+       }));
+       if (!Bp.recycled && (0, Zp.U)()) {
+         const {
+           build: op,
+           workers: gp,
+           Ol: Zp
+         } = Bp, Tp = pp ?? Bp.memoryMaximumBytes;
+         Bp = null === Zp.compiled ? Sp(op, gp, Tp) : dp(op, gp, Zp.compiled, Tp)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L143-L156` → after: `L140-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L140-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L140-L170) · [Before (L143-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L143-L156)

```diff
-       const NT = [
-         ["", `boot unshown, ${TT.step}, ended ${TT.end}`], ...wT.matchmaking ? [
-           [", ", "matchmaking"]
-         ] : [], ...wT.pack ? [
-           [", ", "pack"]
-         ] : [], ..."none" === wT.videoAd ? [] : [
-           [", ", `ad:${wT.videoAd}`]
-         ],
-         [", ", `step visible ${(0,dT.m)(TT.stepVisibleMs)}`],
-         [", ", `visible ${(0,dT.m)(TT.visibleMs)}`], ...TT.page.split(" ").filter((TT => "" !== TT)).map(((TT, wT) => [0 === wT ? ", " : " ", TT])), [", ", `waited ${(0,dT.m)(TT.waitedMs)}`], ...TT.hides > 0 ? [
-           [", ", "hid"]
-         ] : []
-       ];
-       return (0, dT.i)(NT)
+       if (null !== Bp) return (0, Tp.f)([]);
+       const gp = pp.filter((pp => !lp.has(pp.name))).map((pp => {
+         const gp = new AbortController,
+           Zp = () => {
+             Dp.downloaded = !1, null !== Bp && gp.abort()
+           },
+           Dp = {
+             compiled: (0, zp.e)((() => (0, ap.e)(pp, (0, Op.b)(pp.name, "ahead"), {
+               priority: op,
+               Qo: gp.signal,
+               onDownloaded: () => {
+                 Dp.downloaded = !0
+               },
+               onRefetch: Zp,
+               retries: {
+                 onRetry: Zp
+ ... (15 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L169-L170` → after: `L173-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L173-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L173-L193) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L169-L170)

```diff
-     function rT(TT) {
-       const wT = TT.endsWith(dT.l);
+     function Sp(pp, op, gp) {
+       jp ??= qp(op.name === pp.name ? [pp.name] : [pp.name, op.name]);
+       const zp = {
+           compiled: null
+         },
+         Op = (0, Zp.G)((async () => {
+           (0, Dp.r)(), bp.clear();
+           const gp = Fp(pp),
+             Zp = op.name === pp.name ? gp : Fp(op);
+           for (const {
+               cancel: pp
+             }
+             of lp.values()) pp.abort();
+           lp.clear(), await (0, Tp.f)([gp, Zp]);
+           const Op = await gp,
+             ap = await Zp;
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L172-L173` → after: `L195-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L195-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L195-L200) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L172-L173)

```diff
-         text: (wT ? TT.slice(0, -dT.l.length) : TT) || null,
-         dropsCache: wT
+         build: pp,
+         workers: op,
+         memoryMaximumBytes: gp,
+         loaded: Op,
+         Ol: zp,
+         recycled: !1
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L178-L180` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L204-L205) · [Before (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L178-L180)

```diff
-     function YT(TT, wT) {
-       const NT = oT(TT);
-       return null !== NT.name && "" === dT.c[NT.name].text && null !== wT ? wT : NT.reason
+     function Rp(pp) {
+       return bp.get(pp)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L185-L195` → after: `L209-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L209-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L209-L236) · [Before (L185-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L185-L195)

```diff
-       var wT;
-       let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const rT = null !== (wT = Object.keys(dT.c).find((wT => dT.c[wT].code === TT))) && void 0 !== wT ? wT : null;
-       if (null === rT) return {
-         code: TT,
-         name: rT,
-         reason: null !== NT && void 0 !== NT ? NT : `${xT}\nCode: ${TT}`,
-         canReconnect: !1,
-         automaticallyReconnect: !1,
-         requiresRefresh: !1
-       };
+       let op = performance.now();
+       const gp = lp.get(pp.name);
+       lp.delete(pp.name);
+       const Zp = !0 === gp?.downloaded ? gp : void 0;
+       return void 0 !== gp && void 0 === Zp && gp.cancel.abort(), (0, Tp.i)(((gp, Op) => {
+         const Dp = (Zp, Tp) => {
+             bp.set(pp.name, {
+               path: Tp,
+               ms: performance.now() - op
+             }), gp(Zp)
+           },
+           ap = () => {
+             (0, Tp.p)(yp(pp, "load", {}, (() => {
+               (0, zp.l)() && (op = performance.now())
+             })), (pp => {
+               let {
+ ... (12 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L197-L207` → after: `L238-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L238-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L238-L248) · [Before (L197-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L197-L207)

```diff
-         text: YT,
-         canReconnect: oT = !1
-       } = dT.c[rT], VT = TT === dT.c.outdatedVersion.code || TT === dT.c.loadRecaptchaError.code;
-       return {
-         code: TT,
-         name: rT,
-         reason: "" !== YT ? YT : null !== NT && void 0 !== NT ? NT : TT === dT.c.gameOrPluginKick.code ? GT : `Code: ${TT}`,
-         canReconnect: oT,
-         automaticallyReconnect: (0, yT.u)(TT),
-         requiresRefresh: VT
-       }
+         module: gp
+       } = await yp(pp, "optional", {
+         retries: op
+       });
+       return gp
+     }
+     async function yp(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         Zp = arguments.length > 3 ? arguments[3] : void 0;
+       const Tp = () => (Zp?.(), (0, ap.g)(pp, (0, Op.b)(pp.name, op), gp));
+       return await ("optional" === op ? (0, zp.i)(Tp) : (0, zp.e)(Tp))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L210` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L251) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L210)

```diff
-   39863: (TT, wT, NT) => {
+   42983: (pp, op, gp) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L212-L217` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L253-L254) · [Before (L212-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L212-L217)

```diff
-       d: () => dT,
-       g: () => VT,
-       h: () => xT,
-       l: () => yT,
-       m: () => YT,
-       p: () => oT
+       c: () => Tp,
+       g: () => Zp
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L219-L221` → after: `L256-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L256-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L256-L265) · [Before (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L219-L221)

```diff
-     class dT extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
+     const Zp = {
+       name: "bloxd_wasm_workers",
+       url: function() {
+         return new gp.U(gp(42991))
+       }
+     };
+     const Tp = {
+       name: "bloxd_wasm_models",
+       url: function() {
+         return new gp.U(gp(42997))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L225-L226` → after: `L279-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L279-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L279-L288) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L225-L226)

```diff
-     function yT(TT) {
-       return TT instanceof RangeError && /call stack/i.test(TT.message) || TT instanceof Error && "InternalError" === TT.name && /recursion/i.test(TT.message)
+     function zp() {
+       if (null === Tp) {
+         const pp = (0, Zp.i)((pp => {
+           pp()
+         }));
+         Tp = {
+           core: pp,
+           optional: pp
+         }
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L231-L232` → after: `L292-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L292-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L292-L297) · [Before (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L231-L232)

```diff
-       var wT;
-       return TT instanceof WebAssembly.RuntimeError || TT instanceof dT || yT(TT) && rT.test(null !== (wT = TT.stack) && void 0 !== wT ? wT : "")
+       return (0, Zp.i)((op => {
+         const gp = () => {
+           op()
+         };
+         (0, Zp.p)(pp, gp, gp)
+       }))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L236-L237` → after: `L301-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L301-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L301-L311) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L236-L237)

```diff
-       if (xT(TT)) throw TT;
-       console.error(wT, TT)
+       return (0, Zp.i)(((gp, Tp) => {
+         const zp = () => {
+           let pp;
+           try {
+             pp = op()
+           } catch (zp) {
+             return void Tp(zp)
+           }(0, Zp.p)(pp, gp, Tp)
+         };
+         (0, Zp.p)(pp, zp, zp)
+       }))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L240-L241` → after: `L314-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L314-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L314-L317) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L240-L241)

```diff
-     function GT(TT, wT, NT, yT, rT) {
-       if (wT % yT !== 0 || wT + NT > TT.byteLength) throw new dT(`${rT}: ${NT} bytes at ${wT}, ${yT}-aligned, outside ${TT.byteLength} bytes of memory`)
+     function ap(pp) {
+       if (null === Tp) return pp();
+       const op = Dp(Tp.core, pp);
+       return Tp.core = Op(op), op
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L244-L245` → after: `L320-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L320-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L320-L342) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L244-L245)

```diff
-     function oT(TT, wT, NT, dT, yT) {
-       return 0 === NT ? null : (GT(wT, NT, dT * TT.BYTES_PER_ELEMENT, TT.BYTES_PER_ELEMENT, yT), new TT(wT, NT, dT))
+     function Bp(pp) {
+       if (null === Tp) return pp();
+       const op = Tp.optional,
+         gp = Dp((0, Zp.i)((pp => {
+           const gp = () => {
+               pp()
+             },
+             zp = () => {
+               (0, Zp.p)((0, Zp.i)((pp => {
+                 const op = () => {
+                   const gp = Tp?.core;
+                   if (void 0 === gp) return void pp();
+                   const zp = () => {
+                     Tp?.core === gp ? pp() : op()
+                   };
+                   (0, Zp.p)(gp, zp, zp)
+ ... (7 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L248-L249` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L345-L346) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L248-L249)

```diff
-     function VT(TT, wT, NT, dT, yT) {
-       return 0 === wT ? null : (GT(TT, wT, NT, dT, yT), new DataView(TT, wT, NT))
+     function Ip() {
+       return null !== Tp
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L252` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L349) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L252)

```diff
-   39977: (TT, wT, NT) => {
+   9293: (pp, op, gp) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L254` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L351) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L254)

```diff
-       e: () => dT
+       b: () => Op
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L257-L266` → after: `L355-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L355-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L355-L381) · [Before (L257-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L257-L266)

```diff
-       destroy_stage_0: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAK0lEQVQYlWP8//8/IwMewIRPknQFjIyM/wmaYGdn9w9FE7IjYSagiFHsCwCM7A/Ccc+NjAAAAABJRU5ErkJggg==",
-       destroy_stage_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAQklEQVQYlYWPMQ4AIAgDOeO7+v9XWScMOGinpjmgYJt4aKQB/ASqKtwASeuGZxrbAEhyRJxe1JJ1debtRIZt6PfmBqYNG36KBWHbAAAAAElFTkSuQmCC",
-       destroy_stage_2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAARUlEQVQYlYWPwQnAMAwDdaVr2ftPVfWVIBJC9DI6LMvYRpIAjzn1rMaq9wQAbwnd/SWUJNkmb1eVkx07zPK5PaLTu37xA3+wH3UI6vmHAAAAAElFTkSuQmCC",
-       destroy_stage_3: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAASUlEQVQYlW2PwQ3AMAjEfFXXYv+x3A+pSNqT+IBPMlEDkEQ6awdwMaJGzYTfVJUL4GydUFW5AbM5j2o+DrMEcE+g5dKzf/FrDjw47TfQdOS/BAAAAABJRU5ErkJggg==",
-       destroy_stage_4: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATklEQVQYlYWPsRHDQAzDQF/W4u8/lZEmn5PtwuwkETwqagCSyE97B3AwpEbNNH8A1lpn2wvwN824tqpp6yN2G+dRzaPDhLgPm56peXvzC7EqSTSAXQcxAAAAAElFTkSuQmCC",
-       destroy_stage_5: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATElEQVQYlW2PwREAMQgCIX1p/1Xd3idmNBN/iotowJJkG+2q2WkARwRD2LUkKTO/m44I7mWVyxDrxIsEvCqg7ZOhAyNx0d3Vrzc7+AM+lEvjLYgPSwAAAABJRU5ErkJggg==",
-       destroy_stage_6: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAT0lEQVQYlW2PyQ2AQAwDx9tXtv+qGD4ERQt+RY7lI2oAksiD5gBWH1WlGjUtTuIC2HtfHHi5qvJ0mRxt27nzqWZ1VhJnuU/Js8u77m/mFNyVEDqzHRw/iwAAAABJRU5ErkJggg==",
-       destroy_stage_7: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAJklEQVQYlWNgQAK2trb/GXABXJIsuCThYsiSMDZBq7AqoEw3Pp0AAAYX+aJ4oVQAAAAASUVORK5CYII=",
-       destroy_stage_8: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAUUlEQVQYlV2PwQ3AMAwCoepazvDJXr1+apWEl40BYQHWh6pCAcACDLiq6DlFtySNMZ4kt6RcOiW5LdI2eZxzXmpBurPLVqjda60/Ob84uwB+AVXlTrnZ3+XVAAAAAElFTkSuQmCC",
-       destroy_stage_9: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAUElEQVQYlW2OyQ3AMAgEhyhtQfF2X9m8IKvIvBDMHkgKSQGQmcJGUtBAZsr3hm6Aqnr4zUBOt4vfJh8gIuTPtdZFK1ztXUbtcXvvz/nU3F1eyBpW2eqlL9QAAAAASUVORK5CYII="
+       bloxd_wasm: () => "55fdb021467d36a07712fe136c0c80dd0450a34a7ddfbc2abb48f78265fb37f5",
+       bloxd_wasm_client: () => "8b297022599d52e29b8a0d0980090f094ec2b07948c0bc5fdf5a21e1d25d6d3f",
+       bloxd_wasm_workers: () => "c770fd42c79efd6c4991b154ecafdf0518e2b3d77e6a84784d0b0d9820e5495d",
+       bloxd_wasm_models: () => "bdffb2cbeabc3ab55c8806f78f63bd530efe0a0e94623504f59264f7709959f5",
+       bloxd_wasm_webgpu: () => "de6d6369c90d8911c865893bc37a0280d65b1999a747bd9f334eec26275447ed",
+       bloxd_wasm_webgl: () => "982aa9c3cfbd6ed204b778535cbf7a698dfa5a72cd138f4f6082a9ec21672dc2",
+       bloxd_wasm_webgl1: () => "4615864545992fbf9bfaa5170ecb052cb228af9577d0c8e233dfa3d6a8ad4355",
+       bloxd_wasm_replay: () => "ccf207f8bf8ca12e5243cdec6b380199b3904725f065ef2e84bebcb11c1d97b0",
+       bloxd_wasm_recorder: () => "b770fe20fb1b1280c1317ce4816e5b769992031aeb79ec90f9af6d4b883cf9d4",
+       bloxd_wasm_anim: () => "4939c3a337ccc020cdf13410737fe79f04ccd8b257bee4916a4f5997c01599bb",
+       bloxd_wasm_textures: () => "cf1858202e8af4636fc6726370d503264042a1758c31a35f28da180be60b8ea6",
+       bloxd_wasm_shader_pack: () => "9bc3d7b9a6a557d2fc0a5196a839697ff6e186b74e20ed04c7ad59eeae0d9070"
+     };
+     var zp = gp(7247);
+ 
+     function Op(pp, op) {
+ ... (11 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L269` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L384) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L269)

```diff
-   39837: (TT, wT, NT) => {
+   43010: (pp, op, gp) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L271` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L386) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L271)

```diff
-       d: () => BT,
+       b: () => Ip,
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L274` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L389) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L274)

```diff
-       k: () => hT
+       h: () => ap
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L276-L281` → after: `L391-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L391-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L391-L395) · [Before (L276-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L276-L281)

```diff
-     const dT = 2e3,
-       yT = "unavailable";
-     let rT = () => Promise.resolve().then((() => NT(2286))),
-       xT = null,
-       YT = null,
-       GT = oT();
+     var Zp = gp(3347),
+       Tp = gp(3341),
+       zp = gp(43018);
+     const Op = new Map;
+     let Dp = null;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L283-L292` → after: `L397-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L397-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L397-L410) · [Before (L283-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L283-L292)

```diff
-     function oT() {
-       let TT = () => {};
-       return {
-         promise: new Promise((wT => {
-           TT = () => {
-             wT(null)
-           }
-         })),
-         resolve: TT
-       }
+     function ap(pp) {
+       const op = pp.url();
+       Op.set(op.href, {
+         url: op,
+         replace: !0 === Op.get(op.href)?.replace
+       })
+     }
+ 
+     function Bp(pp) {
+       const op = pp.url();
+       (0, zp.g)(op), Op.set(op.href, {
+         url: op,
+         replace: !0
+       })
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L296-L302` → after: `L414-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L414-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L414-L422) · [Before (L296-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L296-L302)

```diff
-       if (null === xT) {
-         const TT = rT();
-         xT = TT, TT.then((wT => {
-           xT === TT && (YT = wT)
-         }), (() => {
-           xT === TT && (xT = null)
-         }))
+       let pp = 0;
+       for (const {
+           url: op,
+           replace: gp
+         }
+         of Op.values())(0, zp.f)(op, gp) && pp++;
+       return {
+         due: Op.size - pp,
+         filledBefore: pp
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L308` → after: `L427-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L427-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L427-L452) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L308)

```diff
-       VT().catch((() => {}))
+       return Dp ??= async function() {
+         const pp = {
+           downloaded: 0,
+           failed: 0
+         };
+         for (const [gp, {
+             url: Dp,
+             replace: ap
+           }] of [...Op])
+           if ((0, zp.f)(Dp, ap)) Op.delete(gp);
+           else {
+             try {
+               await (0, Tp.E)(Dp, {
+                 priority: "low",
+                 cache: ap ? "reload" : "default",
+                 keep: !1
+ ... (10 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L311-L312` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L467-L468) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L311-L312)

```diff
-     function mT() {
-       GT.resolve()
+     function Op(pp) {
+       return pp.pathname.slice(pp.pathname.lastIndexOf("/") + 1)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L315-L327` → after: `L471-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L471-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L471-L477) · [Before (L315-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L315-L327)

```diff
-     function WT(TT, wT, NT, dT) {
-       if (null === TT) return {
-         errorKind: wT,
-         fingerprint: yT,
-         dedupe: `${wT}|${dT}`
-       };
-       const {
-         fingerprint: rT
-       } = TT.clientErrorKey(wT, NT, dT);
-       return {
-         errorKind: wT,
-         fingerprint: rT,
-         dedupe: rT
+     function Dp(pp) {
+       try {
+         if ("undefined" === typeof localStorage) return null;
+         const op = JSON.parse(localStorage.getItem(pp) ?? "[]");
+         return Array.isArray(op) ? op.filter((pp => "string" === typeof pp)) : []
+       } catch (op) {
+         return console.warn(`Bloxd wasm: the record ${pp} could not be read: taking it as empty`, op), null
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L331-L340` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L481) · [Before (L331-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L331-L340)

```diff
-     function BT(TT, wT, NT, dT) {
-       return null === YT ? dT ? (hT(), WT(null, TT, wT, NT)) : null : WT(YT, TT, wT, NT)
-     }
-     async function FT(TT, wT, NT) {
-       let yT;
-       const rT = new Promise((TT => {
-         yT = setTimeout((() => {
-           TT(null)
-         }), dT)
-       }));
+     function ap(pp, op, gp) {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L342-L346` → after: `L483-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L483-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L483-L485) · [Before (L342-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L342-L346)

```diff
-         return WT(await Promise.race([VT(), rT, GT.promise]), TT, wT, NT)
-       } catch {
-         return WT(null, TT, wT, NT)
-       } finally {
-         clearTimeout(yT)
+         localStorage.setItem(pp, JSON.stringify(op.slice(-zp)))
+       } catch (Zp) {
+         console.warn(`Bloxd wasm: ${gp}`, Zp)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L516-L542` → after: `L489-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L489-L490) · [Before (L516-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L516-L542)

```diff
-     function Fw(TT, wT, NT, dT) {
-       let {
-         backend: yT,
-         adPreload: rT,
-         coreRecycles: xT
-       } = NT;
-       const {
-         kind: GT,
-         code: oT,
-         site: hT,
-         fatal: mT,
-         details: WT
-       } = TT;
-       if (!mT)
-         if (null === dT || (0, VT.e)(dT.errorKind) || Ww.has(dT.dedupe)) {
-           if (mw >= hw) return;
- ... (11 more removed lines; see GitHub link above)
+     function Bp(pp, op) {
+       return pp.filter((pp => pp !== op))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L546-L548` → after: `L493-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L493-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L493-L495) · [Before (L546-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L546-L548)

```diff
-     function Sw(TT) {
-       const wT = Rw;
-       return Rw = TT, wT
+     function Ip(pp, op, gp) {
+       const Zp = Dp(pp);
+       null !== Zp && ap(pp, [...Bp(Zp, op), op], gp)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L553-L554` → after: `L499-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L499-L501) · [Before (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L553-L554)

```diff
-       const wT = Aw;
-       return Aw = TT, wT
+       return function(pp, op) {
+         return Dp(pp)?.includes(Op(op)) ?? !1
+       }(Zp, pp)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L561` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L505) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L561)

```diff
-       Mw = TT
+       Ip(Zp, Op(pp), `${Op(pp)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L565` → after: `L509-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L509-L511) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L565)

```diff
-       uw = TT
+       const op = Dp(Zp),
+         gp = Op(pp);
+       !0 === op?.includes(gp) && ap(Zp, Bp(op, gp), `${gp} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L568-L569` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L514-L515) · [Before (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L568-L569)

```diff
-     function Uw(TT) {
-       fw = TT
+     function qp(pp, op) {
+       return op ? `${Op(pp)}#replace` : Op(pp)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L612-L613` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L518-L519) · [Before (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L612-L613)

```diff
-     function Lw(TT) {
-       return ew.has(TT) || gw.has(TT)
+     function Cp(pp, op) {
+       return Dp(Tp)?.includes(qp(pp, op)) ?? !1
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L624-L628` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L523) · [Before (L624-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L624-L628)

```diff
-       const NT = Object.assign(new Error(`${TT.code}: ${TT.message}`), {
-         name: "WasmClientCrash",
-         cause: null !== wT && void 0 !== wT ? wT : void 0
-       });
-       return wT instanceof Error && wT.stack && (NT.stack = wT.stack), NT
+       Ip(Tp, qp(pp, op), `${Op(pp)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), bp(pp)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L631-L3531` → after: `L555-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L555-L556) · [Before (L631-L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L631-L3531)

```diff
-     function aw(TT) {
-       var wT, dT;
-       const {
-         kind: yT,
-         code: rT,
-         site: xT,
-         fatal: YT,
-         message: oT,
-         error: VT
-       } = TT, hT = !1 !== TT.toTransport && !gw.has(yT), mT = !YT && hT && !ew.has(yT), WT = {
-         kind: yT,
-         code: rT,
-         site: xT,
-         fatal: YT,
-         message: oT,
-         details: null !== (wT = TT.details) && void 0 !== wT ? wT : {}
- ... (2885 more removed lines; see GitHub link above)
+     function rp() {
+       return ip && !Up
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L3537-L3594` → after: `L559-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L559-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L559-L567) · [Before (L3537-L3594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L3537-L3594)

```diff
-       constructor(TT) {
-         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BT,
-           NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
-         this.core = TT, this.retryMs = wT, this.keepBelow = NT, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
-       }
-       async swap(TT) {
-         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oT,
-           NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const dT = ++this.started,
-           yT = {
-             decode: NT.decode,
-             wholeAtlas: NT.wholeAtlas
-           };
-         return this.loadAndHandOver(wT, yT, TT, (() => {
-           var TT;
-           return dT < this.landed || !1 === (null === (TT = NT.wanted) || void 0 === TT ? void 0 : TT.call(NT))
- ... (42 more removed lines; see GitHub link above)
+       worker = null;
+       failed = !1;
+       constructor() {
+         if (rp()) try {
+           this.worker = vp(), Bp(jp, this.worker, ["error", () => {
+             this.failed = !0
+           }])
+         } catch {
+           this.stop()
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L3597-L3598` → after: `L570-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L570-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L570-L577) · [Before (L3597-L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L3597-L3598)

```diff
-       stopped() {
-         return !0 === this.core.isStopped
+       take() {
+         const pp = this.worker;
+         if (this.worker = null, null !== pp && this.failed) throw Bp(bp, pp, []), new Error("it did not run");
+         return pp
+       }
+       stop() {
+         const pp = this.worker;
+         this.worker = null, null !== pp && Bp(bp, pp, [])
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L3600-L3606` → after: `L579-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L579-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L579-L584) · [Before (L3600-L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L3600-L3606)

```diff
-       async loadAndHandOver(TT, wT, NT, dT) {
-         let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-         if (this.stopped()) return null;
-         const rT = this.core.terrainTextureNames();
-         var xT;
-         if (0 === rT.length) return null === (xT = yT.onTaken) || void 0 === xT || xT.call(yT, null, new Set), !0;
-         let YT, oT;
+     }
+     class Vp {
+       decoded;
+       worker;
+       reject;
+       constructor(pp, op, gp, Op, Dp) {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L3608` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L586) · [Before (L3608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L3608)

```diff
-           YT = await TT(), oT = await WT(rT, YT, wT.decode)
+           this.worker = Dp?.take() ?? vp()
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L3610-L3614` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L588) · [Before (L3610-L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L3610-L3614)

```diff
-           return dT() ? null : (NT({
-             name: null,
-             url: null,
-             error: RT
-           }), !1)
+           throw Up = !0, new Error(`The zstd decoder's worker did not start: ${(0,Zp.h)(Ip)}`)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L3616-L3638` → after: `L590-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L590-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L590-L603) · [Before (L3616-L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L3616-L3638)

```diff
-         if (dT() || this.stopped()) return null;
-         for (const GT of oT.failures) NT(GT);
-         const VT = yT.allOrNothingExcept;
-         if (void 0 !== VT && oT.failures.some((TT => {
-             let {
-               name: wT
-             } = TT;
-             return null === wT || !VT.has(wT)
-           })) || !0 === wT.wholeAtlas && oT.failures.some((TT => {
-             let {
-               name: wT
-             } = TT;
-             return null === wT || null !== GT(wT)
-           }))) return !1;
-         const {
-           handOver: hT
- ... (7 more removed lines; see GitHub link above)
+         const ap = this.worker;
+         this.decoded = (0, zp.i)(((op, zp) => {
+           this.reject = zp;
+           const Dp = (pp, op) => {
+             Bp(jp, ap, [pp, op])
+           };
+           Dp("message", (pp => {
+             Op();
+             try {
+               const zp = Bp(qp, pp, []);
+               if (!0 === zp) op();
+               else {
+                 if ("string" === typeof zp) throw zp.startsWith(Zp.e) && (Up = !0), new Error(zp);
+                 gp(zp, Bp(Tp.s, zp, []))
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L3640-L3643` → after: `L605-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L605-L606) · [Before (L3640-L3643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L3640-L3643)

```diff
-               of TT) {
-               const TT = dT;
-               var NT;
-               if (!TT.detached) null === (NT = TT.transfer) || void 0 === NT || NT.call(TT, 0)
+             } catch (Ip) {
+               zp(Ip)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L3645-L3701` → after: `L608-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L608-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L608-L615) · [Before (L3645-L3701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L3645-L3701)

```diff
-           }(hT.textures, YT.heldUntil)
-         });
-         if (BT) {
-           var FT;
-           const TT = new Set(oT.failures.flatMap((TT => {
-             let {
-               name: wT
-             } = TT;
-             return null === wT ? [] : [wT]
-           })));
-           null === (FT = yT.onTaken) || void 0 === FT || FT.call(yT, mT ? hT : null, TT)
-         }
-         return BT
-       }
-     }
-   },
- ... (41 more removed lines; see GitHub link above)
+           })), Dp("error", (() => {
+             Up = !0, zp(new Error("The zstd decoder's worker did not run"))
+           })), Dp("messageerror", (() => {
+             zp(new Error(`${pp}'s decoder sent a piece that could not be read`))
+           }))
+         })), (0, Tp.Q)(this.decoded), Bp(lp, ap, [
+           [pp, op]
+         ])
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L3703-L3708` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L617-L618) · [Before (L3703-L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L3703-L3708)

```diff
-     }
- 
-     function xT(TT, wT) {
-       return {
-         ...rT(TT, wT),
-         help: wT ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${TT}StillHelp`
+       push(pp) {
+         Bp(lp, this.worker, [pp, [Bp(Cp, pp, [])]])
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L3710-L3720` → after: `L620-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L620-L621) · [Before (L3710-L3720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L3710-L3720)

```diff
-     }
- 
-     function YT(TT) {
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${TT}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
+       end() {
+         Bp(lp, this.worker, [null])
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L3722-L3734` → after: `L623-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L623-L624) · [Before (L3722-L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L3722-L3734)

```diff
-     }
- 
-     function GT(TT, wT) {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: wT ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: TT.code
-         },
-         discordLink: wT,
-         confirm: "general:reload",
-         cancel: "general:back"
+       markWorkerFailed() {
+         Up = !0
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L3736-L3746` → after: `L626-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L626-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L626-L627) · [Before (L3736-L3746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L3736-L3746)

```diff
-     }
- 
-     function oT() {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
+       fail(pp) {
+         this.reject(pp), this.terminate()
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L3748-L3760` → after: `L629-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L629-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L629-L630) · [Before (L3748-L3760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L3748-L3760)

```diff
-     }
- 
-     function VT(TT, wT, NT) {
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: NT ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: TT.reason
-         },
-         discordLink: null === TT.name,
-         confirm: wT ? "general:reconnect" : TT.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
+       terminate() {
+         Bp(bp, this.worker, [])
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L3779-L3785` → after: `L635-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L635-L639) · [Before (L3779-L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L3779-L3785)

```diff
-       if (null === YT) try {
-         TT = (0, dT.getBrowserName)(), wT = (0, dT.getBrowserVersion)(), NT = (0, dT.getOperatingSystem)(), yT = (0, dT.getOperatingSystemVersion)(), YT = `${TT.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===wT?"unknown":xT(wT)}-${NT}${void 0===yT?"":`_${xT(yT)}`}`
-       } catch (rT) {
-         console.warn("The user agent couldn't be read for its browser code", rT), YT = "unknown"
-       }
-       var TT, wT, NT, yT;
-       return YT
+       if (globalThis.Worker !== Ip) throw new Error("Worker is not the one the page loaded with");
+       return new Worker(new URL(gp.p + gp.u(92), gp.b), {
+         name: "wasmZstdDecoder",
+         type: "module"
+       })
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L3787-L3812` → after: `L641-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L641-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L641-L652) · [Before (L3787-L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L3787-L3812)

```diff
- 
-     function oT() {
-       let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
-       const wT = `WGPU-${GT()}`,
-         dT = (TT, dT) => {
-           const {
-             reason: xT,
-             message: YT
-           } = dT, GT = String(YT);
-           if ((0, yT.q)(xT, GT)) return;
-           const oT = {
-             pipeline: null !== TT && void 0 !== TT ? TT : "",
-             reason: String(xT),
-             browserMessage: GT
-           };
-           Promise.resolve().then((() => NT(39829))).then((TT => {
- ... (10 more removed lines; see GitHub link above)
+     const Sp = Reflect.apply,
+       Rp = ArrayBuffer,
+       Fp = "undefined" === typeof Response ? void 0 : Response,
+       Ap = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
+       yp = function() {
+         let pp;
+         void 0 !== Ap && new Ap({
+           __proto__: null,
+           start(op) {
+             const {
+               enqueue: gp,
+               close: Zp,
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L3814-L3823` → after: `L654-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L654-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L654-L721) · [Before (L3814-L3823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L3814-L3823)

```diff
-             })
-           })).catch((TT => {
-             console.warn("A rejected WebGPU pipeline compile couldn't be reported", TT)
-           }))
-         },
-         xT = TT.createRenderPipelineAsync;
-       TT.createRenderPipelineAsync = function(TT) {
-         return xT.call(this, TT).catch((wT => {
-           throw dT(TT.label, wT), wT
-         }))
+             } = Object.getPrototypeOf(op);
+             pp = {
+               enqueue: gp,
+               close: Zp,
+               error: Tp
+             }
+           }
+         }, {
+           __proto__: null
+         });
+         return pp
+       }(),
+       sp = function() {
+         try {
+           return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== yp && (0, ap.g)(Fp, "Response", !0) && (0, ap.g)(Ap, "ReadableStream", !0) && (0, ap.g)(yp.enqueue, "enqueue") && (0, ap.g)(yp.close, "close") && (0, ap.g)(yp.e … [truncated]
+         } catch {
+ ... (52 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L3825-L3829` → after: `L723-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L723-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L723-L727) · [Before (L3825-L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L3825-L3829)

```diff
-       const YT = TT.createComputePipelineAsync;
-       TT.createComputePipelineAsync = function(TT) {
-         return YT.call(this, TT).catch((wT => {
-           throw dT(TT.label, wT), wT
-         }))
+       let dp, vp;
+       try {
+         dp = new Vp(pp, op, rp, Op, Bp)
+       } catch (Mp) {
+         throw ip(Mp), Mp
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L3831-L3877` → after: `L729-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L729-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L729-L785) · [Before (L3831-L3877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L3831-L3877)

```diff
-     }
-   },
-   9050: (TT, wT, NT) => {
-     NT.d(wT, {
-       d: () => bT,
-       h: () => gT,
-       i: () => XT,
-       j: () => kT
-     });
-     var dT = NT(5391);
-     const yT = 8,
-       rT = 3,
-       xT = 1,
-       YT = 2,
-       GT = 4,
-       oT = 8,
- ... (31 more removed lines; see GitHub link above)
+       const sp = pp => {
+         dp.fail(pp), void 0 !== vp && Lp(vp)
+       };
+       let Jp = !1;
+       gp.addEventListener("abort", (() => {
+         Jp && dp.markWorkerFailed(), sp(new Error(`${pp} stalled`))
+       }), {
+         once: !0
+       }), (0, zp.p)(bp, (() => {}), sp);
+       try {
+         let ap;
+         try {
+           ap = await fetch(pp, {
+             signal: gp
+           })
+         } catch (Mp) {
+ ... (41 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L3882-L3893` → after: `L799-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L799-L801) · [Before (L3882-L3893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L3882-L3893)

```diff
-       return Number(TT.strict) * dT.d.length + dT.d.indexOf(TT.program)
-     }
- 
-     function UT(TT) {
-       return "" === TT ? [] : TT.split(" ")
-     }
- 
-     function lT(TT) {
-       if (null === TT) return 0;
-       if (TT === dT.i) return BT;
-       if (TT === dT.g) return FT;
-       throw new Error(`"${TT}" is not what bloxdSky calls`)
+       try {
+         (0, Tp.Q)(pp.cancel())
+       } catch {}
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L3896-L3913` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L807-L808) · [Before (L3896-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L3896-L3913)

```diff
-     function bT(TT) {
-       const wT = {
-         variantFlags: new Uint16Array(yT),
-         hooks: new Uint8Array(yT * rT),
-         moduleCodes: Array(yT).fill(""),
-         reads: Array(2 * yT).fill("")
-       };
-       for (const NT of TT) {
-         const TT = XT(NT.key),
-           dT = (TT, wT) => null === NT.hooks.surface || NT.reads.fragment.includes(TT) ? 0 : wT;
-         wT.variantFlags[TT] = (NT.sceneDepth ? xT : 0) | (NT.movesVertices ? YT : 0) | (NT.sunShadow ? GT : 0) | (NT.airShadow ? oT : 0) | (NT.discards ? VT : 0) | dT("localPosition", hT) | dT("enchantSpeed", mT) | dT("enchantTier", WT) | lT(NT.sky) | (NT.noise ? RT : 0) | (NT.st … [truncated]
-       }
-       if (TT.some((TT => void 0 !== TT.retryModuleCode))) {
-         const NT = Array(yT).fill("");
-         for (const wT of TT) NT[XT(wT.key)] = wT.retryModuleCode ?? "";
-         wT.moduleCodes.push(...NT)
- ... (2 more removed lines; see GitHub link above)
+     function Xp() {
+       np = !0
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L3917-L3950` → after: `L813-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L813-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L813-L818) · [Before (L3917-L3950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L3917-L3950)

```diff
-       const {
-         hooks: wT,
-         moduleCodes: NT,
-         reads: hT
-       } = TT;
-       return Array.from(TT.variantFlags, ((TT, mT) => {
-         const WT = mT * rT,
-           MT = NT[yT + mT];
-         return {
-           key: kT(mT),
-           hooks: {
-             vertex: fT(wT[WT]),
-             surface: fT(wT[WT + 1]),
-             light: fT(wT[WT + 2])
-           },
-           moduleCode: NT[mT],
- ... (18 more removed lines; see GitHub link above)
+       return mp ??= function() {
+         const pp = new Map,
+           op = "bloxd_wasm_webgpu:6038716,bloxd_wasm_webgl:6406588,bloxd_wasm_webgl1:5250949,bloxd_wasm_workers:222745,bloxd_wasm_models:479530,bloxd_wasm_client:3865244";
+         for (const gp of op?.split(",") ?? []) {
+           const [op = "", Zp] = gp.split(":"), Tp = Number(Zp);
+           Number.isInteger(Tp) && Tp > 0 && pp.set(op, Tp)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L3952-L4039` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L820-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L820-L821) · [Before (L3952-L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L3952-L4039)

```diff
-       }))
-     }
-   },
-   39932: (TT, wT, NT) => {
-     NT.d(wT, {
-       B: () => GT,
-       D: () => xT,
-       G: () => DT,
-       J: () => RT,
-       L: () => ST,
-       M: () => AT,
-       c: () => yT,
-       d: () => dT,
-       f: () => FT,
-       i: () => WT,
-       m: () => MT,
- ... (72 more removed lines; see GitHub link above)
+         return pp
+       }(), mp.get(pp)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L4041-L4046` → after: `L823-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L823-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L823-L880) · [Before (L4041-L4046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L4041-L4046)

```diff
- 
-     function ST() {
-       const TT = new Uint8Array(hT * hT * 4);
-       for (let wT = 0; wT < TT.length; wT++) {
-         let NT = wT ^ wT >>> 16;
-         NT = Math.imul(NT, 2146121005), NT ^= NT >>> 15, NT = Math.imul(NT, 2221713035), TT[wT] = (NT ^ NT >>> 16) >>> 24
+     async function cp(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const ap = Wp(pp.name);
+       if (void 0 === ap) return Pp(await Hp(pp, op, gp), "cold-wasm");
+       const Bp = sp && !np ? new dp : null;
+       let Ip;
+       try {
+         if ((0, Dp.d)(pp.url()) && await async function(pp) {
+             const op = new AbortController;
+             let gp;
+             const Zp = (0, zp.i)((pp => {
+               gp = setTimeout((() => {
+                 op.abort(), pp(null)
+               }), Mp)
+             }));
+             try {
+ ... (42 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L4048` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L882) · [Before (L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L4048)

```diff
-       return TT
+       return null !== Ip ? ((0, Op.h)(pp), Pp(Ip, "cold-worker")) : Pp(await Hp(pp, op, gp), "cold-wasm")
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L4050-L4055` → after: `L884-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L884-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L884-L890) · [Before (L4050-L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L4050-L4055)

```diff
- 
-     function AT(TT, wT) {
-       const NT = new DataView(TT, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, FT),
-         [dT, yT, rT, xT, YT, GT] = BT;
-       NT.setFloat32(dT.offset, wT.seconds, !0), NT.setUint32(yT.offset, wT.lit ? 1 : 0, !0);
-       for (let oT = 0; oT < 3; oT++) NT.setInt32(rT.offset + 4 * oT, wT.renderOffset[oT], !0), NT.setFloat32(xT.offset + 4 * oT, wT.sunDirection[oT], !0), NT.setFloat32(YT.offset + 4 * oT, wT.eyePosition[oT], !0), NT.setFloat32(GT.offset + 4 * oT, wT.shadowDirection[oT], !0)
+     async function Gp(pp) {
+       const op = pp.url(),
+         gp = void 0 !== Wp(pp.name);
+       gp && (0, Dp.d)(op) || await (0, Tp.E)((gp ? wp(pp) : null) ?? op, {
+         priority: "low",
+         keep: !1
+       })
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L4059-L4085` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L894) · [Before (L4059-L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L4059-L4085)

```diff
-       const wT = new Uint32Array(Math.max(1, TT.length));
-       return TT.forEach(((TT, NT) => {
-         let {
-           id: dT,
-           rotation: yT
-         } = TT;
-         wT[NT] = 65535 & dT | (3 & yT) << 16
-       })), wT
-     }
-     const MT = {
-       off: 0,
-       strict: 1,
-       allow: 2
-     }
-   },
-   39989: (TT, wT, NT) => {
- ... (11 more removed lines; see GitHub link above)
+       return !np && sp && rp() ? `${pp.url().href}${kp}` : null
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L4104-L4106` → after: `L899-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L899-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L899-L901) · [Before (L4104-L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L4104-L4106)

```diff
-         kind: dT,
-         panic: rT > 0 ? null : yT,
-         refusedBytes: rT
+         __proto__: null,
+         module: pp,
+         path: op
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L4111-L4112` → after: `L905-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L905-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/178.js#L905-L921) · [Before (L4111-L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/178.js#L4111-L4112)

```diff
-     function GT(TT) {
-       return TT.replace(/\s*\n\s*/g, " / ").slice(0, YT)
+     function Hp(pp, op, gp) {
+       return void 0 === Wp(pp.name) ? (0, Tp.A)(pp.url(), op, gp) : (0, Tp.A)(pp.url(), op, {
+         ...gp,
+         hideThen: !0,
+         onDownloaded: () => {
+           (0, Dp.j)(pp.url()), gp.onDownloaded?.()
+         }
+       })
+     }
+     async function Yp(pp, op, gp, zp) {
+       const Op = wp(pp);
+       if (null === Op) return null;
+       try {
+         return await (0, Tp.ab)(Op, ((pp, Zp, Tp) => Jp(Op, op, pp, Zp, Tp, gp, zp)))
+       } catch (Dp) {
+         return console.warn(`${(0,Zp.h)(Dp)}: loading ${pp.url().href} instead`), null
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/179.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/179.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L4` → after: `L4-L2839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L4-L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L4-L2839) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L4)

```diff
-   9050: (TT, wT, NT) => {
+   37750: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Op,
+       e: () => zp
+     });
+     var Zp = gp(976),
+       Tp = gp(37755);
+ 
+     function zp() {
+       var pp;
+       return null !== (pp = (0, Zp.y)()) && void 0 !== pp ? pp : "unknown"
+     }
+ 
+     function Op(pp, op, gp, Zp, zp) {
+       const Op = null === op ? "untimed" : `${Math.round(op)} ms`;
+       return `frames stalled, ${gp}, gpu ${(0,Tp.e)(zp)}, blocking ${Op}, drawn ${Math.round(pp)} ms apart, timers ${Zp.timers}, timer gap ${Math.round(Zp.longestGapMs)} ms`
+ ... (2820 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L9` → after: `L2845-L3838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR2845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L2845-L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L2845-L3838) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L9)

```diff
-       j: () => kT
+       k: () => sp,
+       n: () => vp,
+       o: () => dp,
+       p: () => Vp,
+       t: () => mp,
+       u: () => Pp,
+       x: () => wp,
+       y: () => Hp
+     });
+     var Zp = gp(7419),
+       Tp = gp(40884),
+       zp = gp(37755);
+     const Op = 1,
+       Dp = 18,
+       ap = 19,
+       Bp = 20,
+ ... (978 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L11` → after: `L3840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR3840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L3840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L3840) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L11)

```diff
-     var dT = NT(5391);
+     var Zp = gp(5600);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L28` → after: `L3857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR3857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L3857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L3857) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L28)

```diff
-       MT = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", dT.i, dT.g];
+       Vp = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Zp.h, Zp.g];
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L33` → after: `L3862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR3862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L3862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L3862) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L33)

```diff
-       if (wT <= 0) throw new Error(`"${TT}" is not a shader pack hook function`);
+       if (op <= 0) throw new Error(`"${pp}" is not a shader pack hook function`);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L40` → after: `L3869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR3869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L3869) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L40)

```diff
-       if (void 0 === wT) throw new Error(`${TT} is not a shader pack hook function id`);
+       if (void 0 === op) throw new Error(`${pp} is not a shader pack hook function id`);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L45` → after: `L3874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR3874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L3874) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L45)

```diff
-       const wT = dT.d.length;
+       const op = Zp.c.length;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L48` → after: `L3877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR3877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L3877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L3877) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L48)

```diff
-         program: dT.d[TT % wT]
+         program: Zp.c[pp % op]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L53` → after: `L3882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR3882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L3882) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L53)

```diff
-       return Number(TT.strict) * dT.d.length + dT.d.indexOf(TT.program)
+       return Number(pp.strict) * Zp.c.length + Zp.c.indexOf(pp.program)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L62` → after: `L3891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR3891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L3891) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L62)

```diff
-       if (TT === dT.i) return BT;
+       if (pp === Zp.h) return qp;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L64` → after: `L3893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR3893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L3893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L3893) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L64)

```diff
-       throw new Error(`"${TT}" is not what bloxdSky calls`)
+       throw new Error(`"${pp}" is not what bloxdSky calls`)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L77` → after: `L3906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR3906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L3906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L3906) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L77)

```diff
-         wT.variantFlags[TT] = (NT.sceneDepth ? xT : 0) | (NT.movesVertices ? YT : 0) | (NT.sunShadow ? GT : 0) | (NT.airShadow ? oT : 0) | (NT.discards ? VT : 0) | dT("localPosition", hT) | dT("enchantSpeed", mT) | dT("enchantTier", WT) | lT(NT.sky) | (NT.noise ? RT : 0) | (NT.st … [truncated]
+         op.variantFlags[pp] = (gp.sceneDepth ? Op : 0) | (gp.movesVertices ? Dp : 0) | (gp.sunShadow ? ap : 0) | (gp.airShadow ? Bp : 0) | (gp.discards ? Ip : 0) | Zp("localPosition", lp) | Zp("enchantSpeed", bp) | Zp("enchantTier", jp) | yp(gp.sky) | (gp.noise ? ip : 0) | (gp.st … [truncated]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L109` → after: `L3938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR3938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L3938) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L109)

```diff
-           sky: 0 !== (TT & BT) ? dT.i : 0 !== (TT & FT) ? dT.g : null,
+           sky: 0 !== (pp & qp) ? Zp.h : 0 !== (pp & Cp) ? Zp.g : null,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L126` → after: `L3955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR3955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L3955) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L126)

```diff
-   39932: (TT, wT, NT) => {
+   40959: (pp, op, gp) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L128-L130` → after: `L3957-L3959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR3957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L3957-L3959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L3957-L3959) · [Before (L128-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L128-L130)

```diff
-       B: () => GT,
-       D: () => xT,
-       G: () => DT,
+       C: () => dp,
+       F: () => ip,
+       H: () => Up,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L137` → after: `L3963-L3965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR3963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L3963-L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L3963-L3965) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L137)

```diff
-       i: () => WT,
+       h: () => Cp,
+       j: () => jp,
+       k: () => Vp,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L142-L143` → after: `L3972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR3972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L3972) · [Before (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L142-L143)

```diff
-       x: () => oT,
-       z: () => YT
+       y: () => Op
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L151` → after: `L3980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR3980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L3980) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L151)

```diff
-         am: 4,
+         Cb: 4,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L206` → after: `L4035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR4035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L4035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L4035) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L206)

```diff
-           return `    ${wT}: ${NT},\n`
+           return `    ${op}: ${gp},\n`
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L208` → after: `L4037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR4037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L4037) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L208)

```diff
-         wT = `@group(${dT})`,
+         op = `@group(${Zp})`,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L210` → after: `L4039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR4039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L4039) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L210)

```diff
-       return `struct ${mT} {\n${TT}}\n${wT} @binding(${yT}) var<uniform> ${WT}: ${mT};\n${wT} @binding(${NT.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${wT} @binding(${NT.sampler}) var bloxdNoiseSampler: sampler;\n`
+       return `struct ${bp} {\n${pp}}\n${op} @binding(${Tp}) var<uniform> ${jp}: ${bp};\n${op} @binding(${gp.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${op} @binding(${gp.sampler}) var bloxdNoiseSampler: sampler;\n`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L245-L278` → after: `L4074-L4080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR4074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L4074-L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L4074-L4080) · [Before (L245-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L245-L278)

```diff
-   53308: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       SHADER_PACK_BUILT_IN_PRESETS: () => yT.b,
-       SHADER_PACK_INPUTS_BINDING: () => xT.c,
-       SHADER_PACK_INPUTS_GROUP: () => xT.d,
-       SHADER_PACK_INPUTS_SIZE: () => xT.f,
-       SHADER_PACK_INPUTS_VAR: () => xT.i,
-       SHADER_PACK_MODES: () => xT.m,
-       SHADER_PACK_NOISE_BINDINGS: () => xT.p,
-       SHADER_PACK_NOISE_SIZE: () => xT.r,
-       SHADER_PACK_PROGRAMS: () => dT.d,
-       SHADER_PACK_SCENE_DEPTH_BINDING: () => xT.v,
-       SHADER_PACK_SKY_BINDINGS: () => xT.x,
-       SHADER_PACK_SUN_SHADOW_BINDINGS: () => xT.z,
-       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => xT.B,
-       SHADER_PACK_TEXTURES_BINDING: () => xT.D,
- ... (18 more removed lines; see GitHub link above)
+   41009: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Zp,
+       e: () => zp,
+       i: () => ap,
+       k: () => Op,
+       m: () => Tp
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L280-L283` → after: `L4082-L4113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR4082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L4082-L4113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/179.js#L4082-L4113) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/179.js#L280-L283)

```diff
-     var dT = NT(5391),
-       yT = NT(5383),
-       rT = NT(9050),
-       xT = NT(39932)
+     const Zp = /^alloc_failed (\d+) bytes$/;
+ 
+     function Tp(pp, op) {
+       return zp(pp, op) ? `trap=alloc_failed ${op} bytes` : `trap=${pp}`
+     }
+ 
+     function zp(pp, op) {
+       return "unreachable" === pp && op > 0
+     }
+ 
+     function Op(pp, op, gp) {
+       const Zp = function(pp) {
+         return pp instanceof WebAssembly.RuntimeError ? /unreachable/i.test(pp.message) ? "unreachable" : /out of bounds/i.test(pp.message) ? "out_of_bounds" : "runtime_error" : (pp instanceof RangeError || pp instanceof Error && "InternalError" === pp.name) && /call stack|recurs … [truncated]
+       }(pp);
+       if ("unreachable" !== Zp) return {
+         kind: Zp,
+ ... (16 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/180.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/180.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L4-L64` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/180.js#L4) · [Before (L4-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/180.js#L4-L64)

```diff
-   37102: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       compilePagePack: () => VT,
-       prefetchCompiler: () => GT,
-       reconcileHint: () => oT
-     });
-     var dT = NT(9037),
-       yT = NT(9068),
-       rT = NT(5436),
-       xT = NT(9057),
-       YT = NT(9064);
- 
-     function GT() {
-       (0, dT.loadPageShaderPackCompiler)()
-     }
-     async function oT() {
- ... (45 more removed lines; see GitHub link above)
+   9301: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L68` → after: `L133-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L133-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/180.js#L133-L143) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/180.js#L68)

```diff
-       h: () => hT
+       f: () => Zp,
+       h: () => Cp,
+       j: () => jp,
+       k: () => Vp,
+       m: () => Ip,
+       n: () => lp,
+       p: () => zp,
+       r: () => Bp,
+       u: () => Dp,
+       v: () => ap,
+       y: () => Op
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L70-L170` → after: `L145-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L145-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/180.js#L145-L283) · [Before (L70-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/180.js#L70-L170)

```diff
-     var dT = NT(5374),
-       yT = NT(9064),
-       rT = NT(9068),
-       xT = NT(5436),
-       YT = NT(774);
-     const GT = 100,
-       oT = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
-     function VT(TT) {
-       var wT;
-       const NT = null !== (wT = TT.warnings) && void 0 !== wT ? wT : [],
-         dT = TT.errors.length > 0 && 0 === TT.moreErrors && TT.errors.every((TT => null !== TT.file && oT.some((wT => TT.message.includes(wT))) && NT.some((wT => wT.file === TT.file && wT.line === TT.line))));
-       return dT ? {
-         forWarnings: dT,
-         errors: NT,
-         warnings: []
- ... (85 more removed lines; see GitHub link above)
+     const Zp = 3,
+       Tp = 0,
+       zp = 1,
+       Op = 2,
+       Dp = {
+         uniform: 3,
+         Cb: 4,
+         special: 5,
+         volume: 6,
+         sampler: 7,
+         entities: 8,
+         entityGrids: 9
+       },
+       ap = 10,
+       Bp = {
+         uniform: 11,
+ ... (123 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/181.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/181.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/181.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/181.js#L4-L7)

```diff
-   41768: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => mT,
-       installListedShaderPack: () => hT
+   37706: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       compilePagePack: () => Ip,
+       prefetchCompiler: () => ap,
+       reconcileHint: () => Bp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L9-L16` → after: `L10-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/181.js#L10-L22) · [Before (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/181.js#L9-L16)

```diff
-     var dT = NT(8980),
-       yT = NT(5407),
-       rT = NT(1424),
-       xT = NT(9037),
-       YT = NT(5405),
-       GT = NT(5397),
-       oT = NT(9068),
-       VT = NT(9057);
+     var Zp = gp(9287),
+       Tp = gp(9314),
+       zp = gp(5635),
+       Op = gp(9303),
+       Dp = gp(9309);
+ 
+     function ap() {
+       (0, Zp.loadPageShaderPackCompiler)()
+     }
+     async function Bp() {
+       const pp = await (0, Zp.loadPageShaderPackCompiler)();
+       await (pp ? (0, Tp.reconcileStoredShaderPackHint)(pp) : (0, Tp.forgetShaderPackActiveHint)())
+     }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L19-L21` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/181.js#L26-L27) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/181.js#L19-L21)

```diff
-       if (null === wT) return {
-         kind: "failed",
-         reason: "compiler"
+       if (!gp) return {
+         status: "none"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L23-L50` → after: `L29-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L29-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/181.js#L29-L44) · [Before (L23-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/181.js#L23-L50)

```diff
-       const NT = await mT(TT, wT);
-       return "failed" === NT.kind ? NT : await (0, oT.saveShaderPack)(NT.stored, wT) ? ((0, GT.g)(), NT) : {
-         kind: "failed",
-         reason: "save"
-       }
-     }
-     async function mT(TT, wT) {
-       const NT = await async function(TT) {
-         let {
-           packId: wT,
-           sourceHash: NT
-         } = TT;
-         try {
-           const TT = await fetch(`${rT.clientSideServerUrls.s3Url}/${(0,dT.N)(wT,NT)}`, {
-             headers: {
-               Accept: "application/json"
- ... (12 more removed lines; see GitHub link above)
+       const ap = await (0, Dp.withCurrentPreset)(pp, gp);
+       let Bp = null;
+       const Ip = () => Bp ??= gp.FW((0, Tp.storedShaderPackFiles)(ap), (0, zp.shaderPackTextures)()),
+         lp = await (0, Op.e)(ap, gp, Ip),
+         bp = (0, Tp.storedPackOutcome)(lp, gp);
+       if ("none" === bp.kind || void 0 !== (null === (op = pp.validation) || void 0 === op ? void 0 : op.failedInGame)) return {
+         status: "none"
+       };
+       const jp = Ip();
+       if ("blocked" === bp.kind) return {
+         status: "blocked",
+         messageKey: bp.messageKey,
+         variants: 0 === jp.errors.length ? jp.variants : null
+       };
+       if (jp.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", jp.errors), {
+         status: "none"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L53` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/181.js#L47) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/181.js#L53)

```diff
-         apiVersion: xT,
+         name: qp,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L55-L76` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/181.js#L49) · [Before (L55-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/181.js#L55-L76)

```diff
-       } = NT;
-       if (!(0, YT.j)(xT)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const hT = (0, yT.u)(NT.files);
-       if ("string" === typeof hT) return console.error(`A listed shader pack breaks the pack rules: ${hT}`), {
-         kind: "failed",
-         reason: "invalid"
-       };
-       const mT = await (0, VT.h)(wT, hT);
-       if (!1 === (null === mT || void 0 === mT ? void 0 : mT.ok)) return {
-         kind: "failed",
-         reason: "errors"
-       };
-       const WT = {
- ... (6 more removed lines; see GitHub link above)
+       } = lp.manifest, ip = (0, Dp.shippedPresetOf)(lp);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L78-L82` → after: `L51-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L51-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/181.js#L51-L60) · [Before (L78-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/181.js#L78-L82)

```diff
-         kind: "loaded",
-         stored: (0, oT.toStoredShaderPack)(WT, mT, {
-           packId: TT.packId,
-           sourceHash: TT.sourceHash
-         })
+         status: "active",
+         pack: {
+           name: qp,
+           variants: jp.variants,
+           keepCircleShadows: !0 === Cp,
+           ...ip && {
+             preset: ip,
+             presetCopy: lp
+           }
+         }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L86` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/181.js#L64) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/181.js#L86)

```diff
-   9057: (TT, wT, NT) => {
+   9303: (pp, op, gp) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L90` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/181.js#L67-L68) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/181.js#L90)

```diff
-       h: () => hT
+       e: () => jp,
+       f: () => lp
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L92-L96` → after: `L70-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L70-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/181.js#L70-L74) · [Before (L92-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/181.js#L92-L96)

```diff
-     var dT = NT(5374),
-       yT = NT(9064),
-       rT = NT(9068),
-       xT = NT(5436),
-       YT = NT(774);
+     var Zp = gp(5583),
+       Tp = gp(9309),
+       zp = gp(9314),
+       Op = gp(5635),
+       Dp = gp(834);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L102` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/181.js#L80) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/181.js#L102)

```diff
-       const NT = null !== (wT = TT.warnings) && void 0 !== wT ? wT : [],
+       const gp = null !== (op = pp.warnings) && void 0 !== op ? op : [],
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L116-L117` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/181.js#L94-L95) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/181.js#L116-L117)

```diff
-       let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, YT.y)();
-       return mT(TT, TT.VZ(wT, (0, xT.shaderPackTextures)()), NT, dT)
+       let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Dp.x)();
+       return bp(pp, pp.FW(op, (0, Op.shaderPackTextures)()), gp, Zp)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L123` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/181.js#L101) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/181.js#L123)

```diff
-         return (0, YT.d)(TT, "validate the shader pack")
+         return (0, Dp.c)(pp, "validate the shader pack")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L126` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/181.js#L104) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/181.js#L126)

```diff
-       if (void 0 !== NT && (0, dT.k)(NT)) return BT(TT, [], wT);
+       if (void 0 !== gp && (0, Zp.n)(gp)) return qp(pp, [], op);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L159` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/181.js#L137) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/181.js#L159)

```diff
-         return GT ? null : BT(TT, TT.uZ(NT.flat()), wT)
+         return ap ? null : qp(pp, pp.wW(gp.flat()), op)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L168` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/181.js#L146) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/181.js#L168)

```diff
-       let GT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => wT.VZ((0, rT.storedShaderPackFiles)(TT), (0, xT.shaderPackTextures)());
+       let ap = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => op.FW((0, zp.storedShaderPackFiles)(pp), (0, Op.shaderPackTextures)());
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L170` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/181.js#L148) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/181.js#L170)

```diff
-       const oT = await mT(wT, GT(), (0, yT.shippedPresetOf)(TT), (0, YT.y)());
+       const Bp = await bp(op, ap(), (0, Tp.shippedPresetOf)(pp), (0, Dp.x)());
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L175` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/181.js#L153) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/181.js#L175)

```diff
-           validation: VT ? oT : {
+           validation: Ip ? Bp : {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/182.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/182.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914)

#### 1. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L4-L23` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/182.js#L4-L7) · [Before (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/182.js#L4-L23)

```diff
-   9068: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       forgetOwnShaderPack: () => uT,
-       forgetShaderPackActiveHint: () => KT,
-       isOtherApiVersion: () => LT,
-       isShaderPackActive: () => gT,
-       loadOwnShaderPack: () => MT,
-       pageShaderPackValidationVersion: () => ET,
-       reconcileStoredShaderPackHint: () => cT,
-       removeShaderPack: () => lT,
-       removeShaderPackIf: () => bT,
-       replaceShaderPack: () => kT,
-       restoreOwnShaderPack: () => DT,
-       saveShaderPack: () => ST,
-       saveShaderPackIfNone: () => fT,
-       shaderPackNeedsCheck: () => iT,
- ... (4 more removed lines; see GitHub link above)
+   42828: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => bp,
+       installListedShaderPack: () => lp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L25-L34` → after: `L9-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L9-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/182.js#L9-L181) · [Before (L25-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/182.js#L25-L34)

```diff
-     var dT = NT(5407),
-       yT = NT(5405),
-       rT = NT(46),
-       xT = NT(5374),
-       YT = NT(1074),
-       GT = NT(5427),
-       oT = NT(5418),
-       VT = NT(5436);
-     const hT = "shaderPackOwn";
-     let mT = null;
+     var Zp = gp(9230),
+       Tp = gp(5610),
+       zp = gp(1531),
+       Op = gp(9287),
+       Dp = gp(5607),
+       ap = gp(5604),
+       Bp = gp(9314),
+       Ip = gp(9303);
+     async function lp(pp) {
+       const op = await (0, Op.loadPageShaderPackCompiler)();
+       if (null === op) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const gp = await bp(pp, op);
+       return "failed" === gp.kind ? gp : await (0, Bp.saveShaderPack)(gp.stored, op) ? ((0, ap.g)(), gp) : {
+ ... (157 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L38-L43` → after: `L185-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L185-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/182.js#L185-L190) · [Before (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/182.js#L38-L43)

```diff
-         manifest: TT.manifest,
-         files: (0, dT.y)(TT.files),
-         validation: wT,
-         ...NT && {
-           listing: NT
-         }
+         headerVersion: (0, zp.pageShaderPackValidationVersion)(pp),
+         ok: 0 === op.length,
+         errors: op.slice(0, ap),
+         moreErrors: Math.max(0, op.length - ap),
+         offInStrict: gp.offInStrict,
+         warnings: gp.warnings
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/183.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/183.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95)

#### 1. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L4-L6` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L4-L23) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L4-L6)

```diff
-   11592: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => YT
+   9314: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       forgetOwnShaderPack: () => vp,
+       forgetShaderPackActiveHint: () => mp,
+       isOtherApiVersion: () => kp,
+       isShaderPackActive: () => Jp,
+       loadOwnShaderPack: () => Vp,
+       pageShaderPackValidationVersion: () => Mp,
+       reconcileStoredShaderPackHint: () => Xp,
+       removeShaderPack: () => yp,
+       removeShaderPackIf: () => sp,
+       replaceShaderPack: () => Rp,
+       restoreOwnShaderPack: () => dp,
+       saveShaderPack: () => Up,
+       saveShaderPackIfNone: () => Sp,
+       shaderPackNeedsCheck: () => np,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L8-L11` → after: `L25-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L25-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L25-L34) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L8-L11)

```diff
-     var dT = NT(26),
-       yT = NT(1414),
-       rT = NT(9088),
-       xT = NT(1513);
+     var Zp = gp(5610),
+       Tp = gp(5607),
+       zp = gp(33),
+       Op = gp(5583),
+       Dp = gp(1150),
+       ap = gp(5626),
+       Bp = gp(5617),
+       Ip = gp(5635);
+     const lp = "shaderPackOwn";
+     let bp = null;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L13-L153` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L36-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L36-L44) · [Before (L13-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L13-L153)

```diff
-     function YT(TT) {
-       let {
-         note: wT
-       } = TT;
-       const {
-         t: NT
-       } = (0, yT.G)(), {
-         clientEscMenuOptions: YT
-       } = (0, dT.i)(["clientEscMenuOptions"]);
-       return (0, xT.jsx)(rT.c, {
-         label: NT("touchSettings:actionButtons"),
-         checked: YT.touchActionButtons,
-         onClick: TT => {
-           dT.b.setClientEscMenuOptions({
-             touchActionButtons: TT
-           })
- ... (125 more removed lines; see GitHub link above)
+     function jp(pp, op, gp) {
+       return {
+         manifest: pp.manifest,
+         files: (0, Zp.C)(pp.files),
+         validation: op,
+         ...gp && {
+           listing: gp
+         }
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L157-L190` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L48-L51) · [Before (L157-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L157-L190)

```diff
-       let {
-         id: wT,
-         actionButtons: NT,
-         keyNames: yT,
-         className: rT,
-         keepPlace: xT,
-         locked: YT,
-         lockable: GT,
-         onLocked: oT
-       } = TT;
-       const {
-         t: hT
-       } = (0, dT.G)();
-       return GT || YT ? (0, fT.jsx)(VT.W, {
-         className: rT,
-         ariaLabel: hT(YT ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
- ... (18 more removed lines; see GitHub link above)
+       return Object.keys(pp.files).map((op => ({
+         path: op,
+         source: pp.files[op]
+       })))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L194-L219` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L56-L57) · [Before (L194-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L194-L219)

```diff
-       let {
-         className: wT,
-         open: NT,
-         name: yT,
-         onToggle: rT
-       } = TT;
-       const {
-         t: xT
-       } = (0, dT.G)();
-       return (0, fT.jsx)(VT.W, {
-         className: wT,
-         ariaLabel: xT(NT ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
-           name: yT
-         }),
-         pressed: NT,
-         analyticsClick: {
- ... (10 more removed lines; see GitHub link above)
+       const op = Cp.then(pp);
+       return Cp = op.catch((() => {})), op
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L223-L232` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L61-L64) · [Before (L223-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L223-L232)

```diff
-       var NT;
-       TT.contains(document.activeElement) && wT.focus({
-         preventScroll: !0
-       }), null === (NT = (0, ET.e)()) || void 0 === NT || NT.handOverPadFocus(TT, wT)
-     }
- 
-     function aT(TT) {
-       const wT = TT.closest("[data-hud-row]"),
-         NT = null === wT || void 0 === wT ? void 0 : wT.querySelector(".HudElementRowName");
-       return !(!wT || !NT) && (sT(wT, NT), !0)
+       return ip((async () => {
+         const gp = await Fp(pp, op);
+         return gp && void 0 === pp.preset && await zp.h.removeItem(lp), gp
+       }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L237-L496` → after: `L68-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L68-L71) · [Before (L237-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L237-L496)

```diff
-       return "joystick" === TT && !wT
-     }
- 
-     function vT() {
-       const {
-         t: TT
-       } = (0, dT.G)();
-       return (0, fT.jsx)(VT.W, {
-         className: "HudFixJoystickButton",
-         analyticsClick: {
-           id: "hud_layout.fix_joystick"
-         },
-         onClick: TT => {
-           const wT = TT.currentTarget;
-           if (!aT(wT)) {
-             const TT = function(TT) {
- ... (244 more removed lines; see GitHub link above)
+       return ip((async () => {
+         const gp = await (0, Bp.c)(!0);
+         return !(null !== gp && void 0 === gp.preset && !await zp.h.setItem(lp, gp)) && (null === pp ? (await Ap(), !0) : Fp(pp, op))
+       }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L516-L942` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L75-L79) · [Before (L516-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L516-L942)

```diff
-       let {
-         ghost: wT
-       } = TT;
-       const {
-         t: NT
-       } = (0, dT.G)();
-       return (0, fT.jsx)("div", {
-         className: GT()("EffectInfosWrapper", {
-           HudPreviewGhost: wT
-         }),
-         ...dw("effects"),
-         children: mw.map((TT => {
-           let {
-             icon: wT,
-             labelKey: dT,
-             level: yT,
- ... (411 more removed lines; see GitHub link above)
+       return ip((async () => {
+         var op;
+         const gp = null !== (op = await zp.h.getItem(lp)) && void 0 !== op ? op : null;
+         return null !== gp && await Fp(gp, pp) ? (await zp.h.removeItem(lp), gp) : null
+       }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L944-L946` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L81) · [Before (L944-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L944-L946)

```diff
-     const Mw = .05;
- 
-     function uw(TT) {
+     async function Vp() {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L948-L1135` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L83) · [Before (L948-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L948-L1135)

```diff
-       let {
-         selected: NT,
-         layout: yT,
-         actionButtons: rT,
-         keyNames: xT,
-         overlaps: YT,
-         scaleCaps: oT,
-         joystickFixed: hT,
-         onScale: mT,
-         onHidden: WT,
-         onReset: BT,
-         locked: FT,
-         lockable: RT,
-         onLocked: ST,
-         extra: AT
-       } = TT;
- ... (172 more removed lines; see GitHub link above)
+       return null !== (pp = await zp.h.getItem(lp)) && void 0 !== pp ? pp : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1139` → after: `L87-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L87-L89) · [Before (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L1139)

```diff
-       return (0, HT.R)(hT.b.get("notchSize"), window.innerWidth, window.innerHeight)
+       return ip((async () => {
+         await zp.h.removeItem(lp)
+       }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1142-L1143` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L92-L93) · [Before (L1142-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L1142-L1143)

```diff
-     function zw(TT) {
-       return (0, HT.u)(qw(), (0, HT.X)(TT))
+     function Sp(pp, op) {
+       return ip((async () => null === await (0, Bp.c)(!0) && Fp(pp, op)))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1147-L1156` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L97) · [Before (L1147-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L1147-L1156)

```diff
-       const dT = TT.documentElement.style,
-         yT = (0, HT.N)(wT),
-         rT = dT.getPropertyValue(yT);
-       try {
-         return NT((TT => {
-           dT.setProperty(yT, String(TT))
-         }))
-       } finally {
-         "" === rT ? dT.removeProperty(yT) : dT.setProperty(yT, rT)
-       }
+       return ip((async () => JSON.stringify(await (0, Bp.c)()) === JSON.stringify(pp) && (null === op ? (await Ap(), !0) : Fp(op, gp))))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1158-L1167` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L99-L101) · [Before (L1158-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L1158-L1167)

```diff
- 
-     function aw(TT, wT) {
-       const [NT, dT] = sw(TT, "hotbar", (wT => {
-         const NT = NT => {
-           var dT, yT;
-           return wT((0, HT.y)(NT, (0, HT.$)())), null !== (dT = null === (yT = TT.querySelector(".HotBarGameItemsContainer")) || void 0 === yT ? void 0 : yT.getBoundingClientRect().width) && void 0 !== dT ? dT : 0
-         };
-         return [NT(1), NT(lT.k)]
-       }));
-       return NT <= 0 ? lT.k : Math.min(lT.k, Math.max(1, Math.floor(dT / NT / wT + 1e-6) * wT))
+     async function Fp(pp, op) {
+       const gp = await zp.h.setItem(Bp.b, pp);
+       return gp && Wp(pp, op), gp
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1169-L1246` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L103-L104) · [Before (L1169-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L1169-L1246)

```diff
-     const pw = 3,
-       nw = .5,
-       vw = TT => TT.right - TT.left;
-     const Jw = (TT, wT) => Math.abs((0, IT.e)(TT).x - (0, IT.e)(wT).x) + Math.abs((0, IT.e)(TT).y - (0, IT.e)(wT).y) + Math.abs(vw(TT) - vw(wT));
- 
-     function Ow(TT, wT, NT, dT, yT) {
-       let {
-         canKeep: rT = () => !0,
-         passes: xT = pw,
-         before: YT
-       } = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
-       const GT = wT.hudLayouts[NT].hudLocked.filter(rT);
-       if (0 === GT.length) return wT;
-       const oT = [...cT.d].filter((dT => !GT.includes(dT) && (0, lT.D)(TT, NT, dT).join() === (0, lT.D)(wT, NT, dT).join())),
-         VT = TT => {
-           const wT = (0, IT.F)(oT.flatMap((wT => TT[wT] ? [TT[wT]] : [])));
- ... (62 more removed lines; see GitHub link above)
+     async function Ap() {
+       await zp.h.removeItem(Bp.b), (0, Dp.f)(null)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1251-L1470` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L108) · [Before (L1251-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L1251-L1470)

```diff
-       return Zw > 0
-     }
-     const tw = TT => 0 === TT.dx && 0 === TT.dy,
-       Qw = .001,
-       Hw = TT => Math.abs(TT.dx) >= 5e-4 || Math.abs(TT.dy) >= 5e-4 ? TT : {
-         dx: TT.dx,
-         dy: TT.dy < 0 ? -.001 : Qw
-       };
- 
-     function TN(TT) {
-       let {
-         preview: wT,
-         stageRef: NT,
-         ringRef: dT,
-         centreLineRef: rT,
-         snapCentre: xT,
- ... (204 more removed lines; see GitHub link above)
+       return ip(Ap)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1474-L1541` → after: `L112-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L112-L114) · [Before (L1474-L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L1474-L1541)

```diff
-       return TT.map((TT => {
-         let {
-           id: wT,
-           box: NT
-         } = TT;
-         return `${wT}:${NT.left},${NT.top},${NT.right},${NT.bottom}`
-       })).join(";")
-     }
- 
-     function YN(TT) {
-       const wT = [],
-         NT = wT => (0, lT.T)(wT) && !TT.documentElement.classList.contains((0, HT.I)(wT));
-       for (const YT of TT.querySelectorAll(`[${cT.e}]`)) {
-         if (YT.matches(".TouchInventoryKey.Hidden")) continue;
-         const TT = NT(YT.getAttribute(cT.e)) ? YT.querySelector(".ScaleOnHover") : null,
-           dT = (null !== TT && void 0 !== TT ? TT : YT).getBoundingClientRect();
- ... (52 more removed lines; see GitHub link above)
+       return ip((async () => {
+         const op = await (0, Bp.c)(!0);
+         return !(null === op || !pp(op)) && (await Ap(), !0)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1564-L1695` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L119) · [Before (L1564-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L1564-L1695)

```diff
-       let {
-         layout: NT,
-         orientation: dT,
-         viewport: rT,
-         replicaKey: xT,
-         joystickFixed: YT,
-         busy: GT
-       } = wT;
-       const [oT, VT] = (0, yT.useState)(null), [hT, mT] = (0, yT.useState)({
-         boxes: {},
-         pieces: []
-       }), [WT, BT] = (0, yT.useState)({
-         top: 0,
-         right: 0,
-         bottom: 0,
-         left: 0
- ... (116 more removed lines; see GitHub link above)
+       return "active" === Lp(pp, op).kind
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1698` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L122) · [Before (L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L1698)

```diff
-     function FN(TT) {
+     function Lp(pp, op) {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L1700-L2474` → after: `L124-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L124-L126) · [Before (L1700-L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L1700-L2474)

```diff
-       const {
-         layout: NT,
-         orientation: rT,
-         selected: xT,
-         onSelect: YT,
-         onMove: oT,
-         canMove: VT,
-         actionButtons: hT,
-         joystickFixed: mT,
-         presence: WT,
-         keyNames: BT,
-         maxHeight: RT,
-         fill: ST = !1,
-         apiRef: AT
-       } = TT, {
-         t: DT
- ... (759 more removed lines; see GitHub link above)
+       if (null === pp) return {
+         kind: "none",
+         reason: "nothingStored"
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L2476-L2642` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L128-L129) · [Before (L2476-L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L2476-L2642)

```diff
-       return (0, fT.jsxs)("div", {
-         className: "SettingBoxGroup HudSafeZone",
-         children: [(0, fT.jsxs)("div", {
-           className: "SettingBox HudSafeZoneHeader",
-           children: [(0, fT.jsx)("div", {
-             children: xT("hudLayout:safeZone")
-           }), (0, fT.jsx)(VT.W, {
-             active: null === wT,
-             pressed: null === wT,
-             onClick: () => {
-               rT(null)
-             },
-             children: xT("hudLayout:safeZoneAuto")
-           })]
-         }), oT("sides"), oT("ends")]
-       })
- ... (151 more removed lines; see GitHub link above)
+       if ((0, Op.c)(pp)) return {
+         kind: "active"
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L2644-L3161` → after: `L131-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L131-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L131-L151) · [Before (L2644-L3161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L2644-L3161)

```diff
-       return (0, fT.jsxs)("div", {
-         ref: iT,
-         className: "HudLayoutSettings",
-         children: [(0, fT.jsxs)("div", {
-           ref: OT,
-           className: "HudLayoutBody",
-           children: [(0, fT.jsx)("div", {
-             className: "HudLayoutOrientation",
-             children: TT("landscape" === rT ? "hudLayout:editingLandscape" : "hudLayout:editingPortrait")
-           }), (0, fT.jsx)(UN, {
-             preview: {
-               layout: wT,
-               orientation: rT,
-               selected: YT,
-               onSelect: WT,
-               onMove: ww,
- ... (502 more removed lines; see GitHub link above)
+       if (kp(pp)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (gp = pp.validation) || void 0 === gp ? void 0 : gp.ok) && (pp.validation.failedInGame || !pp.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === op) return {
+         kind: "none",
+         reason: "noCompiler"
+       };
+       const Zp = np(pp, op);
+       return !Zp && pp.validation.ok ? {
+         kind: "active"
+       } : void 0 !== pp.preset ? {
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L3389-L3432` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L156) · [Before (L3389-L3432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L3389-L3432)

```diff
-       let {
-         label: wT,
-         onClick: NT,
-         checked: dT,
-         circleInfoText: yT,
-         className: YT,
-         disabled: GT,
-         note: VT
-       } = TT;
-       return (0, WT.jsxs)("div", {
-         "aria-disabled": GT || void 0,
-         "data-pad-focusable": !0,
-         className: oT()("SettingBox CheckboxContainer", {
-           [YT]: YT,
-           SettingBoxDisabled: GT
-         }),
- ... (28 more removed lines; see GitHub link above)
+       return !(0, Tp.e)(pp.manifest.apiVersion)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L3436-L3507` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L160) · [Before (L3436-L3507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L3436-L3507)

```diff
-       let {
-         name: wT,
-         onChange: NT,
-         min: yT,
-         max: rT,
-         step: YT,
-         initValue: GT,
-         circleInfoText: VT,
-         format: hT,
-         formatLabel: mT = hT,
-         className: BT,
-         padStep: FT,
-         disabled: RT = !1,
-         selectableMax: ST,
-         cappedNote: DT,
-         cappedNoteOnPush: MT = !1,
- ... (56 more removed lines; see GitHub link above)
+       return bp ??= pp.eW((0, Ip.shaderPackTextures)()), bp
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L3511` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L163) · [Before (L3511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L3511)

```diff
-     function ST(TT) {
+     function np(pp, op) {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L3513` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L165) · [Before (L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L3513)

```diff
-       return (null !== (wT = String(TT).split(".")[1]) && void 0 !== wT ? wT : "").length
+       return (null === (gp = pp.validation) || void 0 === gp ? void 0 : gp.headerVersion) !== Mp(op)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L3517-L3646` → after: `L169-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L169-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L169-L172) · [Before (L3517-L3646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L3517-L3646)

```diff
-       let {
-         value: wT,
-         min: NT,
-         max: rT,
-         step: xT,
-         onChange: YT,
-         orientation: GT,
-         reverse: oT,
-         setIsChanging: VT,
-         tooltip: hT,
-         labels: BT,
-         handleLabel: FT,
-         format: AT,
-         onChangeStart: DT,
-         onChangeComplete: MT,
-         padStep: uT,
- ... (114 more removed lines; see GitHub link above)
+       return ip((async () => {
+         const op = await (0, Bp.c)(!0);
+         (null !== pp || null !== op && null !== (0, Op.g)(op)) && Wp(op, pp)
+       }))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L3649-L3671` → after: `L175-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L175-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L175-L178) · [Before (L3649-L3671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L3649-L3671)

```diff
-     function MT(TT) {
-       let {
-         label: wT,
-         options: NT,
-         value: dT,
-         onChange: yT,
-         circleInfoText: rT
-       } = TT;
-       return (0, WT.jsxs)("div", {
-         className: "SettingBox SegmentedSettingRow",
-         children: [(0, WT.jsxs)("div", {
-           className: "SliderText",
-           children: [wT, rT && (0, WT.jsx)(xT.b, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: rT
-           })]
- ... (7 more removed lines; see GitHub link above)
+     function mp() {
+       return ip((async () => {
+         (0, Dp.f)(null)
+       }))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L3673-L3775` → after: `L180-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L180-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/183.js#L180-L182) · [Before (L3673-L3775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/183.js#L3673-L3775)

```diff
-   },
-   11340: (TT, wT, NT) => {
-     NT.d(wT, {
-       b: () => ST,
-       c: () => RT,
-       e: () => VT,
-       h: () => AT,
-       i: () => DT,
-       m: () => mT
-     });
-     var dT = NT(2117),
-       yT = NT(2237);
-     const rT = TT => TT >= 56320 && TT <= 57343,
-       xT = TT => TT >= 55296 && TT <= 56319,
-       YT = (TT, wT) => wT >= 2 && rT(TT.charCodeAt(wT - 1)) && xT(TT.charCodeAt(wT - 2)) ? wT - 2 : Math.max(0, wT - 1),
-       GT = (TT, wT) => {
- ... (87 more removed lines; see GitHub link above)
+ 
+     function Wp(pp, op) {
+       null !== pp && Jp(pp, op) && !(0, ap.shaderPackPresetTestStopsForcing)(pp) ? (0, Dp.f)(null !== (0, Op.g)(pp) ? "builtIn" : "active") : (0, Dp.f)(null)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/184.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/184.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533)

#### 1. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/184.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/184.js#L4)

```diff
-   9114: (TT, wT, NT) => {
+   11849: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/184.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/184.js#L6)

```diff
-       encodeBinaryMessageWithMetricsCookies: () => yT
+       c: () => Dp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L8` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/184.js#L8-L11) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/184.js#L8)

```diff
-     var dT = NT(3301);
+     var Zp = gp(18),
+       Tp = gp(1521),
+       zp = gp(9338),
+       Op = gp(1620);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L11` → after: `L14-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L14-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/184.js#L14-L32) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/184.js#L11)

```diff
-       return dT.j.toBuffer(TT)
+       let {
+         note: op
+       } = pp;
+       const {
+         t: gp
+       } = (0, Tp.D)(), {
+         clientEscMenuOptions: Dp
+       } = (0, Zp.m)(["clientEscMenuOptions"]);
+       return (0, Op.jsx)(zp.d, {
+         label: gp("touchSettings:actionButtons"),
+         checked: Dp.touchActionButtons,
+         onClick: pp => {
+           Zp.b.setClientEscMenuOptions({
+             touchActionButtons: pp
+           })
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L13` → after: `L34-L4135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L34-L4135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/184.js#L34-L4135) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/184.js#L13)

```diff
-   }
+   },
+   11833: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => kp,
+       g: () => Lp
+     });
+     gp(11842);
+     var Zp = gp(1521),
+       Tp = gp(64),
+       zp = gp(2573),
+       Op = gp(2581),
+       Dp = gp(1396),
+       ap = gp.n(Dp),
+       Bp = gp(1607),
+       Ip = gp(1954),
+       lp = gp(18),
+ ... (4086 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/185.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/185.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L4-L31` → after: `L4-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L4-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/185.js#L4-L39) · [Before (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/185.js#L4-L31)

```diff
-   9147: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       BloxdDiscordSDK: () => RT,
-       DiscordLoginCancelledError: () => FT,
-       discordPopupTimeoutMs: () => BT
-     });
-     var dT = NT(714),
-       yT = NT(421),
-       rT = NT(1345),
-       xT = NT(1363),
-       YT = NT.n(xT),
-       GT = NT(1424),
-       oT = NT(46),
-       VT = NT(727),
-       hT = NT(2390),
-       mT = NT(1720),
- ... (12 more removed lines; see GitHub link above)
+   11939: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Bp,
+       f: () => ap,
+       j: () => jp,
+       l: () => Ip
+     });
+     var Zp = gp(11907),
+       Tp = gp(4344);
+     const zp = [{
+         id: "shop",
+         key: ".TouchInventoryKey.ShopKey",
+         x: "--touch-shop-onscreen-x",
+         y: "--touch-shop-onscreen-y",
+         on: "--touch-shop-onscreen-on"
+       }, {
+ ... (20 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L33-L37` → after: `L41-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L41-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/185.js#L41-L182) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/185.js#L33-L37)

```diff
-           if (wT.origin !== TT || "oauth_authentication_discord" !== (null === (NT = wT.data) || void 0 === NT ? void 0 : NT.type)) return;
-           if ("string" !== typeof wT.data.code || !wT.data.code) return void this.failPopup(new FT("Discord authentication was cancelled on Discord"));
-           const dT = this.popupWindowPromiseResolve;
-           this.resetPopupState(), null === dT || void 0 === dT || dT(wT.data.code)
-         }))
+           const gp = Dp(pp),
+             Zp = null === (op = pp.parentElement) || void 0 === op ? void 0 : op.style;
+           return gp && Zp ? {
+             x: parseFloat(Zp.getPropertyValue(gp.x)) || 0,
+             y: parseFloat(Zp.getPropertyValue(gp.y)) || 0
+           } : {
+             x: 0,
+             y: 0
+           }
+         }(pp);
+       return {
+         left: op.left - gp.x,
+         top: op.top - gp.y,
+         right: op.right - gp.x,
+         bottom: op.bottom - gp.y,
+         width: op.width,
+ ... (126 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L39-L40` → after: `L184-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L184-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/185.js#L184-L218) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/185.js#L39-L40)

```diff
-       resetPopupState() {
-         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
+       return Ip === Dp ? null : Math.ceil(Op - Ip)
+     }
+ 
+     function lp(pp) {
+       let {
+         start: op,
+         end: gp,
+         width: Zp,
+         zoneRight: zp
+       } = pp;
+       const Op = Math.max(0, Math.floor(gp - op - Zp));
+       return null === zp ? 0 : Math.min(Op, Math.max(0, Math.ceil(zp + Tp - op)))
+     }
+ 
+     function bp(pp) {
+       var op;
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L42` → after: `L220-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L220-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/185.js#L220-L358) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/185.js#L42)

```diff
-       failPopup(TT) {
+       return Tp
+     }
+ 
+     function ip(pp) {
+       return function(pp) {
+         const op = [],
+           gp = (pp, Zp) => {
+             const Tp = pp.getBoundingClientRect();
+             if (Tp.width > 0 && Tp.height > 0) op.push(pp);
+             else if (Zp < 2)
+               for (const op of Array.from(pp.children)) gp(op, Zp + 1)
+           };
+         for (const Zp of pp) gp(Zp, 0);
+         return op
+       }(qp(pp).flatMap((pp => pp.classList.contains("AuraBarWrapper") ? [] : pp.classList.contains("BottomScreenStatBarList") ? Array.from(pp.children) : [pp]))).filter((pp => !pp.matches(Up)))
+     }
+ ... (123 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L44-L62` → after: `L360-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L360-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/185.js#L360-L384) · [Before (L44-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/185.js#L44-L62)

```diff
-         const NT = this.popupWindowPromiseReject;
-         null === (wT = this.popupWindow) || void 0 === wT || wT.close(), this.resetPopupState(), null === NT || void 0 === NT || NT(TT)
-       }
-       openDiscordOAuthWindow() {
-         const TT = WT.e.discordClientID;
-         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${TT}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
-       }
-       async showDiscordAuthPrompt() {
-         return new Promise(((TT, wT) => {
-           mT.NotificationProvider.showPromptPopup({
-             title: "Discord Login Required",
-             confirmText: "Continue",
-             confirmTooltip: "Open Discord login window",
-             cancelText: "Cancel",
-             cancelTooltip: "Cancel Discord login"
-           }).getResult().then((NT => {
- ... (3 more removed lines; see GitHub link above)
+         const op = Up.getBoundingClientRect(),
+           gp = rp.right - rp.left,
+           Dp = rp.bottom - rp.top;
+         Vp.shift = (0, Zp.N)({
+           start: op.left,
+           end: op.right,
+           width: gp,
+           zoneRight: (0, Zp.p)(pp)
+         });
+         const ap = ip.getBoundingClientRect().top,
+           Ip = (0, Zp.o)(Cp, ap),
+           lp = (0, Zp.B)(Cp).filter((pp => !pp.classList.contains("BottomScreenMessage"))),
+           jp = op.left + Vp.shift;
+         if (Vp.rise = (0, Zp.s)(Op, Cp, {
+             left: jp,
+             right: jp + gp,
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L64-L67` → after: `L386-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L386-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/185.js#L386-L590) · [Before (L64-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/185.js#L64-L67)

```diff
-       signInWithPopup() {
-         if (null !== this.popupWindowPromise) return this.popupWindowPromise;
-         const TT = new Promise(((TT, wT) => {
-           this.popupWindowPromiseResolve = TT, this.popupWindowPromiseReject = wT
+       return Dp.set(Cp, Vp), (null !== (lp = ap.get(Cp)) && void 0 !== lp ? lp : 0) !== vp && (0 === vp ? Cp.style.removeProperty("--touch-keys-above-moved-drop") : Cp.style.setProperty("--touch-keys-above-moved-drop", `${vp}px`), ap.set(Cp, vp)), (0, Zp.K)(Cp, dp, Vp, {
+         shift: "--touch-keys-above-shift",
+         riseClass: "KeysAboveUp",
+         rise: "--touch-keys-above-rise"
+       })
+     }
+   },
+   11941: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => yp,
+       g: () => Mp
+     });
+     var Zp = gp(64),
+       Tp = gp(20),
+       zp = gp(11907),
+       Op = gp(4344),
+ ... (189 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L69-L101` → after: `L592-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L592-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/185.js#L592-L649) · [Before (L69-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/185.js#L69-L101)

```diff
-         return this.popupWindowPromise = TT, oT.b.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
-           this.failPopup(new Error("Discord authentication timed out"))
-         }), BT), this.openPopup(TT).catch((wT => {
-           this.popupWindowPromise === TT && this.failPopup(wT instanceof Error ? wT : new Error(String(wT)))
-         })), TT
-       }
-       async openPopup(TT) {
-         let wT = this.openDiscordOAuthWindow();
-         if (!wT) {
-           if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== TT) return;
-           wT = this.openDiscordOAuthWindow()
-         }
-         if (console.log("Discord OAuth window opened:", wT), !wT) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
-         this.popupWindow = wT;
-         const NT = window.setInterval((() => {
-           wT.closed && this.popupWindowPromise === TT && (window.clearInterval(NT), this.popupWindowCheckInterval = null, window.setTimeout((() => {
- ... (17 more removed lines; see GitHub link above)
+       Fp.set(ap, Vp), (null === Up || void 0 === Up ? void 0 : Up.overSlots) !== Vp.overSlots && ap.classList.toggle("ShopOverSlots", Vp.overSlots);
+       return (0, Ip.K)(ap, Up, Vp, {
+         shift: "--touch-shop-above-shift",
+         riseClass: "ShopAboveUp",
+         rise: "--touch-shop-above-rise"
+       }) || (null !== (Zp = null === Up || void 0 === Up ? void 0 : Up.overSlots) && void 0 !== Zp && Zp) !== Vp.overSlots
+     }
+ 
+     function Jp(pp) {
+       return Array.from(pp.querySelectorAll(Lp)).flatMap((pp => {
+         const op = pp.firstElementChild ? (0, Dp.b)(pp) : null;
+         return op && op.right > op.left && op.bottom > op.top ? [op] : []
+       }))
+     }
+     const Lp = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)";
+ 
+ ... (42 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L103-L126` → after: `L651-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L651-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/185.js#L651-L813) · [Before (L103-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/185.js#L103-L126)

```diff
-         return oT.b.setItem(this.bloxdDiscordRefreshTokenKey, dT), NT
-       }
-       hasCurrentUser() {
-         const TT = oT.b.getItem(this.bloxdDiscordRefreshTokenKey);
-         return !(0, VT.s)(TT)
-       }
-       async getCurrentUser(TT) {
-         const wT = oT.b.getItem(this.bloxdDiscordRefreshTokenKey);
-         if (!wT) return null;
-         let NT;
-         try {
-           const dT = await YT()((async () => {
-             try {
-               return await (0, rT.postJsonWithMetricsCookiesAndJsonResponse)(`${GT.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
-                 refreshToken: wT
-               }, {
- ... (8 more removed lines; see GitHub link above)
+         for (const pp of (0, Ip.C)(Zp)) Cp.observe(pp, {
+           childList: !0,
+           subtree: !0
+         });
+         yp(document), lp();
+         const ip = () => {
+             qp(!0)
+           },
+           rp = [(0, Tp.f)(Op.f, ip), (0, Tp.f)(ap.c, ip)],
+           dp = new MutationObserver((() => {
+             qp(!1)
+           }));
+         return pp.current && dp.observe(pp.current, {
+           attributes: !0,
+           attributeFilter: ["data-pressing"],
+           subtree: !0
+ ... (147 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L128-L132` → after: `L815-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L815-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/185.js#L815-L840) · [Before (L128-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/185.js#L128-L132)

```diff
-           NT = dT.accessToken, oT.b.setItem(this.bloxdDiscordRefreshTokenKey, dT.refreshToken)
-         } catch (dT) {
-           if (ST(dT)) return oT.b.removeItem(this.bloxdDiscordRefreshTokenKey), null;
-           if ((0, hT.c)(dT)) throw dT;
-           return console.error("Failed to refresh Discord access token:", dT), null
+         if ("hold" === Op || "none" === Op) return "hold" === Op ? "hold" : null;
+         const ap = Zp.getBoundingClientRect();
+         if (0 === ap.width || 0 === ap.height) return null;
+         const Bp = "drawn" === Op && (Tp || gp.classList.contains("AutorunHome")) ? function(pp, op) {
+           const gp = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(pp.style.transform),
+             Zp = parseFloat(pp.style.width);
+           if (!gp || !(Zp > 0)) return null;
+           const Tp = op.left + Number(gp[1]),
+             zp = op.top + Number(gp[2]);
+           return {
+             left: Tp,
+             top: zp,
+             right: Tp + Zp,
+             bottom: zp + Zp
+           }
+         }(gp, ap) : null;
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L135` → after: `L847-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L847-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/185.js#L847-L850) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/185.js#L135)

```diff
-           accessToken: NT
+           left: bp,
+           top: jp,
+           right: bp + lp,
+           bottom: jp + lp
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L138-L139` → after: `L1339-L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1339-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/185.js#L1339-L1352) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/185.js#L138-L139)

```diff
-       signOut() {
-         this.failPopup(new FT("Signed out of Discord during login")), oT.b.removeItem(this.bloxdDiscordRefreshTokenKey)
+     }
+ 
+     function Ip(pp, op) {
+       const {
+         faces: gp
+       } = pp;
+       return null === gp || zp.some((pp => Op[pp] === op && void 0 !== gp[pp]))
+     }
+ 
+     function lp(pp, op) {
+       const gp = {};
+       for (const Zp of [...Dp(op), "G"]) {
+         const op = pp.names[Zp];
+         op && (gp[Op[Zp]] = op)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L144` → after: `L1729-L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1729-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/185.js#L1729-L1745) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/185.js#L144)

```diff
-       return TT instanceof dT.e && 435 === TT.httpCode && !(0, hT.c)(TT)
+       return "object" === typeof pp ? pp.option : pp
+     }
+ 
+     function zp(pp, op) {
+       var gp;
+       if ("dropdown" === (null === (gp = pp.userInput) || void 0 === gp ? void 0 : gp.type) && "object" === typeof pp.userInput.dropdownOptions[0]) {
+         for (const gp of pp.userInput.dropdownOptions)
+           if (Tp(gp) === op) return "object" === typeof gp ? gp.cost : pp.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", pp, "input:", op)
+       }
+       return pp.cost
+     }
+ 
+     function Op(pp, op, gp) {
+       var Zp;
+       const Tp = null !== (Zp = gp.excludedPlayers) && void 0 !== Zp ? Zp : [op];
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/186.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/186.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/186.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/186.js#L2)

```diff
- export const ids = [186];
+ export const ids = [186, 279];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L4-L11` → after: `L4-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L4-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/186.js#L4-L756) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/186.js#L4-L11)

```diff
-   9160: (TT, wT, NT) => {
-     NT.d(wT, {
-       e: () => xT,
-       i: () => YT
-     });
-     var dT = NT(120);
-     const yT = "AW-16469618203",
-       rT = !(0, dT.isMobileApp)();
+   41048: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => ip,
+       f: () => jp,
+       j: () => Cp
+     });
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(4400),
+       Op = gp(41060),
+       Dp = gp(41080),
+       ap = gp(1521),
+       Bp = gp(41056),
+       Ip = gp(41077),
+       lp = gp(1620);
+ 
+ ... (737 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L14-L51` → after: `L759-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L759-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/186.js#L759-L763) · [Before (L14-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/186.js#L14-L51)

```diff
-       rT && window.gtag("config", yT)
-     }
- 
-     function YT() {
-       rT && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${yT}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
-     }
-   },
-   9153: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       BloxdFirebaseSdk: () => WT
-     });
-     var dT = NT(1180),
-       yT = NT(5512),
-       rT = NT(9160),
- ... (22 more removed lines; see GitHub link above)
+       return (0, zp.isMobile)() && "function" === typeof navigator.vibrate
+     }
+     const ap = new class {
+       constructor(pp) {
+         this.deps = pp, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L53-L179` → after: `L765-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L765-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/186.js#L765-L772) · [Before (L53-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/186.js#L53-L179)

```diff
-       static async setupInternal() {
-         const TT = await Promise.all([NT.e(318), NT.e(317)]).then((() => NT(41775))),
-           wT = await Promise.all([NT.e(318), NT.e(319)]).then((() => NT(41805))),
-           BT = await Promise.all([NT.e(318), NT.e(320)]).then((() => NT(41813))),
-           FT = TT.initializeApp({
-             ...VT,
-             measurementId: yT.bloxdGa4MeasurementId
-           });
-         (0, yT.setUpGtag)(), window.gtag("config", yT.bloxdGa4MeasurementId), (0, yT.markBloxdGa4Configured)(), (0, rT.e)();
-         const RT = wT.getAnalytics(FT),
-           ST = {
-             portal: xT.currentUrl.getSearchParam("portal") || "root",
-             loggedIn: !1
-           };
-         wT.setUserProperties(RT, ST);
-         const AT = BT.initializeAuth(FT, {
- ... (111 more removed lines; see GitHub link above)
+       play(pp, op) {
+         var gp;
+         if (!this.deps.enabled()) return;
+         const Zp = Op[pp],
+           Tp = null !== op && void 0 !== op ? op : Zp.pattern;
+         if (null === Tp) return void console.warn("No vibration pattern for", pp);
+         const zp = this.deps.now();
+         zp - this.lastAnyAt < 40 && Zp.priority < this.playingPriority || zp - (null !== (gp = this.lastAt.get(pp)) && void 0 !== gp ? gp : -1 / 0) < Zp.minGapMs || zp < this.playingUntil && Zp.priority < this.playingPriority || (this.lastAt.set(pp, zp), this.lastAnyAt = zp, this … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L181-L182` → after: `L774-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L774-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/186.js#L774-L797) · [Before (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/186.js#L181-L182)

```diff
-     }
-   }
+     }({
+       vibrate: pp => {
+         navigator.vibrate([...pp])
+       },
+       now: () => performance.now(),
+       enabled: () => Dp() && Zp.b.get("isTouchScreen") && Zp.b.get("clientEscMenuOptions").vibration && !(0, Tp.f)()
+     })
+   },
+   37874: (pp, op, gp) => {
+     function Zp(pp, op, gp) {
+       "x" === gp ? pp.scrollLeft = Math.min(op.offsetLeft, Math.max(pp.scrollLeft, op.offsetLeft + op.offsetWidth - pp.clientWidth)) : pp.scrollTop = Math.min(op.offsetTop, Math.max(pp.scrollTop, op.offsetTop + op.offsetHeight - pp.clientHeight))
+     }
+     gp.d(op, {
+       d: () => Zp
+     })
+   },
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/187.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/187.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623)

#### 1. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/187.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/187.js#L4-L6)

```diff
-   9163: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       BloxdDiscordActivitySdk: () => kT
+   9366: (pp, op, gp) => {
+     gp.d(op, {
+       encodeBinaryMessageWithMetricsCookies: () => Tp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L8-L389` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/187.js#L8-L11) · [Before (L8-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/187.js#L8-L389)

```diff
-     var dT = NT(9171),
-       yT = NT(421),
-       rT = NT(727),
-       xT = NT(2230),
-       YT = NT(1706),
-       GT = NT(26),
-       oT = NT(1432),
-       VT = NT(143),
-       hT = NT(1414),
-       mT = NT(1475),
-       WT = NT(2938);
-     const BT = {
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
- ... (366 more removed lines; see GitHub link above)
+     var Zp = gp(3415);
+ 
+     function Tp(pp) {
+       return Zp.h.toBuffer(pp)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/188.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/188.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L4-L5395` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/188.js#L4-L21) · [Before (L4-L5395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/188.js#L4-L5395)

```diff
-   9171: (TT, wT, NT) => {
-     NT.d(wT, {
-       c: () => Pr,
-       f: () => HN,
-       j: () => Ax,
-       l: () => IN
-     });
-     var dT = {};
-     NT.r(dT), NT.d(dT, {
-       c: () => zd,
-       h: () => nd,
-       d: () => pd,
-       j: () => bd,
-       k: () => ld,
-       l: () => my,
-       t: () => Ed,
- ... (5376 more removed lines; see GitHub link above)
+   9399: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       BloxdDiscordSDK: () => ip,
+       DiscordLoginCancelledError: () => Cp,
+       discordPopupTimeoutMs: () => qp
+     });
+     var Zp = gp(762),
+       Tp = gp(430),
+       zp = gp(1446),
+       Op = gp(1467),
+       Dp = gp.n(Op),
+       ap = gp(1531),
+       Bp = gp(33),
+       Ip = gp(776),
+       lp = gp(2487),
+       bp = gp(1840),
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L5397-L5399` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/188.js#L23-L24) · [Before (L5397-L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/188.js#L5397-L5399)

```diff
-       constructor(TT) {
-         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-         super(wT), this.code = TT, this.message = wT, this.name = "Discord SDK Error"
+       constructor() {
+         super(...arguments), this.name = zp.discordLoginCancelledErrorName
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L5433-L5518` → after: `L28-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L28-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/188.js#L28-L31) · [Before (L5433-L5518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/188.js#L5433-L5518)

```diff
-       getTransfer(TT) {
-         var wT;
-         switch (TT.cmd) {
-           case bd.SUBSCRIBE:
-           case bd.UNSUBSCRIBE:
-             return;
-           default:
-             return null !== (wT = TT.transfer) && void 0 !== wT ? wT : void 0
-         }
-       }
-       constructor(TT, wT) {
-         var NT;
-         if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new hT, this.pendingCommands = new Map, this.sendCommand = TT => {
-             var wT;
-             if (null == this.source) throw new Error("Attempting to send message before initialization");
-             const NT = cr();
- ... (70 more removed lines; see GitHub link above)
+       constructor() {
+         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
+         const pp = new URL(this.discordRedirectUrl).origin;
+         window.addEventListener("message", (op => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L5520-L5553` → after: `L33-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/188.js#L33-L36) · [Before (L5520-L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/188.js#L5520-L5553)

```diff
-           return [null !== (TT = window.parent.opener) && void 0 !== TT ? TT : window.parent, document.referrer ? document.referrer : "*"]
-         }(), this.addOnReadyListener(), this.handshake()
-       }
-       close(TT, wT) {
-         var NT;
-         window.removeEventListener("message", this.handleMessage);
-         const dT = cr();
-         null === (NT = this.source) || void 0 === NT || NT.postMessage([Kr.CLOSE, {
-           code: TT,
-           message: wT,
-           nonce: dT
-         }], this.sourceOrigin)
-       }
-       async subscribe(TT, wT) {
-         for (var NT = arguments.length, dT = new Array(NT > 2 ? NT - 2 : 0), yT = 2; yT < NT; yT++) dT[yT - 2] = arguments[yT];
-         const [rT] = dT, xT = this.eventBus.listenerCount(TT), YT = this.eventBus.on(TT, wT);
- ... (18 more removed lines; see GitHub link above)
+           if (op.origin !== pp || "oauth_authentication_discord" !== (null === (gp = op.data) || void 0 === gp ? void 0 : gp.type)) return;
+           if ("string" !== typeof op.data.code || !op.data.code) return void this.failPopup(new Cp("Discord authentication was cancelled on Discord"));
+           const Zp = this.popupWindowPromiseResolve;
+           this.resetPopupState(), null === Zp || void 0 === Zp || Zp(op.data.code)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L5556-L5562` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/188.js#L39-L40) · [Before (L5556-L5562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/188.js#L5556-L5562)

```diff
-       parseMajorMobileVersion() {
-         if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
-           return parseInt(this.mobileAppVersion.split(".")[0])
-         } catch (TT) {
-           return -1
-         }
-         return -1
+       resetPopupState() {
+         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L5564` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/188.js#L42) · [Before (L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/188.js#L5564)

```diff
-       handshake() {
+       failPopup(pp) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L5566-L5577` → after: `L44-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L44-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/188.js#L44-L61) · [Before (L5566-L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/188.js#L5566-L5577)

```diff
-         const wT = {
-             v: 1,
-             encoding: "json",
-             client_id: this.clientId,
-             frame_id: this.frameId
-           },
-           NT = this.parseMajorMobileVersion();
-         (this.platform === HN.DESKTOP || NT >= 250) && (wT.sdk_version = this.sdkVersion), null === (TT = this.source) || void 0 === TT || TT.postMessage([Kr.HANDSHAKE, wT], this.sourceOrigin)
-       }
-       addOnReadyListener() {
-         this.eventBus.once(Sy.READY, (() => {
-           this.overrideConsoleLogging(), this.isReady = !0
+         const gp = this.popupWindowPromiseReject;
+         null === (op = this.popupWindow) || void 0 === op || op.close(), this.resetPopupState(), null === gp || void 0 === gp || gp(pp)
+       }
+       openDiscordOAuthWindow() {
+         const pp = jp.e.discordClientID;
+         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${pp}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
+       }
+       async showDiscordAuthPrompt() {
+         return new Promise(((pp, op) => {
+           bp.NotificationProvider.showPromptPopup({
+             title: "Discord Login Required",
+             confirmText: "Continue",
+             confirmTooltip: "Open Discord login window",
+             cancelText: "Cancel",
+             cancelTooltip: "Cancel Discord login"
+           }).getResult().then((gp => {
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L5580-L5598` → after: `L64-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L64-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/188.js#L64-L103) · [Before (L5580-L5598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/188.js#L5580-L5598)

```diff
-       overrideConsoleLogging() {
-         if (this.configuration.disableConsoleLogOverride) return;
-         const TT = (TT, wT) => {
-           this.commands.captureLog({
-             level: TT,
-             message: wT
-           })
-         };
-         gr.forEach((wT => {
-           ! function(TT, wT, NT) {
-             const dT = TT[wT],
-               yT = TT;
-             dT && (TT[wT] = function() {
-               const TT = [].slice.call(arguments),
-                 rT = "" + TT.join(" ");
-               NT(wT, rT), dT.apply(yT, TT)
- ... (3 more removed lines; see GitHub link above)
+       signInWithPopup() {
+         if (null !== this.popupWindowPromise) return this.popupWindowPromise;
+         const pp = new Promise(((pp, op) => {
+           this.popupWindowPromiseResolve = pp, this.popupWindowPromiseReject = op
+         }));
+         return this.popupWindowPromise = pp, Bp.e.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
+           this.failPopup(new Error("Discord authentication timed out"))
+         }), qp), this.openPopup(pp).catch((op => {
+           this.popupWindowPromise === pp && this.failPopup(op instanceof Error ? op : new Error(String(op)))
+         })), pp
+       }
+       async openPopup(pp) {
+         let op = this.openDiscordOAuthWindow();
+         if (!op) {
+           if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== pp) return;
+           op = this.openDiscordOAuthWindow()
+ ... (24 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L5600-L5601` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/188.js#L105-L107) · [Before (L5600-L5601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/188.js#L5600-L5601)

```diff
-       handleClose(TT) {
-         Oy.parse(TT)
+       hasCurrentUser() {
+         const pp = Bp.e.getItem(this.bloxdDiscordRefreshTokenKey);
+         return !(0, Ip.G)(pp)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L5603-L5605` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/188.js#L109-L111) · [Before (L5603-L5605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/188.js#L5603-L5605)

```diff
-       handleHandshake() {}
-       handleFrame(TT) {
-         var wT, NT;
+       async getCurrentUser(pp) {
+         const op = Bp.e.getItem(this.bloxdDiscordRefreshTokenKey);
+         if (!op) return null;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L5608` → after: `L114-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L114-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/188.js#L114-L128) · [Before (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/188.js#L5608)

```diff
-           dT = Zy(TT)
+           const Zp = await Dp()((async () => {
+             try {
+               return await (0, zp.postJsonWithMetricsCookiesAndJsonResponse)(`${ap.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
+                 refreshToken: op
+               }, {
+                 retries: 0
+               }, pp.getMetricsCookies())
+             } catch (gp) {
+               if (Up(gp)) throw new(Dp().AbortError)(gp);
+               (0, lp.e)(gp)
+             }
+           }), {
+             retries: 3
+           });
+           gp = Zp.accessToken, Bp.e.setItem(this.bloxdDiscordRefreshTokenKey, Zp.refreshToken)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L5610-L5881` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/188.js#L130-L132) · [Before (L5610-L5881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/188.js#L5610-L5881)

```diff
-           return console.error("Failed to parse", TT), void console.error(yT)
-         }
-         if ("DISPATCH" === dT.cmd) this.eventBus.emit(dT.evt, dT.data);
-         else {
-           if (dT.evt === Ry) {
-             if (null != dT.nonce) return null === (wT = this.pendingCommands.get(dT.nonce)) || void 0 === wT || wT.reject(dT.data), void this.pendingCommands.delete(dT.nonce);
-             this.eventBus.emit("error", new br(dT.data.code, dT.data.message))
-           }
-           if (null == dT.nonce) return void console.error("Missing nonce", TT);
-           null === (NT = this.pendingCommands.get(dT.nonce)) || void 0 === NT || NT.resolve(dT), this.pendingCommands.delete(dT.nonce)
-         }
-       }
-       _getSearch() {
-         return "undefined" === typeof window ? "" : window.location.search
-       }
-     }
- ... (256 more removed lines; see GitHub link above)
+           if (Up(Zp)) return Bp.e.removeItem(this.bloxdDiscordRefreshTokenKey), null;
+           if ((0, lp.c)(Zp)) throw Zp;
+           return console.error("Failed to refresh Discord access token:", Zp), null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L5883-L5951` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/188.js#L134-L135) · [Before (L5883-L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/188.js#L5883-L5951)

```diff
-         yT = rT
-       }
-     }
- 
-     function dx(TT) {
-       for (var wT = 7 * TT.e, NT = TT.d[0]; NT >= 10; NT /= 10) wT++;
-       return wT
-     }
- 
-     function yx(TT, wT, NT) {
-       if (wT > TT.LN10.sd()) throw sr = !0, NT && (TT.precision = NT), Error(ar + "LN10 precision limit exceeded");
-       return Gx(new TT(TT.LN10), wT)
-     }
- 
-     function rx(TT) {
-       for (var wT = ""; TT--;) wT += "0";
- ... (53 more removed lines; see GitHub link above)
+         return {
+           accessToken: gp
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L5972-L5978` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/188.js#L138-L139) · [Before (L5972-L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/188.js#L5972-L5978)

```diff
-       for (VT && (NT = GT, GT = hT, hT = NT, wT.s = -wT.s), YT = GT.length, yT = hT.length - YT; yT > 0; --yT) GT[YT++] = 0;
-       for (yT = hT.length; yT > xT;) {
-         if (GT[--yT] < hT[yT]) {
-           for (rT = yT; rT && 0 === GT[--rT];) GT[rT] = Cr - 1;
-           --GT[rT], GT[yT] += Cr
-         }
-         GT[yT] -= hT[yT]
+       signOut() {
+         this.failPopup(new Cp("Signed out of Discord during login")), Bp.e.removeItem(this.bloxdDiscordRefreshTokenKey)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L5997-L6007` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/188.js#L144) · [Before (L5997-L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/188.js#L5997-L6007)

```diff
-       if (!TT || "object" !== typeof TT) throw Error(ar + "Object expected");
-       var wT, NT, dT, yT = ["precision", 1, zr, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-       for (wT = 0; wT < yT.length; wT += 3)
-         if (void 0 !== (dT = TT[NT = yT[wT]])) {
-           if (!(vr(dT) === dT && dT >= yT[wT + 1] && dT <= yT[wT + 2])) throw Error(pr + NT + ": " + dT);
-           this[NT] = dT
-         } if (void 0 !== (dT = TT[NT = "LN10"])) {
-         if (dT != Math.LN10) throw Error(pr + NT + ": " + dT);
-         this[NT] = new this(dT)
-       }
-       return this
+       return pp instanceof Zp.b && 435 === pp.httpCode && !(0, lp.c)(pp)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/189.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/189.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/189.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/189.js#L4-L7)

```diff
-   9174: (TT, wT, NT) => {
-     NT.r(wT), NT.d(wT, {
-       BloxdMsnAccountSdk: () => hT,
-       MsnSdkAdaptor: () => FT
+   9408: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Op,
+       f: () => Dp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L9-L15` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/189.js#L9-L11) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/189.js#L9-L15)

```diff
-     var dT = NT(1698),
-       yT = NT(1398),
-       rT = NT(6024),
-       xT = NT(727),
-       YT = NT(2213);
-     const GT = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let oT = null;
+     var Zp = gp(106);
+     const Tp = "AW-16469618203",
+       zp = !(0, Zp.isMobileApp)();
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L18-L21` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/189.js#L14) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/189.js#L18-L21)

```diff
-       return oT ??= async function() {
-         await (0, yT.d)(GT, {}, !1);
-         for (let TT = 0; TT < 50 && !window.$msstart; TT++) await (0, xT.w)(100)
-       }(), oT
+       zp && window.gtag("config", Tp)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L28-L30` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/189.js#L48) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/189.js#L28-L30)

```diff
-           await Promise.race([VT(), (0, xT.w)(1e4).then((() => {
-             throw new Error("Not loaded after 10000ms")
-           }))])
+           return await jp.setupInternal()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L32-L44` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/189.js#L50) · [Before (L32-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/189.js#L32-L44)

```diff
-           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", TT), null
-         }
-         return window.$msstart ? new hT : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
-       }
-       async getSignedInUser() {
-         const TT = (0, YT.b)();
-         if (null !== TT) return TT;
-         try {
-           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, xT.w)(1e4).then((() => {
-             throw new Error("No answer after 10000ms")
-           }))])
-         } catch (wT) {
-           return "USER_NOT_CONSENTED" !== (null === wT || void 0 === wT ? void 0 : wT.code) && console.error("Failed to get the signed-in MSN Play player:", wT), null
+           return console.error("Failed to setup Firebase SDK:", pp), null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L47-L49` → after: `L53-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L53-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/189.js#L53-L179) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/189.js#L47-L49)

```diff
-       async signIn() {
-         var TT;
-         return null !== (TT = (0, YT.b)()) && void 0 !== TT ? TT : await window.$msstart.signInAsync()
+       static async setupInternal() {
+         const pp = await Promise.all([gp.e(325), gp.e(324)]).then((() => gp(42833))),
+           op = await Promise.all([gp.e(325), gp.e(326)]).then((() => gp(42857))),
+           qp = await Promise.all([gp.e(325), gp.e(327)]).then((() => gp(42859))),
+           Cp = pp.initializeApp({
+             ...Ip,
+             measurementId: Tp.bloxdGa4MeasurementId
+           });
+         (0, Tp.setUpGtag)(), window.gtag("config", Tp.bloxdGa4MeasurementId), (0, Tp.markBloxdGa4Configured)(), (0, zp.c)();
+         const ip = op.getAnalytics(Cp),
+           Up = {
+             portal: Op.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         op.setUserProperties(ip, Up);
+         const rp = qp.initializeAuth(Cp, {
+ ... (111 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/190.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/190.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/190.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/190.js#L4)

```diff
-   9182: (TT, wT, NT) => {
+   9417: (pp, op, gp) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/190.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/190.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => rT
+       BloxdDiscordActivitySdk: () => Rp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L8-L10` → after: `L8-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L8-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/190.js#L8-L118) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/190.js#L8-L10)

```diff
-     var dT = NT(1698),
-       yT = NT(1398);
-     class rT extends dT.e {
+     var Zp = gp(9420),
+       Tp = gp(430),
+       zp = gp(776),
+       Op = gp(2348),
+       Dp = gp(1817),
+       ap = gp(18),
+       Bp = gp(1536),
+       Ip = gp(129),
+       lp = gp(1521),
+       bp = gp(1574),
+       jp = gp(3048);
+     const qp = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+         Escape: "Escaping",
+         Parkour: "Parkouring",
+ ... (95 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L12` → after: `L120-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L120-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/190.js#L120-L179) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/190.js#L12)

```diff
-         super(), this.setOnEndCb = TT, this.name = "gamedistribution"
+         this.discordSdk = pp
+       }
+       async getSkus() {
+         const {
+           skus: pp
+         } = await (0, dp.e)("getSkus", this.discordSdk.commands.getSkus()), op = bp.f.get().getCurrentLanguageCode();
+         return pp.map((pp => {
+           let {
+             id: gp,
+             price: Tp
+           } = pp;
+           return {
+             id: gp,
+             displayPrice: Zp.h.formatPrice(Tp, op)
+           }
+         }))
+ ... (44 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L15-L46` → after: `L182-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L182-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/190.js#L182-L242) · [Before (L15-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/190.js#L15-L46)

```diff
-         let TT;
-         let wT;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: NT => {
-             const dT = () => {
-               wT && (window.adCompleteSoResume(), wT = !1), TT && (TT(), TT = null)
-             };
-             switch (NT.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), wT = !1, TT ? (TT(), TT = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
-                 }), wT = !0;
- ... (16 more removed lines; see GitHub link above)
+         console.log("Setting up Discord SDK with client id", Bp.e.discordClientID);
+         const pp = new Zp.d(Bp.e.discordClientID, {
+           disableConsoleLogOverride: !0
+         });
+         let op = !1;
+         setTimeout((() => {
+           op || (console.warn("Discord SDK took too long to initialize"), (0, Op.reloadBloxd)())
+         }), 15e3), await pp.ready(), op = !0;
+         const gp = new Rp(pp);
+         return gp.isMobilePlatform() ? (gp.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
+           gp.applyDiscordSafeAreaNotch()
+         }))) : await gp.encourageHardwareAcceleration(), gp
+       }
+       async encourageHardwareAcceleration() {
+         try {
+           const {
+ ... (45 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L49-L52` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/190.js#L245-L246) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/190.js#L49-L52)

```diff
-         }, await (0, yT.d)("https://html5.api.gamedistribution.com/main.min.js", {
-           id: "gamedistribution-jssdk"
-         }), new rT((wT => {
-           TT = wT
+         })).catch((op => {
+           console.error(`Failed to update Discord activity rich presence with description="${pp}":`, op)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L55-L64` → after: `L249-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L249-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/190.js#L249-L388) · [Before (L55-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/190.js#L55-L64)

```diff
-       playVideoAd(TT, wT) {
-         this.setOnEndCb(TT), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
-       }
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
-       }
-       renderBanner(TT) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(TT.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, TT.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: TT.divId
-         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((TT => console.info(TT)))) : console.error("window.gdsdk.AdType.Display is undefined")
+       async invite(pp, op) {
+         try {
+           return await (0, dp.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
+         } catch (Zp) {
+           console.log("Discord's invite dialog didn't open, so sharing a link instead:", Zp)
+         }
+         const {
+           success: gp
+         } = await (0, dp.e)("shareLink", this.discordSdk.commands.shareLink({
+           message: op,
+           custom_id: null !== pp && void 0 !== pp ? pp : void 0
+         }));
+         return gp ? "share_link" : "share_link_closed"
+       }
+       getLaunchCustomId() {
+         return this.discordSdk.customId
+ ... (124 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/191.js` (li2brt.08939313 → wzxp2c.0107583b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/191.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/191.js#L4-L11) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/191.js#L4)

```diff
-   9186: (TT, wT, NT) => {
+   9420: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => cz,
+       f: () => oZ,
+       h: () => rO,
+       k: () => Kg
+     });
+     var Zp = {};
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L6` → after: `L13-L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L13-L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/191.js#L13-L2557) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/191.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => rT
+       b: () => PZ,
+       g: () => YZ,
+       e: () => uZ,
+       k: () => LZ,
+       l: () => JZ,
+       p: () => bT,
+       v: () => XZ,
+       t: () => mZ,
+       w: () => CT,
+       y: () => OT,
+       z: () => qT,
+       D: () => kZ,
+       F: () => MZ,
+       J: () => aT,
+       N: () => lT,
+       Q: () => jT,
+ ... (2529 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L8-L10` → after: `L2559-L2650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2559-L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/191.js#L2559-L2650) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/191.js#L8-L10)

```diff
-     var dT = NT(1698),
-       yT = NT(1398);
-     class rT extends dT.e {
+     class no extends Gp {
+       _parse(pp) {
+         if (pp.data !== this._def.value) {
+           const op = this._getOrReturnCtx(pp);
+           return Vp(op, {
+             received: op.data,
+             code: qp.invalid_literal,
+             expected: this._def.value
+           }), Sp
+         }
+         return {
+           status: "valid",
+           value: pp.data
+         }
+       }
+       get value() {
+ ... (76 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L12-L16` → after: `L2652-L2901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2652-L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/191.js#L2652-L2901) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/191.js#L12-L16)

```diff
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+         super(...arguments), Xp.set(this, void 0)
+       }
+       _parse(pp) {
+         const op = ap.getValidEnumValues(this._def.values),
+           gp = this._getOrReturnCtx(pp);
+         if (gp.parsedType !== bp.string && gp.parsedType !== bp.number) {
+           const pp = ap.objectValues(op);
+           return Vp(gp, {
+             expected: ap.joinValues(pp),
+             received: gp.parsedType,
+             code: qp.invalid_type
+           }), Sp
+         }
+         if (Lp(this, Xp) || kp(this, Xp, new Set(ap.getValidEnumValues(this._def.values))), !Lp(this, Xp).has(pp.data)) {
+           const pp = ap.objectValues(op);
+           return Vp(gp, {
+ ... (234 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L18-L21` → after: `L2903-L2923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2903-L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/191.js#L2903-L2923) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/191.js#L18-L21)

```diff
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const TT = document.getElementsByClassName("ads-popup");
-         for (const wT of TT) wT instanceof HTMLElement && (wT.style.position = "fixed")
+     }
+     uo.create = (pp, op) => new uo({
+       innerType: pp,
+       typeName: fo.ZodCatch,
+       catchValue: "function" === typeof op.catch ? op.catch : () => op.catch,
+       ...cp(op)
+     });
+     class Yo extends Gp {
+       _parse(pp) {
+         if (this._getType(pp) !== bp.nan) {
+           const op = this._getOrReturnCtx(pp);
+           return Vp(op, {
+             code: qp.invalid_type,
+             expected: bp.nan,
+             received: op.parsedType
+           }), Sp
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L23-L24` → after: `L2925-L2940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2925-L2940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/191.js#L2925-L2940) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/191.js#L23-L24)

```diff
-       doAdBreakComplete() {
-         this.adBreakCompleteCallback()
+     }
+     Yo.create = pp => new Yo({
+       typeName: fo.ZodNaN,
+       ...cp(pp)
+     });
+     const xo = Symbol("zod_brand");
+     class Qo extends Gp {
+       _parse(pp) {
+         const {
+           ctx: op
+         } = this._processInputParams(pp), gp = op.data;
+         return this._def.type._parse({
+           data: gp,
+           path: op.path,
+           parent: op
+         })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L26-L27` → after: `L2942-L2943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d40a37e0cb9174752f57444ef7dde324c69a6b84...build/preprod.bloxd.io/wzxp2c.0107583b#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2942-L2943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wzxp2c.0107583b/bundles/preprod.bloxd.io/chunks/js/191.js#L2942-L2943) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d40a37e0cb9174752f57444ef7dde324c69a6b84/bundles/preprod.bloxd.io/chunks/js/191.js#L26-L27)

```diff
-       static async setup() {
-         return await (0, yT.d)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, yT.d)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new rT
+       unwrap() {
+         return this._def.type
```
