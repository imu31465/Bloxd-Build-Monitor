# Changed — Bundle Modifications Report (Part 151 / 167)

- **Updated at**: `2026-12-10T19:50 JST`
- **Part**: `151 / 167` (**396** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 150](part-150.md) · [Part 152 →](part-152.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderDebug.js` (8wx45.6e265ffb → hvkwon.28d2233f · continued)

- **File**: `bundles/bloxd.io/chunks/js/renderDebug.js` (233 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9)

#### 172. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1019` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1019) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1019)

```diff
-         const ht = String(null !== (Rt = Lt.entryPoint) && void 0 !== Rt ? Rt : "");
+         const eN = String(null !== (ON = tN.entryPoint) && void 0 !== ON ? ON : "");
```

#### 173. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1023-L1026` → after: `L1023-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1023-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1023-L1026) · [Before (L1023-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1023-L1026)

```diff
-           const tt = null !== (At = pt.depthStencil) && void 0 !== At ? At : {},
-             Lt = null !== (bt = pt.multisample) && void 0 !== bt ? bt : {},
-             Rt = String(null !== (Ut = tt.depthCompare) && void 0 !== Ut ? Ut : "");
-           ot(`WebGPU terrain pipeline ${ht}: depth ${String(null!==(Gt=tt.format)&&void 0!==Gt?Gt:"none")} ${Rt}${Rt.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(et=Lt.count)&&void 0!==et?et:1)}`)
+           const NN = null !== (VN = nN.depthStencil) && void 0 !== VN ? VN : {},
+             tN = null !== (uN = nN.multisample) && void 0 !== uN ? uN : {},
+             ON = String(null !== (KN = NN.depthCompare) && void 0 !== KN ? KN : "");
+           XN(`WebGPU terrain pipeline ${eN}: depth ${String(null!==(HN=NN.format)&&void 0!==HN?HN:"none")} ${ON}${ON.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(FN=tN.count)&&void 0!==FN?FN:1)}`)
```

#### 174. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1032` → after: `L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1032) · [Before (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1032)

```diff
-       (0, Zt.i)(tt, "setPipeline", (tt => function() {
+       (0, kN.j)(NN, "setPipeline", (NN => function() {
```

#### 175. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1034` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1034) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1034)

```diff
-         return rp.set(this, ht[0]), (0, Zt.g)(tt, this, ht)
+         return Ln.set(this, eN[0]), (0, kN.f)(NN, this, eN)
```

#### 176. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1036` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1036) · [Before (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1036)

```diff
-       for (const pt of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, Zt.i)(tt, pt, (tt => function() {
+       for (const nN of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, kN.j)(NN, nN, (NN => function() {
```

#### 177. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1040` → after: `L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1040) · [Before (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1040)

```diff
-         return void 0 !== Lt && Mp(pt, Lt, At), (0, Zt.g)(tt, this, At)
+         return void 0 !== tN && Zn(nN, tN, VN), (0, kN.f)(NN, this, VN)
```

#### 178. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1046-L1047` → after: `L1046-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1046-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1046-L1047) · [Before (L1046-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1046-L1047)

```diff
-       (op.draws++, "draw" === tt || "drawIndexed" === tt) && (op.faces += ht[0] * (null !== (Lt = ht[1]) && void 0 !== Lt ? Lt : 1) / 6);
-       if (null !== qp && qp.length < Zt.f) {
+       (Rn.draws++, "draw" === NN || "drawIndexed" === NN) && (Rn.faces += eN[0] * (null !== (tN = eN[1]) && void 0 !== tN ? tN : 1) / 6);
+       if (null !== hn && hn.length < kN.e) {
```

#### 179. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1050` → after: `L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1050) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1050)

```diff
-           return `${pt} ${String(null!==Rt&&void 0!==Rt?Rt:"instances"===pt?1:0)}`
+           return `${nN} ${String(null!==ON&&void 0!==ON?ON:"instances"===nN?1:0)}`
```

#### 180. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1052` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1052) · [Before (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1052)

```diff
-         qp.push(`  ${pt} ${tt} ${Lt.join(" ")}`)
+         hn.push(`  ${nN} ${NN} ${tN.join(" ")}`)
```

#### 181. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1058` → after: `L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1058) · [Before (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1058)

```diff
-       mp = !0, (0, Zt.i)(Ip("GPU"), "requestAdapter", (tt => function() {
+       fn = !0, (0, kN.j)(Xn("GPU"), "requestAdapter", (NN => function() {
```

#### 182. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1060` → after: `L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1060) · [Before (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1060)

```diff
-         return (0, Zt.g)(tt, this, ht).then((tt => {
+         return (0, kN.f)(NN, this, eN).then((NN => {
```

#### 183. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1064-L1066` → after: `L1064-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1064-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1064-L1066) · [Before (L1064-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1064-L1066)

```diff
-             const ht = null !== (pt = tt.info) && void 0 !== pt ? pt : {};
-             ot(`WebGPU adapter ${["vendor","architecture","device","description"].map((tt=>{var pt;return`${tt} "${String(null!==(pt=ht[tt])&&void 0!==pt?pt:"")}"`})).join(" ")}${tt.isFallbackAdapter?" (fallback)":""}`), ot(`WebGPU adapter features ${Qp(tt.features)}`), ot(`WebGP … [truncated]
-           }(tt) : ot(`WebGPU requestAdapter(${JSON.stringify(null!==(pt=ht[0])&&void 0!==pt?pt:{})}) gave none`);
+             const eN = null !== (nN = NN.info) && void 0 !== nN ? nN : {};
+             XN(`WebGPU adapter ${["vendor","architecture","device","description"].map((NN=>{var nN;return`${NN} "${String(null!==(nN=eN[NN])&&void 0!==nN?nN:"")}"`})).join(" ")}${NN.isFallbackAdapter?" (fallback)":""}`), XN(`WebGPU adapter features ${Yn(NN.features)}`), XN(`WebGP … [truncated]
+           }(NN) : XN(`WebGPU requestAdapter(${JSON.stringify(null!==(nN=eN[0])&&void 0!==nN?nN:{})}) gave none`);
```

#### 184. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1069) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1069)

```diff
-       })), (0, Zt.i)(Ip("GPUAdapter"), "requestDevice", (tt => function() {
+       })), (0, kN.j)(Xn("GPUAdapter"), "requestDevice", (NN => function() {
```

#### 185. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1071-L1072` → after: `L1071-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1071-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1071-L1072) · [Before (L1071-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1071-L1072)

```diff
-         return (0, Zt.g)(tt, this, ht).then((tt => (function(tt) {
-           ot(`WebGPU device features ${Qp(tt.features)}`), ot(`WebGPU device limits ${Yp(tt.limits,kp)}`), tt.addEventListener("uncapturederror", (tt => {
+         return (0, kN.f)(NN, this, eN).then((NN => (function(NN) {
+           XN(`WebGPU device features ${Yn(NN.features)}`), XN(`WebGPU device limits ${gn(NN.limits,Fn)}`), NN.addEventListener("uncapturederror", (NN => {
```

#### 186. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1077` → after: `L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1077) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1077)

```diff
-               ot(`WebGPU uncaptured ${null!==(pt=null===Rt||void 0===Rt||null===(ht=Rt.constructor)||void 0===ht?void 0:ht.name)&&void 0!==pt?pt:"error"}: ${Qt(String(null!==(Lt=null===Rt||void 0===Rt?void 0:Rt.message)&&void 0!==Lt?Lt:""),600)}`)
+               XN(`WebGPU uncaptured ${null!==(nN=null===ON||void 0===ON||null===(eN=ON.constructor)||void 0===eN?void 0:eN.name)&&void 0!==nN?nN:"error"}: ${gN(String(null!==(tN=null===ON||void 0===ON?void 0:ON.message)&&void 0!==tN?tN:""),600)}`)
```

#### 187. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1083` → after: `L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1083) · [Before (L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1083)

```diff
-             ot(`WebGPU device lost (${String(tt.reason)}): ${Qt(String(null!==(pt=tt.message)&&void 0!==pt?pt:""),600)}`)
+             XN(`WebGPU device lost (${String(NN.reason)}): ${gN(String(null!==(nN=NN.message)&&void 0!==nN?nN:""),600)}`)
```

#### 188. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1086` → after: `L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1086) · [Before (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1086)

```diff
-           throw ot(`WebGPU requestDevice failed: ${String(tt)}`), tt
+           throw XN(`WebGPU requestDevice failed: ${String(NN)}`), NN
```

#### 189. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1090` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1090) · [Before (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1090)

```diff
-       (0, Zt.i)(tt, "createShaderModule", (tt => function() {
+       (0, kN.j)(NN, "createShaderModule", (NN => function() {
```

#### 190. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1092` → after: `L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1092) · [Before (L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1092)

```diff
-         const bt = (0, Zt.g)(tt, this, Rt);
+         const uN = (0, kN.f)(NN, this, ON);
```

#### 191. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1102` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1102) · [Before (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1102)

```diff
-               pt[String(ht.type)] = (null !== (Lt = pt[String(ht.type)]) && void 0 !== Lt ? Lt : 0) + 1
+               nN[String(eN.type)] = (null !== (tN = nN[String(eN.type)]) && void 0 !== tN ? tN : 0) + 1
```

#### 192. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1104-L1105` → after: `L1104-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1104-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1104-L1105) · [Before (L1104-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1104-L1105)

```diff
-             const Rt = tt.messages.map((tt => `${String(tt.type)} ${String(tt.lineNum)}:${String(tt.linePos)} ${String(tt.message)}`)).join("\n");
-             fp.compile < Zt.b && (fp.compile++, ot(`WebGPU ${ht?"terrain ":""}shader module compiled: ${JSON.stringify(pt)}${Rt?` first: ${Qt(Rt.split("\n")[0],300)}`:""}`)), Rt && It(`WebGPU shader module messages:\n${Qt(Rt)}`)
+             const ON = NN.messages.map((NN => `${String(NN.type)} ${String(NN.lineNum)}:${String(NN.linePos)} ${String(NN.message)}`)).join("\n");
+             Bn.compile < kN.b && (Bn.compile++, XN(`WebGPU ${eN?"terrain ":""}shader module compiled: ${JSON.stringify(nN)}${ON?` first: ${gN(ON.split("\n")[0],300)}`:""}`)), ON && YN(`WebGPU shader module messages:\n${gN(ON)}`)
```

#### 193. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1107-L1108` → after: `L1107-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1107-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1107-L1108) · [Before (L1107-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1107-L1108)

```diff
-         }(bt, String(null !== (pt = (null !== (ht = Rt[0]) && void 0 !== ht ? ht : {}).code) && void 0 !== pt ? pt : "")), bt
-       })), (0, Zt.i)(tt, "createRenderPipeline", (tt => function() {
+         }(uN, String(null !== (nN = (null !== (eN = ON[0]) && void 0 !== eN ? eN : {}).code) && void 0 !== nN ? nN : "")), uN
+       })), (0, kN.j)(NN, "createRenderPipeline", (NN => function() {
```

#### 194. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1110-L1112` → after: `L1110-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1110-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1110-L1112) · [Before (L1110-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1110-L1112)

```diff
-         const At = (0, Zt.g)(tt, this, Lt);
-         return Bp(At, null !== (pt = Lt[0]) && void 0 !== pt ? pt : {}), At
-       })), (0, Zt.i)(tt, "createRenderPipelineAsync", (tt => function() {
+         const VN = (0, kN.f)(NN, this, tN);
+         return Jn(VN, null !== (nN = tN[0]) && void 0 !== nN ? nN : {}), VN
+       })), (0, kN.j)(NN, "createRenderPipelineAsync", (NN => function() {
```

#### 195. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1114) · [Before (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1114)

```diff
-         return (0, Zt.g)(tt, this, ht).then((tt => {
+         return (0, kN.f)(NN, this, eN).then((NN => {
```

#### 196. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1116` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1116) · [Before (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1116)

```diff
-           return Bp(tt, null !== (pt = ht[0]) && void 0 !== pt ? pt : {}), tt
+           return Jn(NN, null !== (nN = eN[0]) && void 0 !== nN ? nN : {}), NN
```

#### 197. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1126-L1128` → after: `L1126-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1126-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1126-L1128) · [Before (L1126-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1126-L1128)

```diff
-             } = null !== pt && void 0 !== pt ? pt : {}, Ut = String(null !== (ht = (null !== (Lt = tt.vertex) && void 0 !== Lt ? Lt : {}).entryPoint) && void 0 !== ht ? ht : "");
-             ot(`WebGPU pipeline "${String(null!==(Rt=tt.label)&&void 0!==Rt?Rt:"")}" ${Ut} rejected (${String(null!==At&&void 0!==At?At:"no reason")}): ${Qt(String(null!==bt&&void 0!==bt?bt:pt),600)}`)
-           }(null !== (pt = ht[0]) && void 0 !== pt ? pt : {}, tt), tt
+             } = null !== nN && void 0 !== nN ? nN : {}, KN = String(null !== (eN = (null !== (tN = NN.vertex) && void 0 !== tN ? tN : {}).entryPoint) && void 0 !== eN ? eN : "");
+             XN(`WebGPU pipeline "${String(null!==(ON=NN.label)&&void 0!==ON?ON:"")}" ${KN} rejected (${String(null!==VN&&void 0!==VN?VN:"no reason")}): ${gN(String(null!==uN&&void 0!==uN?uN:nN),600)}`)
+           }(null !== (nN = eN[0]) && void 0 !== nN ? nN : {}, NN), NN
```

#### 198. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1130` → after: `L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1130) · [Before (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1130)

```diff
-       })), (0, Zt.i)(Ip("GPUCanvasContext"), "configure", (tt => function() {
+       })), (0, kN.j)(Xn("GPUCanvasContext"), "configure", (NN => function() {
```

#### 199. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1132` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1132) · [Before (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1132)

```diff
-         const At = null !== (pt = Lt[0]) && void 0 !== pt ? pt : {};
+         const VN = null !== (nN = tN[0]) && void 0 !== nN ? nN : {};
```

#### 200. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1134-L1135` → after: `L1134-L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1134-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1134-L1135) · [Before (L1134-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1134-L1135)

```diff
-         Kp++ < 3 && ot(`WebGPU canvas ${String(At.format)} ${String(null!==(bt=At.colorSpace)&&void 0!==bt?bt:"srgb")} alpha ${String(null!==(Ut=At.alphaMode)&&void 0!==Ut?Ut:"opaque")}`);
-         return (0, Zt.g)(tt, this, Lt)
+         jn++ < 3 && XN(`WebGPU canvas ${String(VN.format)} ${String(null!==(uN=VN.colorSpace)&&void 0!==uN?uN:"srgb")} alpha ${String(null!==(KN=VN.alphaMode)&&void 0!==KN?KN:"opaque")}`);
+         return (0, kN.f)(NN, this, tN)
```

#### 201. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1146` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1146) · [Before (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1146)

```diff
-         ...Gp.e
+         ...Kn.d
```

#### 202. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1159` → after: `L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1159) · [Before (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1159)

```diff
-         ...Gp.e
+         ...Kn.d
```

#### 203. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1161-L1162` → after: `L1161-L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1161-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1161-L1162) · [Before (L1161-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1161-L1162)

```diff
-         faceCull: "0" === (0, At.k)("faceCull") ? "0" : "1",
-         adrenoProbe: null !== (tt = (0, At.k)("adrenoProbe")) && void 0 !== tt ? tt : ""
+         faceCull: "0" === (0, VN.m)("faceCull") ? "0" : "1",
+         adrenoProbe: null !== (NN = (0, VN.m)("adrenoProbe")) && void 0 !== NN ? NN : ""
```

#### 204. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1170-L1172` → after: `L1170-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1170-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1170-L1172) · [Before (L1170-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1170-L1172)

```diff
-       Np(), Wp = null !== (pt = null === tt || void 0 === tt ? void 0 : tt.backend) && void 0 !== pt ? pt : null;
-       const Lt = `, renderer param ${null!==(ht=(0,At.k)("renderer"))&&void 0!==ht?ht:"none"}, faceCull ${"0"===gp.faceCull?"off (whole parts)":"on"}, adrenoProbe ${gp.adrenoProbe||"none"}`;
-       ot(`${(0,ep.e)(tt)}${null===tt?"":Lt}`)
+       Qn(), Mn = null !== (nN = null === NN || void 0 === NN ? void 0 : NN.backend) && void 0 !== nN ? nN : null;
+       const tN = `, renderer param ${null!==(eN=(0,VN.m)("renderer"))&&void 0!==eN?eN:"none"}, faceCull ${"0"===pn.faceCull?"off (whole parts)":"on"}, adrenoProbe ${pn.adrenoProbe||"none"}`;
+       XN(`${(0,Hn.e)(NN)}${null===NN?"":tN}`)
```

#### 205. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1177-L1178` → after: `L1177-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1177-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1177-L1178) · [Before (L1177-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1177-L1178)

```diff
-         pt = Hp(yp, jp, lp).then((pt => zp(`${Math.round((performance.now()-tt)/1e3)} s after playable${pt?"":", no terrain drawn yet"}`)));
-       (0, Rt.b)(ot, (async () => {
+         nN = Pn(Un, Gn, sn).then((nN => Wn(`${Math.round((performance.now()-NN)/1e3)} s after playable${nN?"":", no terrain drawn yet"}`)));
+       (0, ON.c)(XN, (async () => {
```

#### 206. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1183-L1184` → after: `L1183-L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1183-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1183-L1184) · [Before (L1183-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1183-L1184)

```diff
-       const Rt = (0, Lt.d)(ht).then((() => !1));
-       return await (0, Lt.d)(pt), Promise.race([tt.then((() => !0)), Rt])
+       const ON = (0, tN.b)(eN).then((() => !1));
+       return await (0, tN.b)(nN), Promise.race([NN.then((() => !0)), ON])
```

#### 207. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1196-L1197` → after: `L1196-L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1196-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1196-L1197) · [Before (L1196-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1196-L1197)

```diff
-       (Fp = !0, ot(`renderer caps ${null!==(tt=gp.caps)&&void 0!==tt?tt:"(not noted)"}; terrain fetch ${null!==(pt=gp.fetch)&&void 0!==pt?pt:"(not noted)"}`), gp.adrenoProbe) && ot(`adrenoProbe ${gp.adrenoProbe} asked; in force (storage fetch only): ${null!==(ht=gp.probe)&&void 0 … [truncated]
-       const Lt = ft.R.context;
+       (vn = !0, XN(`renderer caps ${null!==(NN=pn.caps)&&void 0!==NN?NN:"(not noted)"}; terrain fetch ${null!==(nN=pn.fetch)&&void 0!==nN?nN:"(not noted)"}`), pn.adrenoProbe) && XN(`adrenoProbe ${pn.adrenoProbe} asked; in force (storage fetch only): ${null!==(eN=pn.probe)&&void 0 … [truncated]
+       const tN = jN.I.context;
```

#### 208. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1205` → after: `L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1205) · [Before (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1205)

```diff
-             ht.push(`GL ${String(tt.getParameter(tt.VERSION))} | ${String(tt.getParameter(tt.SHADING_LANGUAGE_VERSION))} | ${String(tt.getParameter(tt.VENDOR))} / ${String(tt.getParameter(tt.RENDERER))}`), ht.push(`GL unmasked ${Rt} / ${At}`);
+             eN.push(`GL ${String(NN.getParameter(NN.VERSION))} | ${String(NN.getParameter(NN.SHADING_LANGUAGE_VERSION))} | ${String(NN.getParameter(NN.VENDOR))} / ${String(NN.getParameter(NN.RENDERER))}`), eN.push(`GL unmasked ${ON} / ${VN}`);
```

#### 209. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1215` → after: `L1215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1215) · [Before (L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1215)

```diff
-             "MAX_UNIFORM_BLOCK_SIZE" in tt && bt.push(["MAX_UNIFORM_BLOCK_SIZE", tt.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", tt.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", tt.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", tt.MAX_TRANSFORM_FEEDBACK_I … [truncated]
+             "MAX_UNIFORM_BLOCK_SIZE" in NN && uN.push(["MAX_UNIFORM_BLOCK_SIZE", NN.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", NN.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", NN.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", NN.MAX_TRANSFORM_FEEDBACK_I … [truncated]
```

#### 210. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1219` → after: `L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1219) · [Before (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1219)

```diff
-               return `${ht} highp float ${Lt?`${Lt.rangeMin}/${Lt.rangeMax}/${Lt.precision}`:"?"} int ${Rt?`${Rt.rangeMin}/${Rt.rangeMax}/${Rt.precision}`:"?"}`
+               return `${eN} highp float ${tN?`${tN.rangeMin}/${tN.rangeMax}/${tN.precision}`:"?"} int ${ON?`${ON.rangeMin}/${ON.rangeMax}/${ON.precision}`:"?"}`
```

#### 211. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1221` → after: `L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1221) · [Before (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1221)

```diff
-             ht.push(`GL precision ${Ut(tt.VERTEX_SHADER,"VS")}, ${Ut(tt.FRAGMENT_SHADER,"FS")}`);
+             eN.push(`GL precision ${KN(NN.VERTEX_SHADER,"VS")}, ${KN(NN.FRAGMENT_SHADER,"FS")}`);
```

#### 212. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1223` → after: `L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1223) · [Before (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1223)

```diff
-             return ht.push(`GL context ${JSON.stringify(Gt)} drawingBuffer ${tt.drawingBufferWidth}x${tt.drawingBufferHeight}${"drawingBufferFormat"in tt?` format 0x${Number(tt.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in tt?` ${String(tt.drawingBufferColo … [truncated]
+             return eN.push(`GL context ${JSON.stringify(HN)} drawingBuffer ${NN.drawingBufferWidth}x${NN.drawingBufferHeight}${"drawingBufferFormat"in NN?` format 0x${Number(NN.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in NN?` ${String(NN.drawingBufferColo … [truncated]
```

#### 213. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1226` → after: `L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1226) · [Before (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1226)

```diff
-           if (!ft.R.context) return;
+           if (!jN.I.context) return;
```

#### 214. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1229-L1230` → after: `L1229-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1229-L1230) · [Before (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1229-L1230)

```diff
-           for (const [ht, Lt] of ft.Y) !Lt.gl.isContextLost() && Lt.gl.isProgram(ht) && (pt++, Rp(Lt.gl, ht, Lt), null !== Lt.terrain && tt++);
-           ot(`programs: ${pt} live of ${ft.Y.length} linked, ${tt} packed terrain; CPU page copies ${Math.round(ft.R.shadowBytes/1048576)} MiB (${ft.R.uncopied} over budget)`)
+           for (const [eN, tN] of jN.N) !tN.gl.isContextLost() && tN.gl.isProgram(eN) && (nN++, tn(tN.gl, eN, tN), null !== tN.terrain && NN++);
+           XN(`programs: ${nN} live of ${jN.N.length} linked, ${NN} packed terrain; CPU page copies ${Math.round(jN.I.shadowBytes/1048576)} MiB (${jN.I.uncopied} over budget)`)
```

#### 215. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1243` → after: `L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1243) · [Before (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1243)

```diff
-                 qp = null, ot(`WebGPU draw ranges (${tt}): ${pt.length} terrain draws recorded in a second (first ${Zt.f}; bundles replay without new ones)`);
+                 hn = null, XN(`WebGPU draw ranges (${NN}): ${nN.length} terrain draws recorded in a second (first ${kN.e}; bundles replay without new ones)`);
```

#### 216. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1249` → after: `L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1249) · [Before (L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1249)

```diff
-             if (await (0, Gp.i)(gp, "slotCheck", ["1"], sp, dp), "1" === gp.slotCheck) return void ot(`slot check: no answer in ${sp} ms (only the storage fetch has one; a later answer logs on its own)`);
+             if (await (0, Kn.h)(pn, "slotCheck", ["1"], yn, Cn), "1" === pn.slotCheck) return void XN(`slot check: no answer in ${yn} ms (only the storage fetch has one; a later answer logs on its own)`);
```

#### 217. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1252` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1252) · [Before (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1252)

```diff
-         ot(`check (${tt}) done: bloxdDebug.save() downloads it all`)
+         XN(`check (${NN}) done: bloxdDebug.save() downloads it all`)
```

#### 218. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1254` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1254) · [Before (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1254)

```diff
-         ot(`check (${tt}) failed: ${String(pt)}`)
+         XN(`check (${NN}) failed: ${String(nN)}`)
```

#### 219. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1298-L1299` → after: `L1298-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1298-L1299) · [Before (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1298-L1299)

```diff
-       const Rt = "webgpu" === Wp ? [`terrain ${tt(pt.draws)} draws ${tt(pt.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((tt => ht[tt].draws > 0)).map((pt => `${pt} ${tt(ht[pt].draws)} draws ${tt(ht[pt].faces)} faces a frame`));
-       ot(`${vp} frames: ${Rt.join(", ")||"no draws"}; uploaded ${Math.round(Lt.buffer/1024)} KiB to buffers, ${Math.round(Lt.texture/1024)} KiB to data textures`), vp = 0
+       const ON = "webgpu" === Mn ? [`terrain ${NN(nN.draws)} draws ${NN(nN.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((NN => eN[NN].draws > 0)).map((nN => `${nN} ${NN(eN[nN].draws)} draws ${NN(eN[nN].faces)} faces a frame`));
+       XN(`${Sn} frames: ${ON.join(", ")||"no draws"}; uploaded ${Math.round(tN.buffer/1024)} KiB to buffers, ${Math.round(tN.texture/1024)} KiB to data textures`), Sn = 0
```

#### 220. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1302` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1302) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1302)

```diff
-   6961: (tt, pt, ht) => {
+   7014: (NN, nN, eN) => {
```

#### 221. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1304-L1306` → after: `L1304-L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1304-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1304-L1306) · [Before (L1304-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1304-L1306)

```diff
-       A: () => Rt,
-       E: () => Ot,
-       G: () => Kt,
+       B: () => BN,
+       F: () => YN,
+       I: () => gN,
```

#### 222. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1316-L1317` → after: `L1313-L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1313-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1313-L1316) · [Before (L1316-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1316-L1317)

```diff
-       eb: () => ot,
-       i: () => et,
+       f: () => FN,
+       g: () => fN,
+       h: () => tN,
+       k: () => jN,
```

#### 223. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1319` → after: `L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1318) · [Before (L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1319)

```diff
-       p: () => Lt,
+       q: () => rN,
```

#### 224. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1321` → after: `L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1320) · [Before (L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1321)

```diff
-       s: () => Ut,
+       t: () => ON,
```

#### 225. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1323` → after: `L1322-L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1322-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1322-L1323) · [Before (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1323)

```diff
-       x: () => Tt
+       v: () => TN,
+       z: () => uN
```

#### 226. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1408` → after: `L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1408) · [Before (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1408)

```diff
-       return tt.replace(`\nvec3 ${Rt} = vec3(0);\n`, `\nout vec3 ${Rt};\n`)
+       return NN.replace(`\nvec3 ${ON} = vec3(0);\n`, `\nout vec3 ${ON};\n`)
```

#### 227. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1423` → after: `L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1423) · [Before (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1423)

```diff
-       return null === tt.name ? `#${tt.id}` : `#${tt.id} ${tt.name}`
+       return null === NN.name ? `#${NN.id}` : `#${NN.id} ${NN.name}`
```

#### 228. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1444` → after: `L1444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1444) · [Before (L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1444)

```diff
-   6967: (tt, pt, ht) => {
+   7021: (NN, nN, eN) => {
```

#### 229. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1448-L1449` → after: `L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1449) · [Before (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1448-L1449)

```diff
-       g: () => bt,
-       i: () => Ut
+       j: () => KN
```

#### 230. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1451` → after: `L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1451) · [Before (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1451)

```diff
-     var Lt = ht(6975);
+     var tN = eN(7024);
```

#### 231. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1461` → after: `L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1461) · [Before (L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1461)

```diff
-         tt[pt] = At, (0, Lt.v)(At, Rt)
+         NN[nN] = VN, (0, tN.x)(VN, ON)
```

#### 232. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1465` → after: `L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1465) · [Before (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1465)

```diff
-   6993: (tt, pt, ht) => {
+   7041: (NN, nN, eN) => {
```

#### 233. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1468-L1469` → after: `L1468-L1469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1468-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderDebug.js#L1468-L1469) · [Before (L1468-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderDebug.js#L1468-L1469)

```diff
-       const pt = tt.adapter ? `${tt.adapter.vendor}/${tt.adapter.architecture}` : "none";
-       return `backend ${tt.backend}: reason ${tt.reason}, source ${tt.source}, adapter ${pt}`
+       const nN = NN.adapter ? `${NN.adapter.vendor}/${NN.adapter.architecture}` : "none";
+       return `backend ${NN.backend}: reason ${NN.reason}, source ${NN.source}, adapter ${nN}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderLite.js` (8wx45.6e265ffb → hvkwon.28d2233f)

- **File**: `bundles/bloxd.io/chunks/js/renderLite.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070)

#### 1. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L4)

```diff
-   58740: (tt, pt, ht) => {
+   58814: (NN, nN, eN) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L8-L21` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L8-L21) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L8-L21)

```diff
-     var Lt = ht(3042),
-       Rt = ht(1026),
-       At = ht(5385),
-       bt = ht(776),
-       Ut = ht(7145),
-       Gt = ht(45692),
-       et = ht(7139),
-       kt = ht(39943),
-       mt = ht(40094),
-       Tt = ht(40027),
-       Ot = ht(45626),
-       rt = ht(2792);
-     var ft = ht(6417),
-       Kt = ht(37254);
+     var tN = eN(3143),
+       ON = eN(1060),
+       VN = eN(5464),
+       uN = eN(812),
+       KN = eN(7217),
+       HN = eN(45607),
+       FN = eN(7215),
+       fN = eN(39927),
+       rN = eN(40084),
+       dN = eN(40017),
+       LN = eN(45532),
+       BN = eN(2892);
+     var jN = eN(6466),
+       TN = eN(37260);
```

#### 3. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L32)

```diff
-         return void 0 === tt || tt === this.noted || pt - this.atMs < ht ? null : (this.noted = tt, this.lines++, this.atMs = pt, `${this.label}: ${tt}`)
+         return void 0 === NN || NN === this.noted || nN - this.atMs < eN ? null : (this.noted = NN, this.lines++, this.atMs = nN, `${this.label}: ${NN}`)
```

#### 4. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L42)

```diff
-         return this.linkLinesLogged = Lt + ht.length, Rt > 0 ? [`gl link lines: ${Rt} not logged`, ...At] : At
+         return this.linkLinesLogged = tN + eN.length, ON > 0 ? [`gl link lines: ${ON} not logged`, ...VN] : VN
```

#### 5. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L48-L49` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L48-L49) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L48-L49)

```diff
-             const [ht, Lt] = tt.split(":"), Rt = null !== (pt = it.get(ht.slice(-1))) && void 0 !== pt ? pt : "";
-             return `gl link failed: program row ${parseInt(ht)}${Rt}, read ${Lt} ms after issue`
+             const [eN, tN] = NN.split(":"), ON = null !== (nN = hN.get(eN.slice(-1))) && void 0 !== nN ? nN : "";
+             return `gl link failed: program row ${parseInt(eN)}${ON}, read ${tN} ms after issue`
```

#### 6. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L54)

```diff
-         return this.heldLogged || void 0 === tt ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${tt}`)
+         return this.heldLogged || void 0 === NN ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${NN}`)
```

#### 7. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L58-L62` → after: `L58-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L58-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L58-L62) · [Before (L58-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L58-L62)

```diff
-         return [Rt && `${Rt}; tab ${(0,Kt.f)(Lt)}`, this.programUse.line(pt, ht)].filter((tt => null !== tt))
-       }
-     }
-     var It = ht(6993),
-       Qt = ht(11446);
+         return [ON && `${ON}; tab ${(0,TN.c)(tN)}`, this.programUse.line(nN, eN)].filter((NN => null !== NN))
+       }
+     }
+     var YN = eN(7041),
+       gN = eN(11640);
```

#### 8. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L84-L85` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L84-L85) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L84-L85)

```diff
-             At = "first" === pt ? "the first frame" : "visibility" === pt ? "the first frame since the tab was hidden or shown" : "nested" === pt ? "inside another frame's call" : `${(0,Qt.c)(pt)} ms since the last frame's call${tt.skippedAnimationFrames>0?` (${tt.skippedAnimatio … [truncated]
-           return `slow frame +${Math.round(tt.enteredMs)} (${tt.raf?"animation frame":"event's frame"}, ${tt.kind}): ${At}; feeds ${(0,Qt.c)(tt.coreStartMs-tt.enteredMs)} ms, core ${(0,Qt.c)(ht)} ms (before ticks ${(0,Qt.c)(Math.max(0,ht-Lt-Rt))}, ${tt.ticks} ticks ${(0,Qt.c)(Lt) … [truncated]
+             VN = "first" === nN ? "the first frame" : "visibility" === nN ? "the first frame since the tab was hidden or shown" : "nested" === nN ? "inside another frame's call" : `${(0,gN.b)(nN)} ms since the last frame's call${NN.skippedAnimationFrames>0?` (${NN.skippedAnimatio … [truncated]
+           return `slow frame +${Math.round(NN.enteredMs)} (${NN.raf?"animation frame":"event's frame"}, ${NN.kind}): ${VN}; feeds ${(0,gN.b)(NN.coreStartMs-NN.enteredMs)} ms, core ${(0,gN.b)(eN)} ms (before ticks ${(0,gN.b)(Math.max(0,eN-tN-ON))}, ${NN.ticks} ticks ${(0,gN.b)(tN) … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L87)

```diff
-         return 30 === this.lines ? `${Rt}; later slow frames unlogged` : Rt
+         return 30 === this.lines ? `${ON}; later slow frames unlogged` : ON
```

#### 10. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L126` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L126) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L126)

```diff
-       return ht >= 10 ? `${Math.round(ht)}` : ht.toFixed(1).replace(/\.0$/, "")
+       return eN >= 10 ? `${Math.round(eN)}` : eN.toFixed(1).replace(/\.0$/, "")
```

#### 11. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L130)

```diff
-       return `${(tt/pt/1024).toFixed(1)} KiB`
+       return `${(NN/nN/1024).toFixed(1)} KiB`
```

#### 12. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L147-L148` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L147-L148) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L147-L148)

```diff
-         Lt = [`${Math.round(ht)}s: ${tt.drawn} drawn (${(tt.drawn/ht).toFixed(1)}/s), ${tt.paced} paced, ${tt.frames-tt.drawn-tt.paced} skipped`, `gap max ${Math.round(tt.gapMaxMs)} ms, ${tt.longGaps} over 50 ms`, `render cpu ${tt.drawn?(tt.renderUs/tt.drawn/1e3).toFixed(2):"-"}  … [truncated]
-       null !== pt.gpu && Lt.push(`gpu ${pt.gpu.timed?(pt.gpu.us/pt.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${pt.gpu.timed} timed`);
+         tN = [`${Math.round(eN)}s: ${NN.drawn} drawn (${(NN.drawn/eN).toFixed(1)}/s), ${NN.paced} paced, ${NN.frames-NN.drawn-NN.paced} skipped`, `gap max ${Math.round(NN.gapMaxMs)} ms, ${NN.longGaps} over 50 ms`, `render cpu ${NN.drawn?(NN.renderUs/NN.drawn/1e3).toFixed(2):"-"}  … [truncated]
+       null !== nN.gpu && tN.push(`gpu ${nN.gpu.timed?(nN.gpu.us/nN.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${nN.gpu.timed} timed`);
```

#### 13. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L150` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L150) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L150)

```diff
-       Lt.push(null === Rt ? "draws none yet" : `draws ${(0,Gt.c)(Rt)} (terrain ${Rt.terrainOpaque}+${Rt.terrainTransparent}, pack ${Rt.terrainPack}, meshes ${Rt.regular+Rt.thin+Rt.line+Rt.text} (${Rt.text} text, ${Rt.thin} thin, ${Rt.line} line), sky ${Rt.earthSky+Rt.skyMeshes},  … [truncated]
+       tN.push(null === ON ? "draws none yet" : `draws ${(0,HN.c)(ON)} (terrain ${ON.terrainOpaque}+${ON.terrainTransparent}, pack ${ON.terrainPack}, meshes ${ON.regular+ON.thin+ON.line+ON.text} (${ON.text} text, ${ON.thin} thin, ${ON.line} line), sky ${ON.earthSky+ON.skyMeshes},  … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L161) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L161)

```diff
-           bt.push(`${Gt} ${Mt(tt,ht)}${void 0===et?"":` of ${Ct(pt,ht)}`}`)
+           uN.push(`${HN} ${ZN(NN,eN)}${void 0===FN?"":` of ${bN(nN,eN)}`}`)
```

#### 15. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L163)

```diff
-         return `gl calls ${Mt(Rt,ht)} a drawn frame (${bt.join(", ")}, other ${Mt(At,ht)})`
+         return `gl calls ${ZN(ON,eN)} a drawn frame (${uN.join(", ")}, other ${ZN(VN,eN)})`
```

#### 16. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L166-L167` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L166-L167) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L166-L167)

```diff
-       const bt = null === pt.gpuBytesBefore ? "" : ` (${pt.gpuBytes>=pt.gpuBytesBefore?"+":"-"}${Dt(Math.abs(pt.gpuBytes-pt.gpuBytesBefore))})`;
-       return Lt.push(`gpu mem ${Dt(pt.gpuBytes)} MiB${bt}`), Lt.push(`pending ${pt.pending}`, "terrain " + (pt.terrainDrawn ? "drawn" : "not drawn yet")), pt.eventsUnlogged > 0 && Lt.push(`${pt.eventsUnlogged} events unlogged`), Lt.join("; ")
+       const uN = null === nN.gpuBytesBefore ? "" : ` (${nN.gpuBytes>=nN.gpuBytesBefore?"+":"-"}${wN(Math.abs(nN.gpuBytes-nN.gpuBytesBefore))})`;
+       return tN.push(`gpu mem ${wN(nN.gpuBytes)} MiB${uN}`), tN.push(`pending ${nN.pending}`, "terrain " + (nN.terrainDrawn ? "drawn" : "not drawn yet")), nN.eventsUnlogged > 0 && tN.push(`${nN.eventsUnlogged} events unlogged`), tN.join("; ")
```

#### 17. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L174` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L174) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L174)

```diff
-         return this.logged >= 20 || this.seen.has(tt) ? (this.unlogged++, null) : (this.seen.add(tt), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${tt}` : tt)
+         return this.logged >= 20 || this.seen.has(NN) ? (this.unlogged++, null) : (this.seen.add(NN), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${NN}` : NN)
```

#### 18. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L183) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L183)

```diff
-       (0, rt.j)("renderlite", tt)
+       (0, BN.l)("renderlite", NN)
```

#### 19. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L187` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L187) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L187)

```diff
-         this.frames = new Bt, this.slowFrames = new Yt, this.decodeLines = 0, this.events = new st, this.programLines = new ot, this.compileSummary = new qt("webgpu compiles"), this.hidden = new Kt.e, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, th … [truncated]
+         this.frames = new iN, this.slowFrames = new JN, this.decodeLines = 0, this.events = new oN, this.programLines = new XN, this.compileSummary = new RN("webgpu compiles"), this.hidden = new TN.b, this.session = null, this.sampled = null, this.gpuTimed = 0, this.gpuUs = 0, th … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L191` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L191) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L191)

```diff
-             return ht < 20 && tt.width * tt.height * 4 < 1048576 ? null : `image decode ${null===tt.url?"bytes":null!==(pt=tt.url.split("?")[0].split("/").pop())&&void 0!==pt?pt:tt.url} ${tt.width}x${tt.height} (${Math.round(tt.bytes/1024)} KB PNG) +${Math.round(tt.startMs)}: cal … [truncated]
+             return eN < 20 && NN.width * NN.height * 4 < 1048576 ? null : `image decode ${null===NN.url?"bytes":null!==(nN=NN.url.split("?")[0].split("/").pop())&&void 0!==nN?nN:NN.url} ${NN.width}x${NN.height} (${Math.round(NN.bytes/1024)} KB PNG) +${Math.round(NN.startMs)}: cal … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L197) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L197)

```diff
-         }, this.Pm = () => {
+         }, this.kr = () => {
```

#### 22. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L200) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L200)

```diff
-             Rt = (0, mt.k)(),
+             ON = (0, rN.i)(),
```

#### 23. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L210-L211` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L210-L211) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L210-L211)

```diff
-           const et = ht.headerWord(Ut.K.GpuTimed),
-             Tt = ht.headerWord(Ut.K.GpuFrameUs),
+           const FN = eN.headerWord(KN.F.GpuTimed),
+             dN = eN.headerWord(KN.F.GpuFrameUs),
```

#### 24. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L216) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L216)

```diff
-             rt = (0, Gt.g)(Rt.api),
+             BN = (0, HN.f)(ON.api),
```

#### 25. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L219) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L219)

```diff
-           const Kt = null !== (tt = null === (pt = (0, kt.U)((0, Lt.y)())) || void 0 === pt ? void 0 : pt.Nbt()) && void 0 !== tt ? tt : 0;
+           const TN = null !== (NN = null === (nN = (0, fN.S)((0, tN.x)())) || void 0 === nN ? void 0 : nN.CuN()) && void 0 !== NN ? NN : 0;
```

#### 26. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L227-L228` → after: `L227-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L227-L228) · [Before (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L227-L228)

```diff
-             pending: ht.headerWord(Ut.K.RenderPending),
-             terrainDrawn: 0 !== (ht.headerWord(Ut.K.LoadSteps) & Ut.Z.TerrainDrawn),
+             pending: eN.headerWord(KN.F.RenderPending),
+             terrainDrawn: 0 !== (eN.headerWord(KN.F.LoadSteps) & KN.V.TerrainDrawn),
```

#### 27. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L232-L233` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L232-L233) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L232-L233)

```diff
-           void 0 !== (null === it || void 0 === it ? void 0 : it.meshMaterials) && (dt(`mesh materials ${it.meshMaterials}`), delete it.meshMaterials), this.gpuBytes = Kt, this.windowStart = At
-         }, this.webGpu = "webgpu" === (null === tt || void 0 === tt ? void 0 : tt.backend), dt(`${(0,It.e)(tt)}; client ${Rt.p.client} (${Rt.p.reason})`), setInterval(this.Pm, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, Ot.s)(this.decoded)
+           void 0 !== (null === hN || void 0 === hN ? void 0 : hN.meshMaterials) && (yN(`mesh materials ${hN.meshMaterials}`), delete hN.meshMaterials), this.gpuBytes = TN, this.windowStart = VN
+         }, this.webGpu = "webgpu" === (null === NN || void 0 === NN ? void 0 : NN.backend), yN(`${(0,YN.e)(NN)}; client ${ON.q.client} (${ON.q.reason})`), setInterval(this.kr, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, LN.m)(this.decoded)
```

#### 28. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L240-L241` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L240-L241) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L240-L241)

```diff
-         const At = tt.headerWord(Ut.K.RenderUs);
-         this.frames.frame(ht.coreStartMs, pt, "drawn" === pt ? At : 0);
+         const VN = NN.headerWord(KN.F.RenderUs);
+         this.frames.frame(eN.coreStartMs, nN, "drawn" === nN ? VN : 0);
```

#### 29. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L246` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L246) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L246)

```diff
-           tickUs: tt.headerWord(Ut.K.TickUs),
+           tickUs: NN.headerWord(KN.F.TickUs),
```

#### 30. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L248)

```diff
-           ticks: tt.headerWord(Ut.K.TicksRun),
+           ticks: NN.headerWord(KN.F.TicksRun),
```

#### 31. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L263) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L263)

```diff
-           if (Lt >= Ut.m.RenderDeviceLost && Lt <= Ut.m.RenderSerialLinks) this.event(`render error ${(0,et.Zd)(Lt)}${null!==(pt=null===(ht=(0,Tt.b)(Lt,Rt))||void 0===ht?void 0:ht.words)&&void 0!==pt?pt:""} (detail ${Rt})`)
+           if (tN >= KN.k.RenderDeviceLost && tN <= KN.k.RenderSerialLinks) this.event(`render error ${(0,FN.me)(tN)}${null!==(nN=null===(eN=(0,dN.d)(tN,ON))||void 0===eN?void 0:eN.words)&&void 0!==nN?nN:""} (detail ${ON})`)
```

#### 32. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L267` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L267) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L267)

```diff
-         this.censusAtStart = null, this.event(`render reload: ${tt?"webgpu":"gl"} ${ht}, losses ${pt}${void 0===Lt?"":`: ${Lt}`}`)
+         this.censusAtStart = null, this.event(`render reload: ${NN?"webgpu":"gl"} ${eN}, losses ${nN}${void 0===tN?"":`: ${tN}`}`)
```

#### 33. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L271-L272` → after: `L271-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L271-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L271-L272) · [Before (L271-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L271-L272)

```diff
-           Rt = 3 === (null === Lt || void 0 === Lt ? void 0 : Lt.length) ? `vertex arrays ${Lt[0]}, keyed draws peak ${Lt[1]} (sweep floor ${Lt[2]})` : "vertex arrays unnoted";
-         this.censusAtStart = null, this.event(`gl context lost ${tt?"in game":"at home"}: ${Rt}, render distance ${null!==ht&&void 0!==ht?ht:"none"}`)
+           ON = 3 === (null === tN || void 0 === tN ? void 0 : tN.length) ? `vertex arrays ${tN[0]}, keyed draws peak ${tN[1]} (sweep floor ${tN[2]})` : "vertex arrays unnoted";
+         this.censusAtStart = null, this.event(`gl context lost ${NN?"in game":"at home"}: ${ON}, render distance ${null!==eN&&void 0!==eN?eN:"none"}`)
```

#### 34. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L282) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L282)

```diff
-           return `first view playable at ${pt} ms, ${null===ht?"player never bound":`${Math.round(ht)} ms since the player was bound`}, ${null!==Rt?`by the ${Rt.backstop} backstop, ${Rt.cause}`:Lt?"drawn whole":"no renderer"}`
+           return `first view playable at ${nN} ms, ${null===eN?"player never bound":`${Math.round(eN)} ms since the player was bound`}, ${null!==ON?`by the ${ON.backstop} backstop, ${ON.cause}`:tN?"drawn whole":"no renderer"}`
```

#### 35. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L291-L293` → after: `L291-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L291-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L291-L293) · [Before (L291-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L291-L293)

```diff
-         const Rt = null !== Lt && 0 !== Lt.lastError ? `, last error ${(0,et.Zd)(Lt.lastError)} (detail ${Lt.lastErrorDetail})` : "",
-           At = ht instanceof Error ? `${ht.name}: ${ht.message}` : null === ht || void 0 === ht ? "" : String(ht);
-         this.event(`core stopped at ${pt}${Rt}${At&&`: ${At}`}`)
+         const ON = null !== tN && 0 !== tN.lastError ? `, last error ${(0,FN.me)(tN.lastError)} (detail ${tN.lastErrorDetail})` : "",
+           VN = eN instanceof Error ? `${eN.name}: ${eN.message}` : null === eN || void 0 === eN ? "" : String(eN);
+         this.event(`core stopped at ${nN}${ON}${VN&&`: ${VN}`}`)
```

#### 36. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L302-L303` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L302-L303) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L302-L303)

```diff
-           ht = (0, mt.k)();
-         this.censusAtStart = null === pt || pt.isStopped || !0 !== (null === ht || void 0 === ht ? void 0 : ht.isCoreRunning) ? null : (0, Gt.g)(ht.api), null === pt || pt.isStopped ? this.sampled = null : (this.sampled = pt, this.gpuTimed = pt.headerWord(Ut.K.GpuTimed), this.gpu … [truncated]
+           eN = (0, rN.i)();
+         this.censusAtStart = null === nN || nN.isStopped || !0 !== (null === eN || void 0 === eN ? void 0 : eN.isCoreRunning) ? null : (0, HN.f)(eN.api), null === nN || nN.isStopped ? this.sampled = null : (this.sampled = nN, this.gpuTimed = nN.headerWord(KN.F.GpuTimed), this.gpu … [truncated]
```

#### 37. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L315-L316` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L315-L316) · [Before (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L315-L316)

```diff
-           const tt = (0, At.k)();
-           dt(`prejoin ${pt.prejoin}${null===tt?"":`; ${tt}`}`)
+           const NN = (0, VN.j)();
+           yN(`prejoin ${nN.prejoin}${null===NN?"":`; ${NN}`}`)
```

#### 38. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L318) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L318)

```diff
-         void 0 !== (null === pt || void 0 === pt ? void 0 : pt.underwaterPrewarm) && pt.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = pt.underwaterPrewarm, dt(`underwater ${pt.underwaterPrewarm}`))
+         void 0 !== (null === nN || void 0 === nN ? void 0 : nN.underwaterPrewarm) && nN.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = nN.underwaterPrewarm, yN(`underwater ${nN.underwaterPrewarm}`))
```

#### 39. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L323` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L323) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L323)

```diff
-         this.gridLogged || void 0 === pt || (this.gridLogged = !0, dt(`gl1 grid ${pt}`))
+         this.gridLogged || void 0 === nN || (this.gridLogged = !0, yN(`gl1 grid ${nN}`))
```

#### 40. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L330-L332` → after: `L330-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L330-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L330-L332) · [Before (L330-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L330-L332)

```diff
-           Lt = (0, bt.x)(),
-           Rt = void 0 === (null === ht || void 0 === ht ? void 0 : ht.parallelCompile) ? "" : `; parallel compile ${ht.parallelCompile}`;
-         dt(`renderer gl ${Lt?`${Lt.vendor} / ${Lt.renderer}`:"(not read)"}; terrain fetch ${null!==(tt=null===ht||void 0===ht?void 0:ht.fetch)&&void 0!==tt?tt:"(not noted)"}${Rt}`), dt(`renderer caps ${null!==(pt=null===ht||void 0===ht?void 0:ht.caps)&&void 0!==pt?pt:"(not noted) … [truncated]
+           tN = (0, uN.r)(),
+           ON = void 0 === (null === eN || void 0 === eN ? void 0 : eN.parallelCompile) ? "" : `; parallel compile ${eN.parallelCompile}`;
+         yN(`renderer gl ${tN?`${tN.vendor} / ${tN.renderer}`:"(not read)"}; terrain fetch ${null!==(NN=null===eN||void 0===eN?void 0:eN.fetch)&&void 0!==NN?NN:"(not noted)"}${ON}`), yN(`renderer caps ${null!==(nN=null===eN||void 0===eN?void 0:eN.caps)&&void 0!==nN?nN:"(not noted) … [truncated]
```

#### 41. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L338)

```diff
-       return (0, ft.f)(), ut ??= new Wt(tt), ut
+       return (0, jN.e)(), MN ??= new CN(NN), MN
```

#### 42. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L341) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L341)

```diff
-   6993: (tt, pt, ht) => {
+   7041: (NN, nN, eN) => {
```

#### 43. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L344-L345` → after: `L344-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L344-L345) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L344-L345)

```diff
-       const pt = tt.adapter ? `${tt.adapter.vendor}/${tt.adapter.architecture}` : "none";
-       return `backend ${tt.backend}: reason ${tt.reason}, source ${tt.source}, adapter ${pt}`
+       const nN = NN.adapter ? `${NN.adapter.vendor}/${NN.adapter.architecture}` : "none";
+       return `backend ${NN.backend}: reason ${NN.reason}, source ${NN.source}, adapter ${nN}`
```

#### 44. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L351-L353` → after: `L351-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L351-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L351-L353) · [Before (L351-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L351-L353)

```diff
-   37254: (tt, pt, ht) => {
-     function Lt(tt) {
-       return `hidden ${tt.changes} changes, ${Math.round(tt.hiddenMs)} ms`
+   37260: (NN, nN, eN) => {
+     function tN(NN) {
+       return `hidden ${NN.changes} changes, ${Math.round(NN.hiddenMs)} ms`
```

#### 45. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L356-L357` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L356-L357) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L356-L357)

```diff
-       e: () => Rt,
-       f: () => Lt
+       b: () => ON,
+       c: () => tN
```

#### 46. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L364)

```diff
-         this.changes++, document.hidden ? this.hiddenSinceMs = tt : this.hiddenSinceMs >= 0 && (this.hiddenMs += tt - this.hiddenSinceMs, this.hiddenSinceMs = -1)
+         this.changes++, document.hidden ? this.hiddenSinceMs = NN : this.hiddenSinceMs >= 0 && (this.hiddenMs += NN - this.hiddenSinceMs, this.hiddenSinceMs = -1)
```

#### 47. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L374) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L374)

```diff
-   45692: (tt, pt, ht) => {
+   45607: (NN, nN, eN) => {
```

#### 48. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L377-L378` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L377-L378) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L377-L378)

```diff
-       g: () => At,
-       h: () => Ut
+       f: () => VN,
+       j: () => KN
```

#### 49. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L380-L381` → after: `L380-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L380-L381) · [Before (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L380-L381)

```diff
-     var Lt = ht(45426),
-       Rt = ht(40094);
+     var tN = eN(45324),
+       ON = eN(40084);
```

#### 50. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L398-L399` → after: `L398-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L398-L399) · [Before (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L398-L399)

```diff
-       if (tt.queries.drawCensus() < Lt.Ob.BYTES) return null;
-       const pt = tt.memoryData(tt.scratch(), Lt.Ob.BYTES, 4, "the draw census");
+       if (NN.queries.drawCensus() < tN.Bb.BYTES) return null;
+       const nN = NN.memoryData(NN.scratch(), tN.Bb.BYTES, 4, "the draw census");
```

#### 51. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L401-L426` → after: `L401-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L401-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L401-L426) · [Before (L401-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L401-L426)

```diff
-         terrainOpaque: Lt.Ob.terrainOpaque(pt, 0),
-         terrainTransparent: Lt.Ob.terrainTransparent(pt, 0),
-         terrainPack: Lt.Ob.terrainPack(pt, 0),
-         earthSky: Lt.Ob.earthSky(pt, 0),
-         skyMeshes: Lt.Ob.skyMeshes(pt, 0),
-         regular: Lt.Ob.regular(pt, 0),
-         thin: Lt.Ob.thin(pt, 0),
-         line: Lt.Ob.line(pt, 0),
-         text: Lt.Ob.text(pt, 0),
-         particles: Lt.Ob.particles(pt, 0),
-         terrainParts: Lt.Ob.terrainParts(pt, 0),
-         terrainCompiling: Lt.Ob.terrainCompiling(pt, 0),
-         ringCopiesMax: Lt.Ob.ringCopiesMax(pt, 0),
-         ringBusyWrites: Lt.Ob.ringBusyWrites(pt, 0),
-         glCalls: Lt.Ob.glCalls(pt, 0),
-         glDraws: Lt.Ob.glDraws(pt, 0),
- ... (10 more removed lines; see GitHub link above)
+         terrainOpaque: tN.Bb.terrainOpaque(nN, 0),
+         terrainTransparent: tN.Bb.terrainTransparent(nN, 0),
+         terrainPack: tN.Bb.terrainPack(nN, 0),
+         earthSky: tN.Bb.earthSky(nN, 0),
+         skyMeshes: tN.Bb.skyMeshes(nN, 0),
+         regular: tN.Bb.regular(nN, 0),
+         thin: tN.Bb.thin(nN, 0),
+         line: tN.Bb.line(nN, 0),
+         text: tN.Bb.text(nN, 0),
+         particles: tN.Bb.particles(nN, 0),
+         terrainParts: tN.Bb.terrainParts(nN, 0),
+         terrainCompiling: tN.Bb.terrainCompiling(nN, 0),
+         ringCopiesMax: tN.Bb.ringCopiesMax(nN, 0),
+         ringBusyWrites: tN.Bb.ringBusyWrites(nN, 0),
+         glCalls: tN.Bb.glCalls(nN, 0),
+         glDraws: tN.Bb.glDraws(nN, 0),
+ ... (10 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L446` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L446) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L446)

```diff
-       const tt = (0, Rt.k)();
+       const NN = (0, ON.i)();
```

#### 53. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L464` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L464) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L464)

```diff
-           value: `${bt(pt)}`
+           value: `${uN(nN)}`
```

#### 54. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L467` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L467) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L467)

```diff
-           value: `${ht} opaque / ${Lt} transparent (${Rt} shader pack)`
+           value: `${eN} opaque / ${tN} transparent (${ON} shader pack)`
```

#### 55. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L470) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L470)

```diff
-           value: `${et} / ${kt}`
+           value: `${FN} / ${fN}`
```

#### 56. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L473` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L473) · [Before (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L473)

```diff
-           value: `${Tt} / ${mt}`
+           value: `${dN} / ${rN}`
```

#### 57. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderLite.js#L476) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderLite.js#L476)

```diff
-           value: `${Ut+Gt} / ${Ot}`
+           value: `${KN+HN} / ${LN}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderProbe.js` (8wx45.6e265ffb → hvkwon.28d2233f)

- **File**: `bundles/bloxd.io/chunks/js/renderProbe.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff)

#### 1. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderProbe.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderProbe.js#L4)

```diff
-   58761: (tt, pt, ht) => {
+   58824: (NN, nN, eN) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11)

```diff
-     var Lt = ht(732),
-       Rt = ht(6219),
-       At = ht(2792),
-       bt = ht(6417);
+     var tN = eN(748),
+       ON = eN(6303),
+       VN = eN(2892),
+       uN = eN(6466);
```

#### 3. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderProbe.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderProbe.js#L24)

```diff
-       return `${tt}; ${ht?`os ${ht.os}, gpu ${null!==(Rt=ht.gpuFamily)&&void 0!==Rt?Rt:"unknown"} ${null!==(At=ht.gpuModel)&&void 0!==At?At:"unknown"}`:"device unknown"}, version ${Lt.b}; ${pt}`
+       return `${NN}; ${eN?`os ${eN.os}, gpu ${null!==(ON=eN.gpuFamily)&&void 0!==ON?ON:"unknown"} ${null!==(VN=eN.gpuModel)&&void 0!==VN?VN:"unknown"}`:"device unknown"}, version ${tN.b}; ${nN}`
```

#### 4. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderProbe.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderProbe.js#L29)

```diff
-       const ht = null !== (pt = null === tt || void 0 === tt ? void 0 : tt.backend) && void 0 !== pt ? pt : "none";
+       const eN = null !== (nN = null === NN || void 0 === NN ? void 0 : NN.backend) && void 0 !== nN ? nN : "none";
```

#### 5. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderProbe.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderProbe.js#L31)

```diff
-         const tt = (0, bt.f)();
+         const NN = (0, uN.e)();
```

#### 6. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderProbe.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderProbe.js#L36)

```diff
-         return void(0, At.j)("renderprobe", `decode and particle probes not run: the renderer is ${ht}, and they read WebGL2's draws`)
+         return void(0, VN.l)("renderprobe", `decode and particle probes not run: the renderer is ${eN}, and they read WebGL2's draws`)
```

#### 7. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderProbe.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderProbe.js#L38)

```diff
-       const Lt = (0, bt.f)();
+       const tN = (0, uN.e)();
```

#### 8. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L43-L44` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/renderProbe.js#L43-L44) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/renderProbe.js#L43-L44)

```diff
-         of et)(0, bt.i)(Lt, mt, ["1", "pending"], Gt, Ut).then((tt => {
-         void 0 !== tt && (0, At.j)("renderprobe", kt(Tt, tt, (0, Rt.b)(!1)))
+         of FN)(0, uN.h)(tN, rN, ["1", "pending"], HN, KN).then((NN => {
+         void 0 !== NN && (0, VN.l)("renderprobe", fN(dN, NN, (0, ON.d)(!1)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (8wx45.6e265ffb → hvkwon.28d2233f)

- **File**: `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9)

#### 1. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4)

```diff
-   42935: (tt, pt, ht) => {
+   42968: (NN, nN, eN) => {
```

#### 2. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11)

```diff
-     var Lt = ht(716),
-       Rt = ht(3658),
-       At = ht(42943);
+     var tN = eN(740),
+       ON = eN(3723),
+       VN = eN(42972);
```

#### 3. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L14)

```diff
-       if (tt.metaInfo === Lt.b || "Iron Guardian" === tt.type || "Gold Guardian" === tt.type) return !0;
+       if (NN.metaInfo === tN.d || "Iron Guardian" === NN.type || "Gold Guardian" === NN.type) return !0;
```

#### 4. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L20)

```diff
-         const Lt = (0, Rt.l)(tt);
+         const tN = (0, ON.i)(NN);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/scrollDebug.js` (8wx45.6e265ffb → hvkwon.28d2233f)

- **File**: `bundles/bloxd.io/chunks/js/scrollDebug.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d)

#### 1. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/scrollDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/scrollDebug.js#L4)

```diff
-   7002: (tt, pt, ht) => {
+   7048: (NN, nN, eN) => {
```

#### 2. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L16-L17` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/scrollDebug.js#L16-L17) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/scrollDebug.js#L16-L17)

```diff
-     var Lt = ht(22),
-       Rt = ht(2792);
+     var tN = eN(21),
+       ON = eN(2892);
```

#### 3. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/scrollDebug.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/scrollDebug.js#L59)

```diff
-       return `${et[tt]} ${pt}`
+       return `${FN[NN]} ${nN}`
```

#### 4. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/scrollDebug.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/scrollDebug.js#L71)

```diff
-         return [rt(Rt, `${At?`${tt[Rt]} -> ${pt[Rt]}`:String(pt[Rt])}${bt?` (via ${ht[Rt]}..${Lt[Rt]})`:""}`)]
+         return [BN(ON, `${VN?`${NN[ON]} -> ${nN[ON]}`:String(nN[ON])}${uN?` (via ${eN[ON]}..${tN[ON]})`:""}`)]
```

#### 5. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L81-L82` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82)

```diff
-       const ht = (null !== (pt = tt.getAttribute("class")) && void 0 !== pt ? pt : "").trim().replace(/\s+/g, ".").slice(0, 40);
-       return `${tt.tagName.toLowerCase()}${ht?`.${ht}`:""}`
+       const eN = (null !== (nN = NN.getAttribute("class")) && void 0 !== nN ? nN : "").trim().replace(/\s+/g, ".").slice(0, 40);
+       return `${NN.tagName.toLowerCase()}${eN?`.${eN}`:""}`
```

#### 6. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/scrollDebug.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/scrollDebug.js#L89)

```diff
-         "auto" !== tt && ht.push(`${tt} on ${qt(Lt)}`)
+         "auto" !== NN && eN.push(`${NN} on ${RN(tN)}`)
```

#### 7. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/scrollDebug.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/scrollDebug.js#L91)

```diff
-       return `${qt(tt)} touch-action ${pt(tt)}${ht.length>0?` (${ht.join(", ")})`:""}`
+       return `${RN(NN)} touch-action ${nN(NN)}${eN.length>0?` (${eN.join(", ")})`:""}`
```

#### 8. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/scrollDebug.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/scrollDebug.js#L110)

```diff
-           if (this.lines === Ut) return this.capped = !0, void this.deps.log(`further changes unlogged: ${Ut} lines logged`);
+           if (this.lines === KN) return this.capped = !0, void this.deps.log(`further changes unlogged: ${KN} lines logged`);
```

#### 9. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L112-L115` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115) · [Before (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115)

```diff
-           const ft = null === Gt ? "no touch yet" : `touch on ${Gt.text}, ${Math.round(this.burstStartMs-Gt.atMs)} ms before`,
-             ot = null === Rt ? "" : `; inner scroll ${qt(Rt)} scrollTop ${Tt(Rt.scrollTop,1)}`;
-           this.deps.log(`moved over ${Math.round(tt-this.burstStartMs)} ms; ${ft}${ot}: ${Kt(Lt,ht,et,mt)}`)
-         }, this.last = tt.read(), this.low = this.last, this.high = this.last, tt.log(`start: ${ft(this.last)}`)
+           const jN = null === HN ? "no touch yet" : `touch on ${HN.text}, ${Math.round(this.burstStartMs-HN.atMs)} ms before`,
+             XN = null === ON ? "" : `; inner scroll ${RN(ON)} scrollTop ${dN(ON.scrollTop,1)}`;
+           this.deps.log(`moved over ${Math.round(NN-this.burstStartMs)} ms; ${jN}${XN}: ${TN(tN,eN,FN,rN)}`)
+         }, this.last = NN.read(), this.low = this.last, this.high = this.last, NN.log(`start: ${jN(this.last)}`)
```

#### 10. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/scrollDebug.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/scrollDebug.js#L125)

```diff
-         this.low = it(this.low, Lt, Math.min), this.high = it(this.high, Lt, Math.max), this.innerScrolled = null !== tt && void 0 !== tt ? tt : this.innerScrolled
+         this.low = hN(this.low, tN, Math.min), this.high = hN(this.high, tN, Math.max), this.innerScrolled = null !== NN && void 0 !== NN ? NN : this.innerScrolled
```

#### 11. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/scrollDebug.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/scrollDebug.js#L133)

```diff
-         inGame: () => "inGame" === Lt.b.get("gameState"),
+         inGame: () => "inGame" === tN.d.get("gameState"),
```

#### 12. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/scrollDebug.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/scrollDebug.js#L136)

```diff
-           (0, Rt.j)("scroll", tt)
+           (0, ON.l)("scroll", NN)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (8wx45.6e265ffb → hvkwon.28d2233f)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (173 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4)

```diff
-   44367: (tt, pt, ht) => {
+   44327: (NN, nN, eN) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L8-L10)

```diff
-     var Lt = ht(5120),
-       Rt = ht(44371),
-       At = ht(44353);
+     var tN = eN(5211),
+       ON = eN(44336),
+       VN = eN(44315);
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L44-L45` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L44-L45) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L44-L45)

```diff
-       let ht = Kt(`?${pt}`).slice(1);
-       return ht === pt && (ht = ft(pt)), ht === pt ? tt : encodeURIComponent(ht)
+       let eN = TN(`?${nN}`).slice(1);
+       return eN === nN && (eN = jN(nN)), eN === nN ? NN : encodeURIComponent(eN)
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L51-L53` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L51-L53) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L51-L53)

```diff
-         const At = (null !== (Rt = rt(ht)) && void 0 !== Rt ? Rt : ht).toLowerCase();
-         if (Ut.has(At)) return `${pt}${ht}=${et}`;
-         if (Gt.has(At) && "" !== Lt) return `${pt}${ht}=<masked>`;
+         const VN = (null !== (ON = BN(eN)) && void 0 !== ON ? ON : eN).toLowerCase();
+         if (KN.has(VN)) return `${nN}${eN}=${FN}`;
+         if (HN.has(VN) && "" !== tN) return `${nN}${eN}=<masked>`;
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L55-L56` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L55-L56) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L55-L56)

```diff
-         return bt === Lt ? tt : `${pt}${ht}=${bt}`
-       })).replace(mt, `$1${et}`) : tt
+         return uN === tN ? NN : `${nN}${eN}=${uN}`
+       })).replace(rN, `$1${FN}`) : NN
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L65)

```diff
-       return Ot.test(tt) ? et : Kt(tt)
+       return LN.test(NN) ? FN : TN(NN)
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L89)

```diff
-               ht && "object" === typeof ht && (pt.type === Lt.d.Plugin && "string" === typeof tt.plugin && tt.plugin.includes("console") ? Qt(ht) : It(ht))
+               eN && "object" === typeof eN && (nN.type === tN.b.Plugin && "string" === typeof NN.plugin && NN.plugin.includes("console") ? gN(eN) : YN(eN))
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L102` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L102) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L102)

```diff
-       return "style" === Lt ? pt.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : Ct.has(Lt) && "A" !== ht.tagName ? qt(tt, pt) : Bt.has(Lt) || Dt.has(Lt) || Lt.startsWith("data-pad-") && !Mt.has(Lt) ? pt : pt.replace(/\S/g, "*")
+       return "style" === tN ? nN.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : bN.has(tN) && "A" !== eN.tagName ? RN(NN, nN) : iN.has(tN) || wN.has(tN) || tN.startsWith("data-pad-") && !ZN.has(tN) ? nN : nN.replace(/\S/g, "*")
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L113-L114` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L113-L114) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L113-L114)

```diff
-       const [ht = "", ...Lt] = pt.pathname.split("/").slice(1), Rt = `/${ht}${Lt.some((tt=>""!==tt))?"/*":""}`;
-       return tt.startsWith("/") ? Rt : `${pt.origin}${Rt}`
+       const [eN = "", ...tN] = nN.pathname.split("/").slice(1), ON = `/${eN}${tN.some((NN=>""!==NN))?"/*":""}`;
+       return NN.startsWith("/") ? ON : `${nN.origin}${ON}`
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L129)

```diff
-       }(tt.properties.$snapshot_data), dt(tt.properties), "$screen" === tt.event && String(tt.properties.$screen_name).startsWith("custom: ") && (tt.properties.$screen_name = `custom: ${String(tt.properties.game_analytics_id)}`), dt(tt.properties.$set), dt(tt.properties.$set_once … [truncated]
+       }(NN.properties.$snapshot_data), yN(NN.properties), "$screen" === NN.event && String(NN.properties.$screen_name).startsWith("custom: ") && (NN.properties.$screen_name = `custom: ${String(NN.properties.game_analytics_id)}`), yN(NN.properties.$set), yN(NN.properties.$set_once … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L131)

```diff
-     const ut = Lt.g.map((tt => `.${tt}`)).join(", "),
+     const MN = tN.f.map((NN => `.${NN}`)).join(", "),
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L136)

```diff
-       return null !== pt && void 0 !== pt && pt.closest(ut) ? tt : tt.replace(/\S/g, "*")
+       return null !== nN && void 0 !== nN && nN.closest(MN) ? NN : NN.replace(/\S/g, "*")
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L146)

```diff
-             maskTextFn: tt.showsChat ? Ft : null,
+             maskTextFn: NN.showsChat ? vN : null,
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L152-L153` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L152-L153) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L152-L153)

```diff
-             blockSelector: [...Pt, (pt = tt.ownOrigins, `img[src^="http"]${pt.map((tt=>`:not([src^="${tt}/"])`)).join("")}`)].join(", "),
-             maskTextSelector: tt.showsChat ? gt : `${gt}, ${ut}`,
+             blockSelector: [...DN, (nN = NN.ownOrigins, `img[src^="http"]${nN.map((NN=>`:not([src^="${NN}/"])`)).join("")}`)].join(", "),
+             maskTextSelector: NN.showsChat ? pN : `${pN}, ${MN}`,
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L229-L230` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L229-L230) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L229-L230)

```diff
-     var Zt = ht(732),
-       yt = ht(781);
+     var kN = eN(748),
+       UN = eN(817);
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L255) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L255)

```diff
-         panel_entry_reason: null !== (pt = ht.recording_reason) && void 0 !== pt ? pt : "unknown",
+         panel_entry_reason: null !== (nN = eN.recording_reason) && void 0 !== nN ? nN : "unknown",
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L273)

```diff
-       for (const [Lt, Rt] of Object.entries(pt)) ht[`${tt}${Lt}`] = Rt;
+       for (const [tN, ON] of Object.entries(nN)) eN[`${NN}${tN}`] = ON;
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L276-L277` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L276-L277) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L276-L277)

```diff
-     var Vt = ht(1036),
-       ct = ht(6696);
+     var PN = eN(1079),
+       EN = eN(6746);
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L289)

```diff
-           suppressed: null !== (Lt = null === (Rt = ht) || void 0 === Rt ? void 0 : Rt.suppressed) && void 0 !== Lt ? Lt : 0
+           suppressed: null !== (tN = null === (ON = eN) || void 0 === ON ? void 0 : ON.suppressed) && void 0 !== tN ? tN : 0
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L309)

```diff
-       return Lt.pathname = `${Lt.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(pt)}`, Lt.searchParams.set("timestamp", String(Math.round(ht - 5e3))), Lt.toString()
+       return tN.pathname = `${tN.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(nN)}`, tN.searchParams.set("timestamp", String(Math.round(eN - 5e3))), tN.toString()
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L324)

```diff
-           error_fingerprint: null !== (Rt = pt.fingerprint) && void 0 !== Rt ? Rt : null,
+           error_fingerprint: null !== (ON = nN.fingerprint) && void 0 !== ON ? ON : null,
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L370` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L370) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L370)

```diff
-           this.unboundKeyPresses.set(ht, (null !== (pt = this.unboundKeyPresses.get(ht)) && void 0 !== pt ? pt : 0) + Lt)
+           this.unboundKeyPresses.set(eN, (null !== (nN = this.unboundKeyPresses.get(eN)) && void 0 !== nN ? nN : 0) + tN)
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L382` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L382) · [Before (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L382)

```diff
-             first_game: null !== (tt = this.gamesJoined[0]) && void 0 !== tt ? tt : "",
+             first_game: null !== (NN = this.gamesJoined[0]) && void 0 !== NN ? NN : "",
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L417-L418` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L417-L418) · [Before (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L417-L418)

```diff
-         const ht = null !== (pt = this.firstGame.leftAtMs) && void 0 !== pt ? pt : tt;
-         return null !== ht && ht - this.firstGame.joinedAtMs < Lt.r
+         const eN = null !== (nN = this.firstGame.leftAtMs) && void 0 !== nN ? nN : NN;
+         return null !== eN && eN - this.firstGame.joinedAtMs < tN.q
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L421-L438` → after: `L421-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L421-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L421-L438) · [Before (L421-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L421-L438)

```diff
-     var pp = ht(417),
-       hp = ht(743),
-       Lp = ht(432),
-       Rp = ht(1300),
-       Ap = ht(741),
-       bp = ht(5164),
-       Up = ht(22),
-       Gp = ht(2391),
-       ep = ht(26),
-       kp = ht(1613),
-       mp = ht(1526),
-       Tp = ht(1832),
-       Op = ht(2714),
-       rp = ht(1982),
-       fp = ht(44336),
-       Kp = ht(97),
- ... (2 more removed lines; see GitHub link above)
+     var Nn = eN(423),
+       nn = eN(762),
+       en = eN(448),
+       tn = eN(1329),
+       On = eN(757),
+       Vn = eN(5244),
+       un = eN(21),
+       Kn = eN(2428),
+       Hn = eN(27),
+       Fn = eN(1650),
+       fn = eN(1542),
+       rn = eN(1871),
+       dn = eN(2797),
+       Ln = eN(2004),
+       Bn = eN(44294),
+       jn = eN(125),
+ ... (2 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452)

```diff
-             this.captureError("error", tt.message, tt.filename ? `${tt.filename}:${tt.lineno}:${tt.colno}` : null, pt instanceof Error ? pt.name : null, (0, ip.e)(tt))
+             this.captureError("error", NN.message, NN.filename ? `${NN.filename}:${NN.lineno}:${NN.colno}` : null, nN instanceof Error ? nN.name : null, (0, Tn.b)(NN))
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L455-L456` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L455-L456) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L455-L456)

```diff
-             this.captureError("unhandled_rejection", pt instanceof Error ? pt.message : String(pt), null, pt instanceof Error ? pt.name : null, (0, ip.e)(tt))
-           })), ep.m.subscribe("unrecoverableError", (tt => {
+             this.captureError("unhandled_rejection", nN instanceof Error ? nN.message : String(nN), null, nN instanceof Error ? nN.name : null, (0, Tn.b)(NN))
+           })), Hn.k.subscribe("unrecoverableError", (NN => {
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L467` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L467) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L467)

```diff
-                   bt = !(null !== Lt && pt.startTime - Lt.endMs < 50) || pt.duration >= 3 * (null !== (ht = null === (Rt = Lt) || void 0 === Rt ? void 0 : Rt.durationMs) && void 0 !== ht ? ht : 0);
+                   uN = !(null !== tN && nN.startTime - tN.endMs < 50) || nN.duration >= 3 * (null !== (eN = null === (ON = tN) || void 0 === ON ? void 0 : ON.durationMs) && void 0 !== eN ? eN : 0);
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L473` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L473) · [Before (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L473)

```diff
-                   mainThreadMs: (0, qp.r)(pt)
+                   mainThreadMs: (0, hn.n)(nN)
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L486` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L486) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L486)

```diff
-         const pt = (0, mp.O)().gameRender();
+         const nN = (0, fn.W)().gameRender();
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L492` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L492) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L492)

```diff
-         const ht = null !== (tt = pt.contextEvents) && void 0 !== tt ? tt : pt.canvas;
+         const eN = null !== (NN = nN.contextEvents) && void 0 !== NN ? NN : nN.canvas;
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L502) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L502)

```diff
-         const Ut = this.errorThrottle.allow(`${tt}:${bt}`, Date.now());
+         const KN = this.errorThrottle.allow(`${NN}:${uN}`, Date.now());
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L507` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L507) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L507)

```diff
-         }), this.replay.addReplayMarker(Lt.n.error, {
+         }), this.replay.addReplayMarker(tN.m.error, {
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L519` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L519) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L519)

```diff
-         (0, rp.q)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(pt));
+         (0, Ln.s)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(nN));
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L522` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L522) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L522)

```diff
-           Jb: Math.round(pt),
+           uK: Math.round(nN),
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L529-L530` → after: `L529-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L529-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L529-L530) · [Before (L529-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L529-L530)

```diff
-     var Ip = ht(8889),
-       Qp = ht(424);
+     var Xn = eN(8989),
+       Yn = eN(435);
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L603) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L603)

```diff
-         pt - (null !== ht && void 0 !== ht ? ht : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && Lt && Rt && At && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
+         nN - (null !== eN && void 0 !== eN ? eN : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && tN && ON && VN && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L617-L618` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L617-L618) · [Before (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L617-L618)

```diff
-     const Cp = Ip.g.indexOf("first_input"),
-       jp = Ip.g.indexOf("first_move"),
+     const bn = Xn.d.indexOf("first_input"),
+       Gn = Xn.d.indexOf("first_move"),
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L626` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L626) · [Before (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L626)

```diff
-         this.replay = tt, this.quitContext = pt, this.deps = ht, this.ladder = new Yp(Ip.c, "first_move"), this.frustration = void 0, this.frustrationThrottle = new zt({
+         this.replay = NN, this.quitContext = nN, this.deps = eN, this.ladder = new gn(Xn.b, "first_move"), this.frustration = void 0, this.frustrationThrottle = new mN({
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L638` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L638) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L638)

```diff
-         this.reachStep("page_loaded"), ep.m.subscribe("sessionReplayStayOpened", (tt => {
+         this.reachStep("page_loaded"), Hn.k.subscribe("sessionReplayStayOpened", (NN => {
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L640` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L640) · [Before (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L640)

```diff
-         })), ep.m.subscribe("pointerLockUpdate", (tt => {
+         })), Hn.k.subscribe("pointerLockUpdate", (NN => {
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L642` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L642) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L642)

```diff
-         })), ep.m.subscribe("localBlockMined", (() => {
+         })), Hn.k.subscribe("localBlockMined", (() => {
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L644` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L644) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L644)

```diff
-         })), ep.m.subscribe("blockChangeRefused", (() => {
+         })), Hn.k.subscribe("blockChangeRefused", (() => {
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L646` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L646) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L646)

```diff
-         })), ep.m.subscribe("controlsTutorialShown", (tt => {
+         })), Hn.k.subscribe("controlsTutorialShown", (NN => {
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L648) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L648)

```diff
-         })), ep.m.subscribe("showShopTouchTutorial", (tt => {
+         })), Hn.k.subscribe("showShopTouchTutorial", (NN => {
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L650` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L650) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L650)

```diff
-         })), ep.m.subscribe("appManagerUpdated|openInGameMenuName", (tt => {
+         })), Hn.k.subscribe("appManagerUpdated|openInGameMenuName", (NN => {
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L652` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L652) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L652)

```diff
-         })), ep.m.subscribe("appManagerUpdated|openEverythingMenuName", (tt => {
+         })), Hn.k.subscribe("appManagerUpdated|openEverythingMenuName", (NN => {
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L656` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L656) · [Before (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L656)

```diff
-         })), null === (tt = (0, fp.b)()) || void 0 === tt || tt.onUnboundKey((() => {
+         })), null === (NN = (0, Bn.c)()) || void 0 === NN || NN.onUnboundKey((() => {
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L672` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L672) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L672)

```diff
-           ladder: new Yp(Ip.g, "first_move"),
+           ladder: new gn(Xn.d, "first_move"),
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L695` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L695) · [Before (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L695)

```diff
-           lastInputAtMs: Math.max(null !== (tt = this.quitContext.getLastInputAtMs()) && void 0 !== tt ? tt : 0, null !== (pt = null === (ht = this.currentStay) || void 0 === ht ? void 0 : ht.playableAtMs) && void 0 !== pt ? pt : 0),
+           lastInputAtMs: Math.max(null !== (NN = this.quitContext.getLastInputAtMs()) && void 0 !== NN ? NN : 0, null !== (nN = null === (eN = this.currentStay) || void 0 === eN ? void 0 : eN.playableAtMs) && void 0 !== nN ? nN : 0),
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L720` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L720) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L720)

```diff
-         this.everythingMenu = tt, null !== tt && (this.menuOpened(tt, tt === Qp.q.SETTINGS ? "first_settings_open" : null), tt === Qp.q.SETTINGS && pt && null !== this.currentStay && this.noteFrustration("menu_toggling"))
+         this.everythingMenu = NN, null !== NN && (this.menuOpened(NN, NN === Yn.o.SETTINGS ? "first_settings_open" : null), NN === Yn.o.SETTINGS && nN && null !== this.currentStay && this.noteFrustration("menu_toggling"))
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L726) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L726)

```diff
-         const pt = `controls_tutorial_${tt}`;
+         const nN = `controls_tutorial_${NN}`;
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L735` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L735) · [Before (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L735)

```diff
-         null !== tt && tt.unboundKeyPresses < Ip.i && (tt.unboundKeyPresses++, this.deps.publishStayProgress({
+         null !== NN && NN.unboundKeyPresses < Xn.g && (NN.unboundKeyPresses++, this.deps.publishStayProgress({
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L755` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L755) · [Before (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L755)

```diff
-           furthest_step: null !== (tt = this.ladder.furthest) && void 0 !== tt ? tt : "",
+           furthest_step: null !== (NN = this.ladder.furthest) && void 0 !== NN ? NN : "",
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L760-L761` → after: `L760-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L760-L761) · [Before (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L760-L761)

```diff
-         null !== this.ladder.reach(tt) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(Lt.n.step, {
-           step: Ip.c.indexOf(tt)
+         null !== this.ladder.reach(NN) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(tN.m.step, {
+           step: Xn.b.indexOf(NN)
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L768` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L768) · [Before (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L768)

```diff
-           furthestStep: null !== (ht = pt.ladder.furthest) && void 0 !== ht ? ht : void 0,
+           furthestStep: null !== (eN = nN.ladder.furthest) && void 0 !== eN ? eN : void 0,
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L794` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L794) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L794)

```diff
-           Lt = null !== (tt = null === (pt = this.currentStay) || void 0 === pt ? void 0 : pt.playableAtMs) && void 0 !== tt ? tt : null;
+           tN = null !== (NN = null === (nN = this.currentStay) || void 0 === nN ? void 0 : nN.playableAtMs) && void 0 !== NN ? NN : null;
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L801-L802` → after: `L801-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L801-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L801-L802) · [Before (L801-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L801-L802)

```diff
-         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(Lt.n.frustration, {
-           signal: Ip.d.indexOf(tt)
+         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(tN.m.frustration, {
+           signal: Xn.c.indexOf(NN)
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L814` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L814) · [Before (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L814)

```diff
-         if (0 === this.moveSubscriptions.length && (null !== (tt = null === (pt = this.currentStay) || void 0 === pt ? void 0 : pt.ladder.furthestStepIndex) && void 0 !== tt ? tt : 1 / 0) < jp) {
+         if (0 === this.moveSubscriptions.length && (null !== (NN = null === (nN = this.currentStay) || void 0 === nN ? void 0 : nN.ladder.furthestStepIndex) && void 0 !== NN ? NN : 1 / 0) < Gn) {
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L818` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L818) · [Before (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L818)

```diff
-           this.moveSubscriptions = [ep.m.subscribe("usedKeyboard", tt), ep.m.subscribe("stickMoved", tt)]
+           this.moveSubscriptions = [Hn.k.subscribe("usedKeyboard", NN), Hn.k.subscribe("stickMoved", NN)]
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L822` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L822) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L822)

```diff
-         for (const tt of this.moveSubscriptions) ep.m.unsubscribe(tt);
+         for (const NN of this.moveSubscriptions) Hn.k.unsubscribe(NN);
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L831` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L831) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L831)

```diff
-       return null !== (pt = dp.find((pt => tt.includes(pt)))) && void 0 !== pt ? pt : "none"
+       return null !== (nN = Cn.find((nN => NN.includes(nN)))) && void 0 !== nN ? nN : "none"
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L885` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L885) · [Before (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L885)

```diff
-             return Pp(pt.lastHitchAtMs, tt.nowMs, 15e3) && Rt.push("quit_after_hitch"), Pp(pt.lastDeathAtMs, tt.nowMs, 15e3) && Rt.push("quit_after_death"), tt.loading ? Rt.push("quit_during_load") : "page" !== tt.quitFrom || tt.inGame && !tt.menuOpen || Rt.push("quit_in_menu"),  … [truncated]
+             return Dn(nN.lastHitchAtMs, NN.nowMs, 15e3) && ON.push("quit_after_hitch"), Dn(nN.lastDeathAtMs, NN.nowMs, 15e3) && ON.push("quit_after_death"), NN.loading ? ON.push("quit_during_load") : "page" !== NN.quitFrom || NN.inGame && !NN.menuOpen || ON.push("quit_in_menu"),  … [truncated]
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L889` → after: `L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L889) · [Before (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L889)

```diff
-             return Pp(pt.lastDeathAtMs, tt, 1e4) || Pp(null !== (ht = pt.lastErrorAtMs) && void 0 !== ht ? ht : null, tt, 1e4)
+             return Dn(nN.lastDeathAtMs, NN, 1e4) || Dn(null !== (eN = nN.lastErrorAtMs) && void 0 !== eN ? eN : null, NN, 1e4)
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L900-L901` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L900-L901) · [Before (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L900-L901)

```diff
-         pt.includes("quit_during_load") && (Lt.last_load_step = null !== (Rt = this.lastLoadStep) && void 0 !== Rt ? Rt : "none");
-         null !== tt.gameName && (Lt.game_name_with_variation = tt.gameName, Lt.game_name = (0, Lp.gc)(tt.gameName));
+         nN.includes("quit_during_load") && (tN.last_load_step = null !== (ON = this.lastLoadStep) && void 0 !== ON ? ON : "none");
+         null !== NN.gameName && (tN.game_name_with_variation = NN.gameName, tN.game_name = (0, en.sc)(NN.gameName));
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1010` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1010) · [Before (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1010)

```diff
-     var np = ht(8896);
+     var In = eN(9001);
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1025-L1026` → after: `L1025-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1025-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1025-L1026) · [Before (L1025-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1025-L1026)

```diff
-             in_game: "inGame" === Up.b.get("gameState"),
-             menu_open: (0, rp.q)(),
+             in_game: "inGame" === un.d.get("gameState"),
+             menu_open: (0, Ln.s)(),
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1029` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1029) · [Before (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1029)

```diff
-         })), ep.m.subscribe("leaveGame", (() => {
+         })), Hn.k.subscribe("leaveGame", (() => {
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1037` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1037) · [Before (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1037)

```diff
-         const Lt = (0, kp.d)().gameNameWithVariation;
+         const tN = (0, Fn.b)().gameNameWithVariation;
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1039-L1040` → after: `L1039-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1039-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1039-L1040) · [Before (L1039-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1039-L1040)

```diff
-         const Rt = null !== (pt = (0, np.h)(tt)) && void 0 !== pt ? pt : tt;
-         this.counts.set(Rt, (null !== (ht = this.counts.get(Rt)) && void 0 !== ht ? ht : 0) + 1), this.timer ??= setTimeout((() => {
+         const ON = null !== (nN = (0, In.d)(NN)) && void 0 !== nN ? nN : NN;
+         this.counts.set(ON, (null !== (eN = this.counts.get(ON)) && void 0 !== eN ? eN : 0) + 1), this.timer ??= setTimeout((() => {
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1058` → after: `L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1058) · [Before (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1058)

```diff
-           game_name: null === this.game ? null : (0, Lp.gc)(this.game),
+           game_name: null === this.game ? null : (0, en.sc)(this.game),
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1064` → after: `L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1064) · [Before (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1064)

```diff
-     var Zp = ht(707);
+     var kn = eN(730);
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1068` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1068) · [Before (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1068)

```diff
-       return null !== (pt = null === (ht = Zp.k[tt]) || void 0 === ht ? void 0 : ht.toLowerCase()) && void 0 !== pt ? pt : String(tt)
+       return null !== (nN = null === (eN = kn.n[NN]) || void 0 === eN ? void 0 : eN.toLowerCase()) && void 0 !== nN ? nN : String(NN)
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1113` → after: `L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1113) · [Before (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1113)

```diff
-     var wp = ht(764);
+     var xn = eN(787);
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1153` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1153) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1153)

```diff
-         const tt = (0, wp.d)();
+         const NN = (0, xn.b)();
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1234` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1234) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1234)

```diff
-             load_ms: Math.round(null !== (tt = null === (pt = cp()) || void 0 === pt ? void 0 : pt.loadEventStart) && void 0 !== tt ? tt : performance.now())
+             load_ms: Math.round(null !== (NN = null === (nN = mn()) || void 0 === nN ? void 0 : nN.loadEventStart) && void 0 !== NN ? NN : performance.now())
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1244` → after: `L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1244) · [Before (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1244)

```diff
-         this.replay = tt, this.quitContext = pt, this.settings = Up.b.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
+         this.replay = NN, this.quitContext = nN, this.settings = un.d.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1247` → after: `L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1247) · [Before (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1247)

```diff
-         ep.m.subscribe("purchaseStarted", (tt => {
+         Hn.k.subscribe("purchaseStarted", (NN => {
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1254` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1254) · [Before (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1254)

```diff
-         })), ep.m.subscribe("purchaseEnded", (tt => {
+         })), Hn.k.subscribe("purchaseEnded", (NN => {
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1261` → after: `L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1261) · [Before (L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1261)

```diff
-         })), ep.m.subscribe("adRequested", (tt => {
+         })), Hn.k.subscribe("adRequested", (NN => {
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1271` → after: `L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1271) · [Before (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1271)

```diff
-         })), ep.m.subscribe("appManagerUpdated|soundOnFromAd", (tt => {
+         })), Hn.k.subscribe("appManagerUpdated|soundOnFromAd", (NN => {
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1273-L1274` → after: `L1273-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1273-L1274) · [Before (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1273-L1274)

```diff
-         })), ep.m.subscribe("appManagerUpdated|clientEscMenuOptions", (tt => {
-           Up.b.isApplyingDefaults ? this.settings = tt : this.onSettingsChanged(tt)
+         })), Hn.k.subscribe("appManagerUpdated|clientEscMenuOptions", (NN => {
+           un.d.isApplyingDefaults ? this.settings = NN : this.onSettingsChanged(NN)
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1282-L1283` → after: `L1282-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1282-L1283) · [Before (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1282-L1283)

```diff
-           ad_kind: null !== (tt = null === Lt || void 0 === Lt ? void 0 : Lt.adKind) && void 0 !== tt ? tt : "unknown",
-           provider: null !== (pt = null === Lt || void 0 === Lt ? void 0 : Lt.provider) && void 0 !== pt ? pt : null,
+           ad_kind: null !== (NN = null === tN || void 0 === tN ? void 0 : tN.adKind) && void 0 !== NN ? NN : "unknown",
+           provider: null !== (nN = null === tN || void 0 === tN ? void 0 : tN.provider) && void 0 !== nN ? nN : null,
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1300` → after: `L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1300) · [Before (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1300)

```diff
-           in_game: "inGame" === Up.b.get("gameState")
+           in_game: "inGame" === un.d.get("gameState")
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1318-L1319` → after: `L1318-L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1318-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1318-L1319) · [Before (L1318-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1318-L1319)

```diff
-       switch ((0, pp.w)(tt)) {
-         case hp.b.DISCORD_GUILD:
+       switch ((0, Nn.s)(NN)) {
+         case nn.c.DISCORD_GUILD:
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1321` → after: `L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1321) · [Before (L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1321)

```diff
-         case hp.b.DISCORD_DM:
+         case nn.c.DISCORD_DM:
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1324` → after: `L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1324) · [Before (L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1324)

```diff
-           return (0, pp.H)(tt) ? "public" : "private"
+           return (0, Nn.E)(NN) ? "public" : "private"
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1342` → after: `L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1342) · [Before (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1342)

```diff
-             ep.m.bm("sessionReplayGameQuit", {
+             Hn.k.dr("sessionReplayGameQuit", {
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1344` → after: `L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1344) · [Before (L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1344)

```diff
-               gameName: "string" === typeof Lt ? Lt : null
+               gameName: "string" === typeof tN ? tN : null
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1347` → after: `L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1347) · [Before (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1347)

```diff
-           isMenuOpen: rp.q,
+           isMenuOpen: Ln.s,
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1353-L1354` → after: `L1353-L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1353-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1353-L1354) · [Before (L1353-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1353-L1354)

```diff
-             isTouchScreen: () => Up.b.get("isTouchScreen"),
-             getInputDevice: () => Up.b.get("activeInputDevice"),
+             isTouchScreen: () => un.d.get("isTouchScreen"),
+             getInputDevice: () => un.d.get("activeInputDevice"),
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1358` → after: `L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1358) · [Before (L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1358)

```diff
-               ep.m.bm("sessionReplayStayProgress", tt)
+               Hn.k.dr("sessionReplayStayProgress", NN)
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1364` → after: `L1364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1364) · [Before (L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1364)

```diff
-         const tt = (0, fp.b)(),
+         const NN = (0, Bn.c)(),
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1367-L1368` → after: `L1367-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1367-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1367-L1368) · [Before (L1367-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1367-L1368)

```diff
-         const ht = Up.b.get("gameState");
-         "inGame" === ht ? this.joinConnectedGame() : "loadingScreen" !== ht && "findingLobby" !== ht || this.leaves.joinStarted(), this.subscribeToGameFlow(), new ap(this.replay, this.leaves.quitContext).start(), new Hp(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
+         const eN = un.d.get("gameState");
+         "inGame" === eN ? this.joinConnectedGame() : "loadingScreen" !== eN && "findingLobby" !== eN || this.leaves.joinStarted(), this.subscribeToGameFlow(), new zn(this.replay, this.leaves.quitContext).start(), new Pn(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1371` → after: `L1371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1371) · [Before (L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1371)

```diff
-           this.ZY()
+           this.pY()
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1382` → after: `L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1382) · [Before (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1382)

```diff
-           const Lt = null !== (pt = null === (ht = this.flows.stay) || void 0 === ht ? void 0 : ht.playableAtMs) && void 0 !== pt ? pt : null;
+           const tN = null !== (nN = null === (eN = this.flows.stay) || void 0 === eN ? void 0 : eN.playableAtMs) && void 0 !== nN ? nN : null;
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1391` → after: `L1391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391) · [Before (L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391)

```diff
-         ep.m.subscribe("joinedGame", (tt => {
+         Hn.k.subscribe("joinedGame", (NN => {
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1397` → after: `L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1397) · [Before (L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1397)

```diff
-         })), ep.m.subscribe("leaveGame", (() => {
+         })), Hn.k.subscribe("leaveGame", (() => {
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1399` → after: `L1399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1399) · [Before (L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1399)

```diff
-           const ht = null !== (tt = null === (pt = this.flows.stay) || void 0 === pt ? void 0 : pt.name) && void 0 !== tt ? tt : null;
+           const eN = null !== (NN = null === (nN = this.flows.stay) || void 0 === nN ? void 0 : nN.name) && void 0 !== NN ? NN : null;
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1401` → after: `L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1401) · [Before (L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1401)

```diff
-         })), ep.m.subscribe("replayViewer|replayLoaded", (() => {
+         })), Hn.k.subscribe("replayViewer|replayLoaded", (() => {
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1404` → after: `L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1404) · [Before (L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1404)

```diff
-         })), ep.m.subscribe("matchmakeAndPlayStepCompleted", (tt => {
+         })), Hn.k.subscribe("matchmakeAndPlayStepCompleted", (NN => {
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1409` → after: `L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1409) · [Before (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1409)

```diff
-         })), ep.m.subscribe("leftPlayPage", (() => {
+         })), Hn.k.subscribe("leftPlayPage", (() => {
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1411` → after: `L1411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1411) · [Before (L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1411)

```diff
-         })), ep.m.subscribe("joinFailed", (tt => {
+         })), Hn.k.subscribe("joinFailed", (NN => {
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1419` → after: `L1419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1419) · [Before (L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1419)

```diff
-             game_name_with_variation: (0, kp.d)().requestedGameNameWithVariation,
+             game_name_with_variation: (0, Fn.b)().requestedGameNameWithVariation,
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1422` → after: `L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1422) · [Before (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1422)

```diff
-         })), ep.m.subscribe("kickedForAfk", (() => {
+         })), Hn.k.subscribe("kickedForAfk", (() => {
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1424-L1425` → after: `L1424-L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1424-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1424-L1425) · [Before (L1424-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1424-L1425)

```diff
-           this.leaves.kickedForAfk(null !== (tt = null === (pt = this.flows.stay) || void 0 === pt ? void 0 : pt.name) && void 0 !== tt ? tt : null)
-         })), ep.m.subscribe("unwantedLeftGame", (tt => {
+           this.leaves.kickedForAfk(null !== (NN = null === (nN = this.flows.stay) || void 0 === nN ? void 0 : nN.name) && void 0 !== NN ? NN : null)
+         })), Hn.k.subscribe("unwantedLeftGame", (NN => {
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1432` → after: `L1432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1432) · [Before (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1432)

```diff
-         })), ep.m.subscribe("appManagerUpdated|gameState", (tt => {
+         })), Hn.k.subscribe("appManagerUpdated|gameState", (NN => {
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1434` → after: `L1434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1434) · [Before (L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1434)

```diff
-             entry_source: Up.b.get("gameEntrySource")
+             entry_source: un.d.get("gameEntrySource")
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1438` → after: `L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1438) · [Before (L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1438)

```diff
-         })), ep.m.subscribe("appManagerUpdated|gameEntrySource", (tt => {
+         })), Hn.k.subscribe("appManagerUpdated|gameEntrySource", (NN => {
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1442` → after: `L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1442) · [Before (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1442)

```diff
-         })), ep.m.subscribe("sessionReplayPlayerKill", (tt => {
+         })), Hn.k.subscribe("sessionReplayPlayerKill", (NN => {
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1452` → after: `L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1452) · [Before (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1452)

```diff
-         (0, Op.g)() || (0, kp.e)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
+         (0, dn.g)() || (0, Fn.c)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1458` → after: `L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1458) · [Before (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1458)

```diff
-         if ((0, kp.e)()) return;
+         if ((0, Fn.c)()) return;
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1462` → after: `L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1462) · [Before (L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1462)

```diff
-         } = (0, kp.d)();
+         } = (0, Fn.b)();
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1467-L1469` → after: `L1467-L1469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1467-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1467-L1469) · [Before (L1467-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1467-L1469)

```diff
-         const ht = (0, pp.H)(pt),
-           Lt = Up.b.get("gameEntrySource");
-         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, tt, "autoReconnect" === Lt || "manualReconnect" === Lt), "inGame" === Up.b.get("gameState") && this.flows.gamePlayable();
+         const eN = (0, Nn.E)(nN),
+           tN = un.d.get("gameEntrySource");
+         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, NN, "autoReconnect" === tN || "manualReconnect" === tN), "inGame" === un.d.get("gameState") && this.flows.gamePlayable();
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1472` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472) · [Before (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472)

```diff
-             game_name: (0, Lp.gc)(tt),
+             game_name: (0, en.sc)(NN),
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1475-L1476` → after: `L1475-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1475-L1476) · [Before (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1475-L1476)

```diff
-             game_analytics_id: (0, Rp.e)(tt, ht),
-             is_custom_game: (0, Ap.j)(tt),
+             game_analytics_id: (0, tn.g)(NN, eN),
+             is_custom_game: (0, On.k)(NN),
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1485` → after: `L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1485) · [Before (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1485)

```diff
-           $screen_name: At.is_custom_game ? `custom: ${At.game_analytics_id}` : At.game_name
+           $screen_name: VN.is_custom_game ? `custom: ${VN.game_analytics_id}` : VN.game_name
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1515` → after: `L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1515) · [Before (L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1515)

```diff
-             }), this.replay.addReplayMarker(Lt.n.death, At)
+             }), this.replay.addReplayMarker(tN.m.death, VN)
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1535` → after: `L1535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1535) · [Before (L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1535)

```diff
-         this.flows.Pm();
+         this.flows.kr();
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1537-L1538` → after: `L1537-L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1537-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1537-L1538) · [Before (L1537-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1537-L1538)

```diff
-         this.replay.addFpsSample(At && ht && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / pt : null);
-         const bt = At ? bp.e.getLastColyseusPingMs() : null;
+         this.replay.addFpsSample(VN && eN && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / nN : null);
+         const uN = VN ? Vn.b.getLastColyseusPingMs() : null;
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1540` → after: `L1540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1540) · [Before (L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1540)

```diff
-         (null !== bt && this.replay.addPingSample(bt), this.framesThisTick = 0, this.lastTickMs = tt, this.ticks++, this.ticks % 2 === 0) && (At && (this.inputSinceActiveMarker || !0 === (null === (Ut = (0, fp.b)()) || void 0 === Ut ? void 0 : Ut.isHeld())) && this.replay.addRepl … [truncated]
+         (null !== uN && this.replay.addPingSample(uN), this.framesThisTick = 0, this.lastTickMs = NN, this.ticks++, this.ticks % 2 === 0) && (VN && (this.inputSinceActiveMarker || !0 === (null === (KN = (0, Bn.c)()) || void 0 === KN ? void 0 : KN.isHeld())) && this.replay.addRepl … [truncated]
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1544-L1548` → after: `L1544-L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1544-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1544-L1548) · [Before (L1544-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1544-L1548)

```diff
-     var Jp = ht(44293),
-       th = ht(1434),
-       ph = ht(1429),
-       hh = ht(44301),
-       Lh = ht(44373);
+     var Ne = eN(44250),
+       ne = eN(1459),
+       ee = eN(1448),
+       te = eN(44252),
+       Oe = eN(44338);
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1567` → after: `L1567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1567) · [Before (L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1567)

```diff
-       return hh.e.fetch(tt, {
+       return te.f.fetch(NN, {
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1573` → after: `L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1573) · [Before (L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1573)

```diff
-         signal: (0, th.t)(3e4)
+         signal: (0, ne.x)(3e4)
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1580` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580) · [Before (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580)

```diff
-         this.uploadToken = tt, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (pt = … [truncated]
+         this.uploadToken = NN, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (nN = … [truncated]
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1614` → after: `L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1614) · [Before (L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1614)

```diff
-         ht.properties.length > Jp.k || ht.event.length > Jp.j || Ah(this.uploadToken) + Lt > Jp.d ? console.warn(`Session replay timeline event ${ht.event.slice(0,Jp.j)} is too large for index-server; dropped.`) : (this.queue.push({
+         eN.properties.length > Ne.j || eN.event.length > Ne.h || ue(this.uploadToken) + tN > Ne.d ? console.warn(`Session replay timeline event ${eN.event.slice(0,Ne.h)} is too large for index-server; dropped.`) : (this.queue.push({
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1663` → after: `L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1663) · [Before (L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1663)

```diff
-         for (; this.queue.length > 0 && pt.length < Jp.h && this.queue[0].uploadToken === tt.uploadToken && ht + this.queue[0].bytes <= 32768;) {
+         for (; this.queue.length > 0 && nN.length < Ne.e && this.queue[0].uploadToken === NN.uploadToken && eN + this.queue[0].bytes <= 32768;) {
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1680-L1681` → after: `L1680-L1681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1680-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1680-L1681) · [Before (L1680-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1680-L1681)

```diff
-         for (const At of tt.events)(++At.attempts < 3 ? Lt : Rt).push(At);
-         Rt.length > 0 && (this.settle(tt, Rt), console.error(`Session replay timeline: dropped ${Rt.length} events after 3 attempts.`)), this.rejournal(tt, Lt), this.retries.push(...Lt), this.trimToCap()
+         for (const VN of NN.events)(++VN.attempts < 3 ? tN : ON).push(VN);
+         ON.length > 0 && (this.settle(NN, ON), console.error(`Session replay timeline: dropped ${ON.length} events after 3 attempts.`)), this.rejournal(NN, tN), this.retries.push(...tN), this.trimToCap()
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1692` → after: `L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1692) · [Before (L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1692)

```diff
-           Rt = await this.post(this.url, Lt, (0, hh.i)(Lt), pt), At = await (0, Lh.e)(Rt)
+           ON = await this.post(this.url, tN, (0, te.i)(tN), nN), VN = await (0, Oe.h)(ON)
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1696` → after: `L1696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1696) · [Before (L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1696)

```diff
-         return "dropped" === At.outcome ? console.error(`Session replay timeline upload failed with ${Rt.status}; dropped ${tt.events.length} events.`) : "refused" === At.outcome && console.warn(`Session replay timeline refused: ${At.reason}; dropping this recording's events.`),  … [truncated]
+         return "dropped" === VN.outcome ? console.error(`Session replay timeline upload failed with ${ON.status}; dropped ${NN.events.length} events.`) : "refused" === VN.outcome && console.warn(`Session replay timeline refused: ${VN.reason}; dropping this recording's events.`),  … [truncated]
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1699-L1701` → after: `L1699-L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1699-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1699-L1701) · [Before (L1699-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1699-L1701)

```diff
-     var eh = ht(44270),
-       kh = ht(6677),
-       mh = ht(1532);
+     var fe = eN(44236),
+       re = eN(6721),
+       de = eN(1546);
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1718` → after: `L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1718) · [Before (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1718)

```diff
-                 supportedCompression: [Rt.b.GZipJS],
+                 supportedCompression: [ON.e.GZipJS],
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1735` → after: `L1735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1735) · [Before (L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1735)

```diff
-           }(tt.posthog.projectApiKey), Rt.f.init(tt.posthog.projectApiKey, nt({
+           }(NN.posthog.projectApiKey), ON.i.init(NN.posthog.projectApiKey, IN({
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1741-L1742` → after: `L1741-L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1741-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1741-L1742) · [Before (L1741-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1741-L1742)

```diff
-             showsChat: (0, Lt.E)(ht),
-             allowAutomatedBrowsers: (0, kh.e)((0, kh.i)(), !1),
+             showsChat: (0, tN.B)(eN),
+             allowAutomatedBrowsers: (0, re.b)((0, re.g)(), !1),
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1751` → after: `L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1751) · [Before (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1751)

```diff
-           })), Ut && Rt.f.startSessionRecording({
+           })), KN && ON.i.startSessionRecording({
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1753-L1754` → after: `L1753-L1754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1753-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1753-L1754) · [Before (L1753-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1753-L1754)

```diff
-           }), this.expectedSessionId = ht.recordingId, Rt.f.onSessionId((tt => {
-             tt !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${tt} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
+           }), this.expectedSessionId = eN.recordingId, ON.i.onSessionId((NN => {
+             NN !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${NN} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1769` → after: `L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1769) · [Before (L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1769)

```diff
-             Rt.f.register(Lt), null !== tt.videoStatus && Rt.f.register({
+             ON.i.register(tN), null !== NN.videoStatus && ON.i.register({
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1771` → after: `L1771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1771) · [Before (L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1771)

```diff
-             }), Rt.f.setPersonProperties(Lt, {
+             }), ON.i.setPersonProperties(tN, {
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1779-L1780` → after: `L1779-L1780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1779-L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1779-L1780) · [Before (L1779-L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1779-L1780)

```diff
-                 Rt.f.register({
-                   replay_visit_key: (0, ct.g)(tt)
+                 ON.i.register({
+                   replay_visit_key: (0, EN.e)(NN)
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1785` → after: `L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1785) · [Before (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1785)

```diff
-           }(ht.anonymised), this.fpsMonitor = new At.d({
+           }(eN.anonymised), this.fpsMonitor = new VN.e({
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1789` → after: `L1789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1789) · [Before (L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1789)

```diff
-               }), ep.m.bm("sessionReplayLowFps", {
+               }), Hn.k.dr("sessionReplayLowFps", {
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1798` → after: `L1798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1798) · [Before (L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1798)

```diff
-               }), ep.m.bm("sessionReplayLowFps", {
+               }), Hn.k.dr("sessionReplayLowFps", {
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1803` → after: `L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1803) · [Before (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1803)

```diff
-             dashboardHost: null !== (pt = tt.posthog.dashboardHost) && void 0 !== pt ? pt : tt.posthog.apiHost,
+             dashboardHost: null !== (nN = NN.posthog.dashboardHost) && void 0 !== nN ? nN : NN.posthog.apiHost,
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1805` → after: `L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805) · [Before (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805)

```diff
-             getSessionId: () => Rt.f.get_session_id(),
+             getSessionId: () => ON.i.get_session_id(),
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1814` → after: `L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1814) · [Before (L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1814)

```diff
-         Rt.f.capture(tt, pt)
+         ON.i.capture(NN, nN)
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1817` → after: `L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1817) · [Before (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1817)

```diff
-         Rt.f.capture(tt, pt, {
+         ON.i.capture(NN, nN, {
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1823` → after: `L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1823) · [Before (L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1823)

```diff
-         Rt.f.capture(tt, pt, {
+         ON.i.capture(NN, nN, {
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1844` → after: `L1844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1844) · [Before (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1844)

```diff
-         Rt.f.register({
+         ON.i.register({
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1856` → after: `L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1856) · [Before (L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1856)

```diff
-         this.heldMarkers.add(Lt.n.videoPaused, {
+         this.heldMarkers.add(tN.m.videoPaused, {
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1862` → after: `L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1862) · [Before (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1862)

```diff
-         Rt.f.stopSessionRecording(), Rt.f.register({
+         ON.i.stopSessionRecording(), ON.i.register({
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1867` → after: `L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1867) · [Before (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1867)

```diff
-         this.stopDomRecording(), Rt.f.set_config({
+         this.stopDomRecording(), ON.i.set_config({
```

#### 152. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1876` → after: `L1876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1876) · [Before (L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1876)

```diff
-         return !(null === (tt = Rt.f.sessionRecording) || void 0 === tt || !tt.started) && (vt().rrweb.record.takeFullSnapshot(), !0)
+         return !(null === (NN = ON.i.sessionRecording) || void 0 === NN || !NN.started) && (SN().rrweb.record.takeFullSnapshot(), !0)
```

#### 153. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1895-L1896` → after: `L1895-L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1895-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1895-L1896) · [Before (L1895-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1895-L1896)

```diff
-         this.clockMarked = this.addReplayMarker(Lt.n.clock, {
-           epochMs: (0, eh.b)(),
+         this.clockMarked = this.addReplayMarker(tN.m.clock, {
+           epochMs: (0, fe.c)(),
```

#### 154. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1906` → after: `L1906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1906) · [Before (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1906)

```diff
-         return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || Rt.f.sessionRecordingStarted()) && null !== (pt = null === (ht = Rt.f.sessionRecording) || void 0 === ht ? void 0 : ht.tryAddCustomEvent(tt, Lt)) && void 0 !== pt && pt
+         return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || ON.i.sessionRecordingStarted()) && null !== (nN = null === (eN = ON.i.sessionRecording) || void 0 === eN ? void 0 : eN.tryAddCustomEvent(NN, tN)) && void 0 !== nN && nN
```

#### 155. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1909` → after: `L1909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1909) · [Before (L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1909)

```diff
-         this.unregisterGameContext(), this.gameContextKeys = Object.keys(pt), Rt.f.register(pt), this.firstGameJoined || (this.firstGameJoined = !0, Rt.f.setPersonProperties(void 0, {
+         this.unregisterGameContext(), this.gameContextKeys = Object.keys(nN), ON.i.register(nN), this.firstGameJoined || (this.firstGameJoined = !0, ON.i.setPersonProperties(void 0, {
```

#### 156. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1926` → after: `L1926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1926) · [Before (L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1926)

```diff
-         Rt.f.register(tt), pt && Rt.f.setPersonProperties(tt)
+         ON.i.register(NN), nN && ON.i.setPersonProperties(NN)
```

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1948-L1949` → after: `L1948-L1949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1948-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1948-L1949) · [Before (L1948-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1948-L1949)

```diff
-         pt !== this.lastTagsJson && (this.lastTagsJson = pt, Rt.f.register(tt), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
-           this.personUpdateTimer = null, Rt.f.setPersonProperties(this.tags.toProperties())
+         nN !== this.lastTagsJson && (this.lastTagsJson = nN, ON.i.register(NN), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
+           this.personUpdateTimer = null, ON.i.setPersonProperties(this.tags.toProperties())
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1953` → after: `L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1953) · [Before (L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1953)

```diff
-         for (const tt of this.gameContextKeys) Rt.f.unregister(tt);
+         for (const NN of this.gameContextKeys) ON.i.unregister(NN);
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1958` → after: `L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1958) · [Before (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1958)

```diff
-   44270: (tt, pt, ht) => {
+   44236: (NN, nN, eN) => {
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1960` → after: `L1960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1960) · [Before (L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1960)

```diff
-       b: () => At
+       c: () => VN
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1971` → after: `L1971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1971) · [Before (L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1971)

```diff
-   44301: (tt, pt, ht) => {
+   44252: (NN, nN, eN) => {
```

#### 162. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1974` → after: `L1974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1974) · [Before (L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1974)

```diff
-       e: () => bt,
+       f: () => uN,
```

#### 163. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1977` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1977) · [Before (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1977)

```diff
-     var Lt = ht(2052);
+     var tN = eN(2061);
```

#### 164. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2001` → after: `L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2001) · [Before (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2001)

```diff
-           if (bt(), null !== (Gt = pt.signal) && void 0 !== Gt && Gt.aborted || (0, Lt.c)()) throw et;
+           if (uN(), null !== (HN = nN.signal) && void 0 !== HN && HN.aborted || (0, tN.b)()) throw FN;
```

#### 165. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2008` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2008) · [Before (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2008)

```diff
-         return (null !== (pt = this.inFlightLabels.get(tt)) && void 0 !== pt ? pt : 0) > 0
+         return (null !== (nN = this.inFlightLabels.get(NN)) && void 0 !== nN ? nN : 0) > 0
```

#### 166. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2021` → after: `L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2021) · [Before (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2021)

```diff
-         void 0 !== tt && this.inFlightLabels.set(tt, (null !== (ht = this.inFlightLabels.get(tt)) && void 0 !== ht ? ht : 0) + pt)
+         void 0 !== NN && this.inFlightLabels.set(NN, (null !== (eN = this.inFlightLabels.get(NN)) && void 0 !== eN ? eN : 0) + nN)
```

#### 167. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2030` → after: `L2030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2030) · [Before (L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2030)

```diff
-   44373: (tt, pt, ht) => {
+   44338: (NN, nN, eN) => {
```

#### 168. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2034` → after: `L2033-L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2033-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2033-L2034) · [Before (L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2034)

```diff
-       f: () => bt
+       h: () => KN,
+       i: () => uN
```

#### 169. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2036-L2037` → after: `L2036-L2037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2036-L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2036-L2037) · [Before (L2036-L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2036-L2037)

```diff
-     var Lt = ht(44301),
-       Rt = ht(1434);
+     var tN = eN(44252),
+       ON = eN(1459);
```

#### 170. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2076` → after: `L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2076) · [Before (L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2076)

```diff
-       const Lt = (0, Rt.t)(At);
+       const tN = (0, ON.x)(VN);
```

#### 171. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2084` → after: `L2084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2084) · [Before (L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2084)

```diff
-             signal: void 0 === ht ? Lt : (0, Rt.j)([Lt, ht])
+             signal: void 0 === eN ? tN : (0, ON.n)([tN, eN])
```

#### 172. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2090` → after: `L2090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2090) · [Before (L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2090)

```diff
-         return "refused" === bt || "dropped" === bt ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Gt&&void 0!==Gt?Gt:At.status}`), bt) : "sent" === bt ? "uploaded" : "retryLater"
+         return "refused" === uN || "dropped" === uN ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==HN&&void 0!==HN?HN:VN.status}`), uN) : "sent" === uN ? "uploaded" : "retryLater"
```

#### 173. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2096` → after: `L2096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2096) · [Before (L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2096)

```diff
-   44293: (tt, pt, ht) => {
+   44250: (NN, nN, eN) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (8wx45.6e265ffb → hvkwon.28d2233f)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (141 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4)

```diff
-   44362: () => {
+   44324: () => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26)

```diff
-           return "symbol" == tt(ht) ? ht : ht + ""
+           return "symbol" == NN(eN) ? eN : eN + ""
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114)

```diff
-       new RegExp(`^${ft.source}`, "i"), new RegExp(ft.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${jN.source}`, "i"), new RegExp(jN.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179)

```diff
-         const Lt = `${tt}.${String(ht)}`;
+         const tN = `${NN}.${String(eN)}`;
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213)

```diff
-               return "function" == typeof tt ? null !== (pt = tt.__rrweb_layer__) && void 0 !== pt ? pt : tt.__posthog_layer__ : void 0
+               return "function" == typeof NN ? null !== (nN = NN.__rrweb_layer__) && void 0 !== nN ? nN : NN.__posthog_layer__ : void 0
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235)

```diff
-             Yt = (null == tt ? void 0 : tt.toString().includes("[native code]")) ? tt : null
+             JN = (null == NN ? void 0 : NN.toString().includes("[native code]")) ? NN : null
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306)

```diff
-         }, yt = [], Nt = 0, Zt = (pt = tt) && pt > 0 ? pt : null, gt = lt(), Ft = Xt)
+         }, UN = [], QN = 0, kN = (nN = NN) && nN > 0 ? nN : null, pN = sN(), vN = cN)
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317)

```diff
-         } : (Pt -= 1) > 0 ? nt : (nt.durationMs = lt() - gt, nt.deferredStylesheetCount = Nt, Ht.deferredCount += Nt, Zt = null, ut(nt.durationMs, Ft) ? nt : vt = nt)
+         } : (DN -= 1) > 0 ? IN : (IN.durationMs = sN() - pN, IN.deferredStylesheetCount = QN, aN.deferredCount += QN, kN = null, MN(IN.durationMs, vN) ? IN : SN = IN)
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408)

```diff
-           return "symbol" == Rp(pt) ? pt : pt + ""
+           return "symbol" == tn(nN) ? nN : nN + ""
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L439-L440` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440)

```diff
-         const ht = ["@import", `url(${JSON.stringify(tt.href)})`];
-         return "" === tt.layerName ? ht.push("layer") : tt.layerName && ht.push(`layer(${tt.layerName})`), tt.supportsText && ht.push(`supports(${tt.supportsText})`), tt.media.length && ht.push(tt.media.mediaText), ht.join(" ") + ";"
+         const eN = ["@import", `url(${JSON.stringify(NN.href)})`];
+         return "" === NN.layerName ? eN.push("layer") : NN.layerName && eN.push(`layer(${NN.layerName})`), NN.supportsText && eN.push(`supports(${NN.supportsText})`), NN.media.length && eN.push(NN.media.mediaText), eN.join(" ") + ";"
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499)

```diff
-           return tt && null !== (pt = null === (ht = this.getMeta(tt)) || void 0 === ht ? void 0 : ht.id) && void 0 !== pt ? pt : -1
+           return NN && null !== (nN = null === (eN = this.getMeta(NN)) || void 0 === eN ? void 0 : eN.id) && void 0 !== nN ? nN : -1
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L501)

```diff
-         Bbt(tt) {
+         juN(NN) {
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L527) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L527)

```diff
-           const ht = this.Bbt(tt);
+           const eN = this.juN(NN);
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566)

```diff
-         return Lt ? Rt ? bt && Yp.has(Qp(ht)) ? Lt : "*".repeat(Lt.length) : At ? At(ht, Lt, pt) : Lt : Lt
+         return tN ? ON ? uN && gn.has(Yn(eN)) ? tN : "*".repeat(tN.length) : VN ? VN(eN, tN, nN) : tN : tN
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L588-L590` → after: `L588-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590) · [Before (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590)

```diff
-           if (jp.test(Ut) || lp.test(Ut)) return `url(${Gt}${Ut}${Gt})`;
-           if (Xp.test(Ut)) return `url(${Gt}${Ut}${Gt})`;
-           if ("/" === Ut[0]) return `url(${Gt}${function(tt){let pt="";return pt=tt.indexOf("//")>-1?tt.split("/").slice(0,3).join("/"):tt.split("/")[0],pt=pt.split("?")[0],pt}(pt)+Ut}${Gt})`;
+           if (Gn.test(KN) || sn.test(KN)) return `url(${HN}${KN}${HN})`;
+           if (cn.test(KN)) return `url(${HN}${KN}${HN})`;
+           if ("/" === KN[0]) return `url(${HN}${function(NN){let nN="";return nN=NN.indexOf("//")>-1?NN.split("/").slice(0,3).join("/"):NN.split("/")[0],nN=nN.split("?")[0],nN}(nN)+KN}${HN})`;
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595)

```diff
-           return `url(${Gt}${et.join("/")}${Gt})`
+           return `url(${HN}${FN.join("/")}${HN})`
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L652-L653` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653) · [Before (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653)

```diff
-                   const bt = Rt.toDataURL(ht || "image/webp", null != Lt ? Lt : .4),
-                     Ut = pt.length > bt.length ? bt : pt;
+                   const uN = ON.toDataURL(eN || "image/webp", null != tN ? tN : .4),
+                     KN = nN.length > uN.length ? uN : nN;
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712)

```diff
-         }(tt, Lt) : "style" === ht ? sp(Lt, xp(tt)) : "object" === pt && "data" === ht ? wp(tt, Lt) : Lt : wp(tt, Lt)
+         }(NN, tN) : "style" === eN ? yn(tN, an(NN)) : "object" === nN && "data" === eN ? xn(NN, tN) : tN : xn(NN, tN)
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742)

```diff
-               if (Rt.closest(`.${pt}`)) return !0
+               if (ON.closest(`.${nN}`)) return !0
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805) · [Before (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805)

```diff
-         if (st >= dt) return Lh = !0, hh || (hh = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${dt}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
+         if (oN >= yN) return Oe = !0, te || (te = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${yN}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967)

```diff
-                         console.warn(`Cannot inline img src=${Lt}! Error: ${tt}`)
+                         console.warn(`Cannot inline img src=${tN}! Error: ${NN}`)
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L987-L990` → after: `L987-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L987-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990) · [Before (L987-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990)

```diff
-                     rr_width: `${pt}px`,
-                     rr_height: `${Lt}px`,
-                     rr_left: `${Math.floor(Rt+((null===(lt=ht.defaultView)||void 0===lt?void 0:lt.scrollX)||0))}px`,
-                     rr_top: `${Math.floor(At+((null===(Xt=ht.defaultView)||void 0===Xt?void 0:Xt.scrollY)||0))}px`
+                     rr_width: `${nN}px`,
+                     rr_height: `${tN}px`,
+                     rr_left: `${Math.floor(ON+((null===(sN=eN.defaultView)||void 0===sN?void 0:sN.scrollX)||0))}px`,
+                     rr_top: `${Math.floor(VN+((null===(cN=eN.defaultView)||void 0===cN?void 0:cN.scrollY)||0))}px`
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1054` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054) · [Before (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054)

```diff
-                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${pt}`, tt)
+                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${nN}`, NN)
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114) · [Before (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114)

```diff
-                 return null !== (pt = null == Lt ? void 0 : Lt[1]) && void 0 !== pt ? pt : null
+                 return null !== (nN = null == tN ? void 0 : tN[1]) && void 0 !== nN ? nN : null
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1413` → after: `L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1413) · [Before (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1413)

```diff
-           Bbt: () => (console.warn(mh), null),
+           juN: () => (console.warn(de), null),
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1500` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500) · [Before (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500)

```diff
-         return tt ? tt.nodeType === tt.ELEMENT_NODE ? tt : jt.parentElement(tt) : null
+         return NN ? NN.nodeType === NN.ELEMENT_NODE ? NN : GN.parentElement(NN) : null
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1554` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554)

```diff
-           return null !== (pt = this.styleIDMap.get(tt)) && void 0 !== pt ? pt : -1
+           return null !== (nN = this.styleIDMap.get(NN)) && void 0 !== nN ? nN : -1
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586) · [Before (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586)

```diff
-         return "boolean" == typeof ht ? ht : function(tt) {
+         return "boolean" == typeof eN ? eN : function(NN) {
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1631` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631) · [Before (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631)

```diff
-         uh = (tt, pt) => `${tt}@${pt}`,
+         De = (NN, nN) => `${NN}@${nN}`,
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643)

```diff
-                 ht = lt() - tt, Lt = pt, Pt > 0 || ut(ht, null != Lt ? Lt : Xt) || ht > xt.slowestBatchMs && (xt.slowestBatchMs = ht)
+                 eN = sN() - NN, tN = nN, DN > 0 || MN(eN, null != tN ? tN : cN) || eN > xN.slowestBatchMs && (xN.slowestBatchMs = eN)
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1815` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815) · [Before (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815)

```diff
-                     bt = null !== (pt = tt.attributeNamespace) && void 0 !== pt ? pt : null;
+                     uN = null !== (nN = NN.attributeNamespace) && void 0 !== nN ? nN : null;
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1820-L1822` → after: `L1820-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1820-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822) · [Before (L1820-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822)

```diff
-                       if ("http://www.w3.org/1999/xlink" === ht) return `xlink:${pt}`;
-                       if ("http://www.w3.org/XML/1998/namespace" === ht) return `xml:${pt}`;
-                       if ("http://www.w3.org/2000/xmlns/" === ht) return "xmlns" === pt ? pt : `xmlns:${pt}`;
+                       if ("http://www.w3.org/1999/xlink" === eN) return `xlink:${nN}`;
+                       if ("http://www.w3.org/XML/1998/namespace" === eN) return `xml:${nN}`;
+                       if ("http://www.w3.org/2000/xmlns/" === eN) return "xmlns" === nN ? nN : `xmlns:${nN}`;
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1824` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824) · [Before (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824)

```diff
-                       return Rt ? `${Rt}:${pt}` : pt
+                       return ON ? `${ON}:${nN}` : nN
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1864` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864) · [Before (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864)

```diff
-                         Lt !== pt.style.getPropertyValue(tt) || Rt !== pt.style.getPropertyPriority(tt) ? et.styleDiff[tt] = "" === Rt ? Lt : [Lt, Rt] : et._unchangedStyles[tt] = [Lt, Rt]
+                         tN !== nN.style.getPropertyValue(NN) || ON !== nN.style.getPropertyPriority(NN) ? FN.styleDiff[NN] = "" === ON ? tN : [tN, ON] : FN._unchangedStyles[NN] = [tN, ON]
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2066` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066) · [Before (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066)

```diff
-             const mt = `${et},${kt}`;
+             const rN = `${FN},${fN}`;
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2117` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117) · [Before (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117)

```diff
-         bt = ht.getId("#document" === pt.nodeName ? pt : jt.host(pt));
+         uN = eN.getId("#document" === nN.nodeName ? nN : GN.host(nN));
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2383` → after: `L2383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383) · [Before (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383)

```diff
-                 "radio" === Kt && it && ft && ht.querySelectorAll(`input[type="radio"][name="${it}"]`).forEach((tt => {
+                 "radio" === TN && hN && jN && eN.querySelectorAll(`input[type="radio"][name="${hN}"]`).forEach((NN => {
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2552` → after: `L2552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552) · [Before (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552)

```diff
-                 return At.CSSStyleSheet.prototype.insertRule.apply(this, [`${tt} { ${pt} }`, ht])
+                 return VN.CSSStyleSheet.prototype.insertRule.apply(this, [`${NN} { ${nN} }`, eN])
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2765` → after: `L2765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765) · [Before (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765)

```diff
-                   fontSource: "string" == typeof pt ? pt : JSON.stringify(Array.from(new Uint8Array(pt)))
+                   fontSource: "string" == typeof nN ? nN : JSON.stringify(Array.from(new Uint8Array(nN)))
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2813` → after: `L2813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813) · [Before (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813)

```diff
-                 CK: Ut
+                 bT: KN
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2832` → after: `L2832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832) · [Before (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832)

```diff
-                   console.warn(`Custom element callback failed for ${pt}`)
+                   console.warn(`Custom element callback failed for ${nN}`)
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2838` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838) · [Before (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838)

```diff
-           for (const pt of tt.plugins) mt(`plugin:${pt.name}`, (() => pt.observer(pt.callback, ht, pt.options)))
+           for (const nN of NN.plugins) rN(`plugin:${nN.name}`, (() => nN.observer(nN.callback, eN, nN.options)))
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2873` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873) · [Before (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873)

```diff
-             return "number" != typeof pt || 0 > pt ? pt : null !== (Lt = (ht || this.getLocalIdToRemoteIdMap(tt)).get(pt)) && void 0 !== Lt ? Lt : -1
+             return "number" != typeof nN || 0 > nN ? nN : null !== (tN = (eN || this.getLocalIdToRemoteIdMap(NN)).get(nN)) && void 0 !== tN ? tN : -1
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2906` → after: `L2906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906) · [Before (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906)

```diff
-             return null !== (pt = null !== (ht = null === (Lt = this.attachedIframes.get(tt)) || void 0 === Lt ? void 0 : Lt.element) && void 0 !== ht ? ht : this.iframeElementsById.get(tt)) && void 0 !== pt ? pt : null
+             return null !== (nN = null !== (eN = null === (tN = this.attachedIframes.get(NN)) || void 0 === tN ? void 0 : tN.element) && void 0 !== eN ? eN : this.iframeElementsById.get(NN)) && void 0 !== nN ? nN : null
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3058` → after: `L3058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058) · [Before (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058)

```diff
-                     return pt.data.CK.forEach((pt => {
+                     return nN.data.bT.forEach((nN => {
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3092` → after: `L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3092) · [Before (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3092)

```diff
-               ht = (null == pt ? void 0 : pt.element) || this.iframeElementsById.get(tt) || this.mirror.Bbt(tt);
+               eN = (null == nN ? void 0 : nN.element) || this.iframeElementsById.get(NN) || this.mirror.juN(NN);
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3159` → after: `L3159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159) · [Before (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159)

```diff
-             const At = null !== (ht = null === (Rt = jt.host(tt)) || void 0 === Rt ? void 0 : Rt.ownerDocument) && void 0 !== ht ? ht : pt,
+             const VN = null !== (eN = null === (ON = GN.host(NN)) || void 0 === ON ? void 0 : ON.ownerDocument) && void 0 !== eN ? eN : nN,
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3334` → after: `L3334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334) · [Before (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334)

```diff
-                     return pt && "object" == typeof pt ? pt : null
+                     return nN && "object" == typeof nN ? nN : null
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3343` → after: `L3343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343) · [Before (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343)

```diff
-                     usage: "number" == typeof At.usage ? At.usage | Ut : Ut
+                     usage: "number" == typeof VN.usage ? VN.usage | KN : KN
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3440` → after: `L3440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440) · [Before (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440)

```diff
-         console.warn(`[replay] canvas capture: ${tt}`, ...ht)
+         console.warn(`[replay] canvas capture: ${NN}`, ...eN)
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3501` → after: `L3501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501) · [Before (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501)

```diff
-               return DL(`disabled because the encode worker did not start. ${BL}`, tt), void Gt()
+               return Zt(`disabled because the encode worker did not start. ${wt}`, NN), void HN()
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3506` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506) · [Before (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506)

```diff
-               Tt = !0, DL(`stopped because the encode worker failed. ${BL}`, tt), cancelAnimationFrame(Kt), null === (pt = kt.terminate) || void 0 === pt || pt.call(kt), this.resetFrameDedup = null
+               dN = !0, Zt(`stopped because the encode worker failed. ${wt}`, NN), cancelAnimationFrame(TN), null === (nN = fN.terminate) || void 0 === nN || nN.call(fN), this.resetFrameDedup = null
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3812` → after: `L3812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812) · [Before (L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812)

```diff
-                           if (pt.media && "string" == typeof pt.media.mediaText) return `@media ${pt.media.mediaText} {`;
+                           if (nN.media && "string" == typeof nN.media.mediaText) return `@media ${nN.media.mediaText} {`;
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3816` → after: `L3816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816) · [Before (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816)

```diff
-                             return `${tt.selectorText} {${ht?" "+ht:""}`
+                             return `${NN.selectorText} {${eN?" "+eN:""}`
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3818` → after: `L3818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818) · [Before (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818)

```diff
-                           if ("containerName" in pt) return "string" != typeof pt.containerQuery || pt.containerName && !ip.test(pt.containerName) ? null : `@container ${pt.containerName?`${pt.containerName} `:""}${pt.containerQuery} {`;
+                           if ("containerName" in nN) return "string" != typeof nN.containerQuery || nN.containerName && !Tn.test(nN.containerName) ? null : `@container ${nN.containerName?`${nN.containerName} `:""}${nN.containerQuery} {`;
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3827` → after: `L3827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827) · [Before (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827)

```diff
-                             return "" === Lt || "Object" === Lt || "CSSSupportsRule" === Lt ? `@supports ${pt.conditionText} {` : null
+                             return "" === tN || "Object" === tN || "CSSSupportsRule" === tN ? `@supports ${nN.conditionText} {` : null
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3829` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829) · [Before (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829)

```diff
-                           return "string" == typeof pt.name ? "keyText" in pt.cssRules[0] ? ip.test(pt.name) ? `@keyframes ${pt.name} {` : null : "" === pt.name ? "@layer {" : qp.test(pt.name) ? `@layer ${pt.name} {` : null : null
+                           return "string" == typeof nN.name ? "keyText" in nN.cssRules[0] ? Tn.test(nN.name) ? `@keyframes ${nN.name} {` : null : "" === nN.name ? "@layer {" : hn.test(nN.name) ? `@layer ${nN.name} {` : null : null
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3913` → after: `L3913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913) · [Before (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913)

```diff
-                     let bt = tt > 0 ? tt : 1;
+                     let uN = NN > 0 ? NN : 1;
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3942` → after: `L3942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942) · [Before (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942)

```diff
-                   text: () => ht ? Lt : null,
+                   text: () => eN ? tN : null,
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3981` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981) · [Before (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981)

```diff
-                   kt && this.pendingDeferredSheets.delete(bt), ut(mt = lt() - Gt, null != (Tt = et) ? Tt : Xt) || (Ht.totalMs += mt, mt > Ht.slowestSliceMs && (Ht.slowestSliceMs = mt))
+                   fN && this.pendingDeferredSheets.delete(uN), MN(rN = sN() - HN, null != (dN = FN) ? dN : cN) || (aN.totalMs += rN, rN > aN.slowestSliceMs && (aN.slowestSliceMs = rN))
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4187` → after: `L4187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187) · [Before (L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187)

```diff
-           } : void 0 !== ot ? ot : {
+           } : void 0 !== XN ? XN : {
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4228` → after: `L4228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4228) · [Before (L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4228)

```diff
-                   const tt = uL.Bbt(Lt.node.id);
+                   const NN = Dt.juN(tN.node.id);
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4562` → after: `L4562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4562) · [Before (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4562)

```diff
-               const ht = uL.Bbt(pt);
+               const eN = Dt.juN(nN);
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4712` → after: `L4712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712) · [Before (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712)

```diff
-                 At = null !== (tt = null !== (pt = null !== (ht = null !== (Lt = Rt.fullscreenElement) && void 0 !== Lt ? Lt : Rt.webkitFullscreenElement) && void 0 !== ht ? ht : Rt.mozFullScreenElement) && void 0 !== pt ? pt : Rt.msFullscreenElement) && void 0 !== tt ? tt : null … [truncated]
+                 VN = null !== (NN = null !== (nN = null !== (eN = null !== (tN = ON.fullscreenElement) && void 0 !== tN ? tN : ON.webkitFullscreenElement) && void 0 !== eN ? eN : ON.mozFullScreenElement) && void 0 !== nN ? nN : ON.msFullscreenElement) && void 0 !== NN ? NN : null … [truncated]
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4765` → after: `L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4765) · [Before (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4765)

```diff
-       new RegExp(`^${nL.source}`, "i"), new RegExp(nL.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${St.source}`, "i"), new RegExp(St.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4788` → after: `L4788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4788) · [Before (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4788)

```diff
-           return "symbol" == ZL(pt) ? pt : pt + ""
+           return "symbol" == Ut(nN) ? nN : nN + ""
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4804` → after: `L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4804) · [Before (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4804)

```diff
-             return this.functionName ? `${this.functionName} (${this.fileName}:${tt}:${pt})` : `${this.fileName}:${tt}:${pt}`
+             return this.functionName ? `${this.functionName} (${this.fileName}:${NN}:${nN})` : `${this.fileName}:${NN}:${nN}`
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4817` → after: `L4817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4817) · [Before (L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4817)

```diff
-             if (!pt) throw new Error(`Cannot parse given url: ${tt}`);
+             if (!nN) throw new Error(`Cannot parse given url: ${NN}`);
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4919` → after: `L4919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4919) · [Before (L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4919)

```diff
-           Rt.length > 1 && (ht += `:eq(${Rt.indexOf(tt)})`), pt = ht + (pt ? ">" + pt : ""), tt = Lt
+           ON.length > 1 && (eN += `:eq(${ON.indexOf(NN)})`), nN = eN + (nN ? ">" + nN : ""), NN = tN
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4957` → after: `L4957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957) · [Before (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957)

```diff
-             return ht.stringLengthLimit && pt.length > ht.stringLengthLimit && (pt = `${pt.slice(0,ht.stringLengthLimit)}...`), pt
+             return eN.stringLengthLimit && nN.length > eN.stringLengthLimit && (nN = `${nN.slice(0,eN.stringLengthLimit)}...`), nN
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5002` → after: `L5002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5002) · [Before (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5002)

```diff
-             pt.reason instanceof Error ? (ht = pt.reason, Rt = [SL(`Uncaught (in promise) ${ht.name}: ${ht.message}`, Lt.stringifyOptions)]) : (ht = new Error, Rt = [SL("Uncaught (in promise)", Lt.stringifyOptions), SL(pt.reason, Lt.stringifyOptions)]), tt({
+             nN.reason instanceof Error ? (eN = nN.reason, ON = [NO(`Uncaught (in promise) ${eN.name}: ${eN.message}`, tN.stringifyOptions)]) : (eN = new Error, ON = [NO("Uncaught (in promise)", tN.stringifyOptions), NO(nN.reason, tN.stringifyOptions)]), NN({
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5064` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064) · [Before (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064)

```diff
-                   return "function" == typeof tt ? null !== (pt = tt.__rrweb_layer__) && void 0 !== pt ? pt : tt.__posthog_layer__ : void 0
+                   return "function" == typeof NN ? null !== (nN = NN.__rrweb_layer__) && void 0 !== nN ? nN : NN.__posthog_layer__ : void 0
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5086` → after: `L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086) · [Before (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086)

```diff
-       const bR = null != pR ? pR : {},
+       const HO = null != tO ? tO : {},
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5104` → after: `L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5104) · [Before (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5104)

```diff
-         return pt > ht && (Lt.warn("min cannot be greater than max."), pt = ht), iR(tt) ? tt > ht ? (Lt.warn(" cannot be  greater than max: " + ht + ". Using max value instead."), ht) : pt > tt ? (Lt.warn(" cannot be less than min: " + pt + ". Using min value instead."), pt) : tt … [truncated]
+         return nN > eN && (tN.warn("min cannot be greater than max."), nN = eN), XO(NN) ? NN > eN ? (tN.warn(" cannot be  greater than max: " + eN + ". Using max value instead."), eN) : nN > NN ? (tN.warn(" cannot be less than min: " + nN + ". Using min value instead."), nN) : NN … [truncated]
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5146` → after: `L5146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146) · [Before (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146)

```diff
-           }(BR, `Native gzip produced invalid output: ${tt}`)
+           }(ZO, `Native gzip produced invalid output: ${NN}`)
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5245` → after: `L5245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245) · [Before (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245)

```diff
-               ht.error(`You must initialize PostHog before calling ${tt}`)
+               eN.error(`You must initialize PostHog before calling ${NN}`)
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5247` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247) · [Before (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247)

```diff
-             createLogger: (pt, ht) => dR(`${tt} ${pt}`, ht)
+             createLogger: (nN, eN) => MO(`${NN} ${nN}`, eN)
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5266` → after: `L5266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266) · [Before (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266)

```diff
-         } = null != Lt ? Lt : {};
+         } = null != tN ? tN : {};
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5280` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280) · [Before (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280)

```diff
-           if (mR(tt)) return null !== (pt = tt.__posthog_layer__) && void 0 !== pt ? pt : tt.__rrweb_layer__
+           if (LO(NN)) return null !== (nN = NN.__posthog_layer__) && void 0 !== nN ? nN : NN.__rrweb_layer__
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5347` → after: `L5347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6...build/bloxd.io/hvkwon.28d2233f#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/hvkwon.28d2233f/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347) · [Before (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9b76e7f49ce72bc57fdbc19e09b53f344c78fb6/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347)

```diff
-             return rR(tt) && tt ? tt : pt
+             return TO(NN) && NN ? NN : nN
```
