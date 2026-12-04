# Changed — Bundle Modifications Report (Part 124 / 167)

- **Updated at**: `2026-12-05T00:18 JST`
- **Part**: `124 / 167` (**400** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 123](part-123.md) · [Part 125 →](part-125.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (174 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8)

#### 150. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6943` → after: `L6943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6943) · [Before (L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6943)

```diff
-           "--hold": `${null!==(uU=FU.hold)&&void 0!==uU?uU:0}`
+           "--hold": `${null!==(ds=xs.hold)&&void 0!==ds?ds:0}`
```

#### 151. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6945` → after: `L6945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6945) · [Before (L6945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6945)

```diff
-         children: ["cop" === FU.kind ? "\ud83d\udea8" : "\ud83d\udc7b", " ", FU.who, " ", tU ? "PULL OVER!" : aU ? "ram" === aU.kind ? "RAM!" : "BOX-IN!" : "cop" === FU.kind ? `${FU.gap} m behind` : FU.gap >= 0 ? `${FU.gap} m ahead` : `you lead by ${-FU.gap} m`]
+         children: ["cop" === xs.kind ? "\ud83d\udea8" : "\ud83d\udc7b", " ", xs.who, " ", fs ? "PULL OVER!" : Bs ? "ram" === Bs.kind ? "RAM!" : "BOX-IN!" : "cop" === xs.kind ? `${xs.gap} m behind` : xs.gap >= 0 ? `${xs.gap} m ahead` : `you lead by ${-xs.gap} m`]
```

#### 152. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6972` → after: `L6972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6972) · [Before (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6972)

```diff
-                 className: `CdKeyPip${FU}`
+                 className: `CdKeyPip${xs}`
```

#### 153. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6978` → after: `L6978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6978) · [Before (L6978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6978)

```diff
-                 children: null !== (uU = tU.label) && void 0 !== uU ? uU : "KEY"
+                 children: null !== (ds = fs.label) && void 0 !== ds ? ds : "KEY"
```

#### 154. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6982` → after: `L6982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6982) · [Before (L6982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6982)

```diff
-             className: `CdFuel${pU?" CdFuelCrit":aU<=.25?" CdFuelLow":aU<=.5&&aU>.4?" CdFuelHalf":""}${FU.fuelFast?" CdFuelFast":""}`,
+             className: `CdFuel${Ys?" CdFuelCrit":Bs<=.25?" CdFuelLow":Bs<=.5&&Bs>.4?" CdFuelHalf":""}${xs.fuelFast?" CdFuelFast":""}`,
```

#### 155. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6989` → after: `L6989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6989) · [Before (L6989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6989)

```diff
-                 "--p": `${Math.round(100*aU)}%`
+                 "--p": `${Math.round(100*Bs)}%`
```

#### 156. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7152` → after: `L7152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7152) · [Before (L7152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7152)

```diff
-       } = (0, Np.m)(["isTouchScreen"]);
+       } = (0, qB.o)(["isTouchScreen"]);
```

#### 157. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7197` → after: `L7197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7197) · [Before (L7197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7197)

```diff
-         pU = null !== (uU = FU.finish) && void 0 !== uU ? uU : FU.best;
+         Ys = null !== (ds = xs.finish) && void 0 !== ds ? ds : xs.best;
```

#### 158. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7205` → after: `L7205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7205) · [Before (L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7205)

```diff
-           dU !== uU && aU.current && (uU = dU, aU.current.textContent = dU.toLocaleString(), aU.current.dataset.t = aU.current.textContent, null === (AU = gU.current) || void 0 === AU || AU.style.setProperty("--p", `${Math.min(100,pU>0?dU/pU*100:0)}%`));
+           Es !== ds && Bs.current && (ds = Es, Bs.current.textContent = Es.toLocaleString(), Bs.current.dataset.t = Bs.current.textContent, null === (qs = Gs.current) || void 0 === qs || qs.style.setProperty("--p", `${Math.min(100,Ys>0?Es/Ys*100:0)}%`));
```

#### 159. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7261` → after: `L7261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7261) · [Before (L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7261)

```diff
-       const [pU, nU] = (0, WU.useState)([]), NU = (0, WU.useRef)(null), [dU, AU] = (0, WU.useState)(0), oU = (0, WU.useRef)(null !== (uU = null === tU || void 0 === tU ? void 0 : tU.id) && void 0 !== uU ? uU : 0);
+       const [Ys, Xs] = (0, Ks.useState)([]), rs = (0, Ks.useRef)(null), [Es, qs] = (0, Ks.useState)(0), Ns = (0, Ks.useRef)(null !== (ds = null === fs || void 0 === fs ? void 0 : fs.id) && void 0 !== ds ? ds : 0);
```

#### 160. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7328` → after: `L7328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7328) · [Before (L7328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7328)

```diff
-             transform: `translate(${nU}px, ${NU}px) scale(0.5)`,
+             transform: `translate(${Xs}px, ${rs}px) scale(0.5)`,
```

#### 161. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7331` → after: `L7331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7331) · [Before (L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7331)

```diff
-             transform: `translate(${nU}px, ${NU-70}px) scale(1.4)`,
+             transform: `translate(${Xs}px, ${rs-70}px) scale(1.4)`,
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7336` → after: `L7336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7336) · [Before (L7336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7336)

```diff
-             transform: `translate(${dU}px, ${AU}px) scale(0.6)`,
+             transform: `translate(${Es}px, ${qs}px) scale(0.6)`,
```

#### 163. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7451` → after: `L7451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7451) · [Before (L7451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7451)

```diff
-             }, `${FU.result.kind}${FU.result.metres}${FU.result.coins}`), tU && (0, ka.jsx)(lg, {
+             }, `${xs.result.kind}${xs.result.metres}${xs.result.coins}`), fs && (0, mf.jsx)(MJ, {
```

#### 164. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7571` → after: `L7571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7571) · [Before (L7571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7571)

```diff
-             uU && !(0, Qa.isTypingInInput)() && (UU.stopPropagation(), UU.repeat || tU || (0, Za.n)() || ("dir" in uU ? FU.browse(uU.dir, !0) : (FU.press(uU.button), FU.takeTicket())))
+             ds && !(0, af.isTypingInInput)() && (ss.stopPropagation(), ss.repeat || fs || (0, Af.s)() || ("dir" in ds ? xs.browse(ds.dir, !0) : (xs.press(ds.button), xs.takeTicket())))
```

#### 165. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7667` → after: `L7667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7667) · [Before (L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7667)

```diff
-           return null !== (UU = sU) && void 0 !== UU && UU.readDrawnPosition(aU, hU) ? hU[0] - (null !== (uU = null === (FU = gU) || void 0 === FU ? void 0 : FU.shiftAt(hU[2])) && void 0 !== uU ? uU : 0) : null
+           return null !== (ss = es) && void 0 !== ss && ss.readDrawnPosition(Bs, bs) ? bs[0] - (null !== (ds = null === (xs = Gs) || void 0 === xs ? void 0 : xs.shiftAt(bs[2])) && void 0 !== ds ? ds : 0) : null
```

#### 166. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7695` → after: `L7695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7695) · [Before (L7695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7695)

```diff
-           sU = UU, gU = new aa(UU, aU), pU = new QU(UU, aU), nU = new VF(UU, aU), NU = new Qu(UU, aU), dU = new TF(UU), AU = new GU(UU, aU), oU = new oa(UU, aU), xU = new ha(UU), LU = new Nu(UU), CU = new Ju(UU, aU), vU = new qu(UU), iU = new ZU(UU, aU), gU.water = oU, UU.setCros … [truncated]
+           es = ss, Gs = new Gf(ss, Bs), Ys = new Cs(ss, Bs), Xs = new dx(ss, Bs), rs = new Cj(ss, Bs), Es = new td(ss), qs = new Rs(ss, Bs), Ns = new Kf(ss, Bs), Ls = new Hf(ss), Vs = new rj(ss), ps = new Uj(ss, Bs), us = new Oj(ss), gs = new ys(ss, Bs), Gs.water = Ns, ss.setCros … [truncated]
```

#### 167. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7700` → after: `L7700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7700) · [Before (L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7700)

```diff
-           var FU, tU, aU, WU, KU, eU, sU, GU, PU, hU, EU, yU, cU, zU, JU, ZU, jU, QU, rU, IU, kU, BU, MU, XU;
+           var xs, fs, Bs, Ks, ws, Fs, es, Rs, Ss, bs, Ws, cs, Hs, vs, Us, ys, Zs, Cs, As, zs, as, ls, os, ms;
```

#### 168. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7762` → after: `L7762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7762) · [Before (L7762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7762)

```diff
-                   return null !== (UU = null === (uU = LU) || void 0 === uU ? void 0 : uU.freightFront()) && void 0 !== UU ? UU : null
+                   return null !== (ss = null === (ds = Vs) || void 0 === ds ? void 0 : ds.freightFront()) && void 0 !== ss ? ss : null
```

#### 169. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7772` → after: `L7772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7772) · [Before (L7772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7772)

```diff
-               if (null === (yU = LU) || void 0 === yU || yU.Xo(RU.x, RU.y, RU.z, RU.size, RU.growMs), RU.ball) null === (TU = CU) || void 0 === TU || TU.ball(RU.x, RU.y, RU.z, RU.size, RU.growMs, !0 === RU.lava, !0 === RU.meteor);
+               if (null === (cs = Vs) || void 0 === cs || cs.lE(Is.x, Is.y, Is.z, Is.size, Is.growMs), Is.ball) null === (ns = ps) || void 0 === ns || ns.ball(Is.x, Is.y, Is.z, Is.size, Is.growMs, !0 === Is.lava, !0 === Is.meteor);
```

#### 170. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7784` → after: `L7784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7784) · [Before (L7784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7784)

```diff
-               null === (ZU = iU) || void 0 === ZU || ZU.ub(RU);
+               null === (ys = gs) || void 0 === ys || ys.hL(Is);
```

#### 171. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7787` → after: `L7787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7787) · [Before (L7787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7787)

```diff
-               null === (jU = iU) || void 0 === jU || jU.setLights(RU.on, null !== (QU = RU.shade) && void 0 !== QU ? QU : 1), null === (rU = gU) || void 0 === rU || rU.ub(RU);
+               null === (Zs = gs) || void 0 === Zs || Zs.setLights(Is.on, null !== (Cs = Is.shade) && void 0 !== Cs ? Cs : 1), null === (As = Gs) || void 0 === As || As.hL(Is);
```

#### 172. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7790` → after: `L7790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7790) · [Before (L7790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7790)

```diff
-               SU.freight(null), null === (IU = LU) || void 0 === IU || IU.clear(), null === (kU = CU) || void 0 === kU || kU.clear(), null === (BU = vU) || void 0 === BU || BU.clear(), null === (MU = gU) || void 0 === MU || MU.ub(RU);
+               Ts.freight(null), null === (zs = Vs) || void 0 === zs || zs.clear(), null === (as = ps) || void 0 === as || as.clear(), null === (ls = us) || void 0 === ls || ls.clear(), null === (os = Gs) || void 0 === os || os.hL(Is);
```

#### 173. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7799` → after: `L7799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7799) · [Before (L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7799)

```diff
-               null === (XU = gU) || void 0 === XU || XU.ub(RU)
+               null === (ms = Gs) || void 0 === ms || ms.hL(Is)
```

#### 174. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7808` → after: `L7808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7808) · [Before (L7808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7808)

```diff
-               yU = Math.abs(FU) > 120 ? yU : yU + (Math.max(0, FU) - yU) * Math.min(1, UU / 120)
+               cs = Math.abs(xs) > 120 ? cs : cs + (Math.max(0, xs) - cs) * Math.min(1, ss / 120)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L4)

```diff
-   41837: (UU, uU, FU) => {
+   41784: (ss, ds, xs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L8)

```diff
-     var tU = FU(41845);
+     var fs = xs(41790);
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L17)

```diff
-         const uU = null !== (UU = this.free.pop()) && void 0 !== UU ? UU : this.count++;
+         const ds = null !== (ss = this.free.pop()) && void 0 !== ss ? ss : this.count++;
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L28-L29` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L28-L29) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L28-L29)

```diff
-         } = this, nU = UU * tU.b;
-         gU[nU] = uU - pU[0], gU[nU + 1] = FU - pU[1], gU[nU + 2] = aU - pU[2], gU[nU + tU.c] = 0, this.pool.markDirty(UU)
+         } = this, Xs = ss * fs.c;
+         Gs[Xs] = ds - Ys[0], Gs[Xs + 1] = xs - Ys[1], Gs[Xs + 2] = Bs - Ys[2], Gs[Xs + fs.g] = 0, this.pool.markDirty(ss)
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L32)

```diff
-         this.pool.records[UU * tU.b + tU.c] = 1, this.pool.markDirty(UU)
+         this.pool.records[ss * fs.c + fs.g] = 1, this.pool.markDirty(ss)
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L74)

```diff
-   42752: (UU, uU, FU) => {
+   42709: (ss, ds, xs) => {
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L81)

```diff
-     var pU = FU(41837);
+     var Ys = xs(41784);
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L90)

```diff
-         if (UU.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${UU.id} with < 2 waypoints`);
+         if (ss.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${ss.id} with < 2 waypoints`);
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L92) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L92)

```diff
-         if (!uU) return void(this.unshown.has(UU.itemName) || (this.unshown.add(UU.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${UU.itemName}"`)));
+         if (!ds) return void(this.unshown.has(ss.itemName) || (this.unshown.add(ss.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${ss.itemName}"`)));
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L162) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L162)

```diff
-         null === (UU = this.pipeVisualizer) || void 0 === UU || UU.rC()
+         null === (ss = this.pipeVisualizer) || void 0 === ss || ss.jR()
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L167)

```diff
-         const NU = null === (nU = this.api.kaU(UU)) || void 0 === nU ? void 0 : nU.name;
+         const rs = null === (Xs = this.api.dBs(ss)) || void 0 === Xs ? void 0 : Xs.name;
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L171) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L171)

```diff
-     var oU = FU(42755);
+     var Ns = xs(42716);
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L188-L189` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L188-L189) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L188-L189)

```diff
-         Bo: () => {
-           tU.rC()
+         zE: () => {
+           fs.jR()
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L196` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L196) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L196)

```diff
-   42762: (UU, uU, FU) => {
+   42721: (ss, ds, xs) => {
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L202-L203` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L202-L203) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L202-L203)

```diff
-     var tU = FU(42766),
-       aU = FU(25);
+     var fs = xs(42723),
+       Bs = xs(19);
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L223-L224` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L223-L224) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L223-L224)

```diff
-         } = tU.c[gU];
-         this.ao({
+         } = fs.b[Gs];
+         this.EE({
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L236` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L236) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L236)

```diff
-         const aU = tU.j[uU];
+         const Bs = fs.i[ds];
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L242)

```diff
-             }), null === this.view.reward) this.ao({
+             }), null === this.view.reward) this.EE({
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L244)

```diff
-             reward: null !== (gU = this.queued.shift()) && void 0 !== gU ? gU : null
+             reward: null !== (Gs = this.queued.shift()) && void 0 !== Gs ? Gs : null
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L258)

```diff
-           this.rewardTimer = null, this.ao({
+           this.rewardTimer = null, this.EE({
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L260) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L260)

```diff
-             reward: null !== (UU = this.queued.shift()) && void 0 !== UU ? UU : null
+             reward: null !== (ss = this.queued.shift()) && void 0 !== ss ? ss : null
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L268) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L268)

```diff
-         this.view = UU, aU.h.ao(gU, UU)
+         this.view = ss, Bs.k.EE(Gs, ss)
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L272) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L272)

```diff
-   42755: (UU, uU, FU) => {
+   42716: (ss, ds, xs) => {
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L276)

```diff
-     var tU = FU(55);
+     var fs = xs(66);
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L280-L283` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L280-L283) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L280-L283)

```diff
-     var nU = FU(2056),
-       NU = FU(4228),
-       dU = FU(3919),
-       AU = FU(42762);
+     var Xs = xs(2009),
+       rs = xs(4154),
+       Es = xs(3872),
+       qs = xs(42721);
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L291` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L291) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L291)

```diff
-           !UU || uU || WU || "loading" === oU || (uU = !0, (0, nU.h)({
+           !ss || ds || Ks || "loading" === Ns || (ds = !0, (0, Xs.f)({
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L300` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L300) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L300)

```diff
-           FU.e(182).then((() => FU(56819))).then((UU => {
+           xs.e(182).then((() => xs(56663))).then((ss => {
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L304` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L304) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L304)

```diff
-             WU || (LU = (0, dU.O)((0, tU.createElement)(uU, {
+             Ks || (Vs = (0, Es.P)((0, fs.createElement)(ds, {
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L308) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L308)

```diff
-             WU || (oU = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, NU.f)(UU) ? " (chunk load failed)" : ""), UU))
+             Ks || (Ns = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, rs.g)(ss) ? " (chunk load failed)" : ""), ss))
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L321) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L321)

```diff
-   42766: (UU, uU, FU) => {
+   42723: (ss, ds, xs) => {
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L323` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L323) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L323)

```diff
-       c: () => gU,
+       b: () => Gs,
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L325-L326` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L325-L326) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L325-L326)

```diff
-       j: () => nU,
-       n: () => pU
+       i: () => Xs,
+       j: () => Ys
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L393` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L393) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L393)

```diff
-       text: `A free ${aU} is waiting for you`,
+       text: `A free ${Bs} is waiting for you`,
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L397` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L397) · [Before (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L397)

```diff
-       text: `Here's your ${aU}`,
+       text: `Here's your ${Bs}`,
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L404` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L404) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L404)

```diff
-     tU.flatMap((UU => [...gU[UU].steps.map((uU => `${UU}:${uU.key}`)), `${UU}:done`]))
+     fs.flatMap((ss => [...Gs[ss].steps.map((ds => `${ss}:${ds.key}`)), `${ss}:done`]))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L4)

```diff
-   42762: (UU, uU, FU) => {
+   42721: (ss, ds, xs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L10-L11)

```diff
-     var tU = FU(42766),
-       aU = FU(25);
+     var fs = xs(42723),
+       Bs = xs(19);
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L31-L32` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L31-L32) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L31-L32)

```diff
-         } = tU.c[gU];
-         this.ao({
+         } = fs.b[Gs];
+         this.EE({
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L44)

```diff
-         const aU = tU.j[uU];
+         const Bs = fs.i[ds];
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L50)

```diff
-             }), null === this.view.reward) this.ao({
+             }), null === this.view.reward) this.EE({
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L52)

```diff
-             reward: null !== (gU = this.queued.shift()) && void 0 !== gU ? gU : null
+             reward: null !== (Gs = this.queued.shift()) && void 0 !== Gs ? Gs : null
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L66) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L66)

```diff
-           this.rewardTimer = null, this.ao({
+           this.rewardTimer = null, this.EE({
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L68)

```diff
-             reward: null !== (UU = this.queued.shift()) && void 0 !== UU ? UU : null
+             reward: null !== (ss = this.queued.shift()) && void 0 !== ss ? ss : null
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L76)

```diff
-         this.view = UU, aU.h.ao(gU, UU)
+         this.view = ss, Bs.k.EE(Gs, ss)
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L80)

```diff
-   42755: (UU, uU, FU) => {
+   42716: (ss, ds, xs) => {
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L84)

```diff
-     var tU = FU(55);
+     var fs = xs(66);
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L88-L91` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L88-L91) · [Before (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L88-L91)

```diff
-     var nU = FU(2056),
-       NU = FU(4228),
-       dU = FU(3919),
-       AU = FU(42762);
+     var Xs = xs(2009),
+       rs = xs(4154),
+       Es = xs(3872),
+       qs = xs(42721);
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L99) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L99)

```diff
-           !UU || uU || WU || "loading" === oU || (uU = !0, (0, nU.h)({
+           !ss || ds || Ks || "loading" === Ns || (ds = !0, (0, Xs.f)({
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L108)

```diff
-           FU.e(182).then((() => FU(56819))).then((UU => {
+           xs.e(182).then((() => xs(56663))).then((ss => {
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L112)

```diff
-             WU || (LU = (0, dU.O)((0, tU.createElement)(uU, {
+             Ks || (Vs = (0, Es.P)((0, fs.createElement)(ds, {
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L116)

```diff
-             WU || (oU = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, NU.f)(UU) ? " (chunk load failed)" : ""), UU))
+             Ks || (Ns = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, rs.g)(ss) ? " (chunk load failed)" : ""), ss))
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L129)

```diff
-   42766: (UU, uU, FU) => {
+   42723: (ss, ds, xs) => {
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L131)

```diff
-       c: () => gU,
+       b: () => Gs,
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L133-L134` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L133-L134) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L133-L134)

```diff
-       j: () => nU,
-       n: () => pU
+       i: () => Xs,
+       j: () => Ys
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L201)

```diff
-       text: `A free ${aU} is waiting for you`,
+       text: `A free ${Bs} is waiting for you`,
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L205` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L205) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L205)

```diff
-       text: `Here's your ${aU}`,
+       text: `Here's your ${Bs}`,
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L212) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L212)

```diff
-     tU.flatMap((UU => [...gU[UU].steps.map((uU => `${UU}:${uU.key}`)), `${UU}:done`]))
+     fs.flatMap((ss => [...Gs[ss].steps.map((ds => `${ss}:${ds.key}`)), `${ss}:done`]))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-eeb3b53be8699263a5de364c41917d293c0e1d0df56dbd5d17bae99777c2e34d)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-eeb3b53be8699263a5de364c41917d293c0e1d0df56dbd5d17bae99777c2e34dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-eeb3b53be8699263a5de364c41917d293c0e1d0df56dbd5d17bae99777c2e34d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js#L4)

```diff
-   42774: (UU, uU, FU) => {
+   42725: (ss, ds, xs) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L4)

```diff
-   40196: (UU, uU, FU) => {
+   40066: (ss, ds, xs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L6-L9` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L6-L9) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L6-L9)

```diff
-       e: () => PU,
-       g: () => sU,
-       j: () => GU,
-       l: () => xU
+       b: () => Ss,
+       d: () => es,
+       h: () => Rs,
+       k: () => Ls
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L11)

```diff
-     var tU = FU(1331),
+     var fs = xs(1311),
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L13-L26` → after: `L13-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L13-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L13-L26) · [Before (L13-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L13-L26)

```diff
-       gU = FU(55),
-       pU = FU(76),
-       nU = FU(1688),
-       NU = FU(1796),
-       dU = FU(1679),
-       AU = FU(1530),
-       oU = FU(1424),
-       WU = FU(40200),
-       KU = FU(1548);
- 
-     function xU(UU) {
-       const [uU, FU] = (0, gU.useState)((() => (0, WU.m)(UU)));
-       return (0, gU.useEffect)((() => (FU((0, WU.m)(UU)), (0, WU.A)((() => {
-         FU((0, WU.m)(UU))
+       Gs = xs(66),
+       Ys = xs(88),
+       Xs = xs(1651),
+       rs = xs(1774),
+       Es = xs(1646),
+       qs = xs(1501),
+       Ns = xs(1418),
+       Ks = xs(40070),
+       ws = xs(1518);
+ 
+     function Ls(ss) {
+       const [ds, xs] = (0, Gs.useState)((() => (0, Ks.g)(ss)));
+       return (0, Gs.useEffect)((() => (xs((0, Ks.g)(ss)), (0, Ks.D)((() => {
+         xs((0, Ks.g)(ss))
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L45)

```diff
-       const FU = (0, WU.n)(UU),
+       const xs = (0, Ks.i)(ss),
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L47)

```diff
-       return !FU.slice(tU + 1).some((uU => (0, WU.q)(UU, uU)))
+       return !xs.slice(fs + 1).some((ds => (0, Ks.s)(ss, ds)))
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L59)

```diff
-         oU = pU ? tU : FU;
+         Ns = Ys ? fs : xs;
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L62)

```diff
-         null === nU || void 0 === nU || nU(), (0, WU.o)(aU, gU)
+         null === Xs || void 0 === Xs || Xs(), (0, Ks.l)(Bs, Gs)
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L64-L65` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L64-L65) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L64-L65)

```diff
-         (0, WU.k)(aU)
-       }), (0, AU.v)("popup", null !== oU && void 0 !== oU ? oU : FU, KU, uU && null !== oU, null, NU ? void 0 : "controller:menusSkipTutorial")
+         (0, Ks.f)(Bs)
+       }), (0, qs.s)("popup", null !== Ns && void 0 !== Ns ? Ns : xs, ws, ds && null !== Ns, null, rs ? void 0 : "controller:menusSkipTutorial")
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L78)

```diff
-       } = (0, oU.C)(), nU = bU(uU, FU);
+       } = (0, Ns.I)(), Xs = is(ds, xs);
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L85)

```diff
-           children: [(0, WU.p)(uU, FU) && (0, KU.jsx)(NU.j, {
+           children: [(0, Ks.p)(ds, xs) && (0, ws.jsx)(rs.g, {
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L88)

```diff
-               null === gU || void 0 === gU || gU(), (0, WU.o)(uU, FU)
+               null === Gs || void 0 === Gs || Gs(), (0, Ks.l)(ds, xs)
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L91)

```diff
-           }), !aU && (0, KU.jsx)(NU.f, {
+           }), !Bs && (0, ws.jsx)(rs.e, {
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L94)

```diff
-               (0, WU.d)(FU)
+               (0, Ks.c)(xs)
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L98)

```diff
-           }), !nU && (0, KU.jsx)(NU.j, {
+           }), !Xs && (0, ws.jsx)(rs.g, {
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L101)

```diff
-               (0, WU.k)(uU)
+               (0, Ks.f)(ds)
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L172)

```diff
-       } = (0, nU.c)({
+       } = (0, Xs.b)({
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L232)

```diff
-       }), (0, dU.h)())
+       }), (0, Es.g)())
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L273)

```diff
-       }), (0, dU.h)()) : null
+       }), (0, Es.g)()) : null
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L276)

```diff
-   41883: (UU, uU, FU) => {
+   41824: (ss, ds, xs) => {
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L282-L283` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L282-L283) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L282-L283)

```diff
-         this.ao = UU, this.beforeOpen = uU, this.afterClose = FU, this.open = !1, this.Rx = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
-           this.isEnabled() && !this.Rx && (this.open = !0, this.beforeOpen(this), this.emit())
+         this.EE = ss, this.beforeOpen = ds, this.afterClose = xs, this.open = !1, this.UK = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
+           this.isEnabled() && !this.UK && (this.open = !0, this.beforeOpen(this), this.emit())
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L301` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L301) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L301)

```diff
-         this.open = !1, this.emit(), this.Rx = !0
+         this.open = !1, this.emit(), this.UK = !0
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L307` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L307) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L307)

```diff
-         this.Rx || (this.snapshot = this.buildSnapshot(), this.ao(this.snapshot))
+         this.UK || (this.snapshot = this.buildSnapshot(), this.EE(this.snapshot))
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L311)

```diff
-   40200: (UU, uU, FU) => {
+   40070: (ss, ds, xs) => {
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L313` → after: `L313-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L313-L315) · [Before (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L313)

```diff
-       A: () => kU,
+       B: () => zs,
+       C: () => Zs,
+       D: () => as,
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L317-L320` → after: `L321-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L321-L322) · [Before (L317-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L317-L320)

```diff
-       k: () => ZU,
-       m: () => EU,
-       n: () => sU,
-       o: () => SU,
+       i: () => es,
+       l: () => Ts,
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L322-L323` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L324) · [Before (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L322-L323)

```diff
-       q: () => hU,
-       r: () => QU,
+       s: () => bs,
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L325-L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L326) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L325-L326)

```diff
-       v: () => IU,
-       y: () => jU
+       x: () => As
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L328` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L328) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L328)

```diff
-     var tU = FU(34);
+     var fs = xs(31);
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L363` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L363) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L363)

```diff
-         const UU = tU.g.getItem(dU);
+         const ss = fs.i.getItem(Es);
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L370` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L370) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L370)

```diff
-           ..."object" === typeof UU && null !== UU ? UU : {}
+           ..."object" === typeof ss && null !== ss ? ss : {}
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L381-L385` → after: `L381-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L381-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L381-L385) · [Before (L381-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L381-L385)

```diff
-       }, tU.g.setItem(dU, WU))
-     }
- 
-     function sU(UU) {
-       return "docsOverview" === UU ? gU : "aiHelperOverview" === UU ? pU : KU ? aU[KU] : []
+       }, fs.i.setItem(Es, Ks))
+     }
+ 
+     function es(ss) {
+       return "docsOverview" === ss ? Gs : "aiHelperOverview" === ss ? Ys : ws ? Bs[ws] : []
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L399` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L399) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L399)

```diff
-           return eU ? eU.name === UU : "welcome" === UU
+           return Fs ? Fs.name === ss : "welcome" === ss
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L408) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L408)

```diff
-       return null !== (uU = sU(UU).find((uU => hU(UU, uU)))) && void 0 !== uU ? uU : null
+       return null !== (ds = es(ss).find((ds => bs(ss, ds)))) && void 0 !== ds ? ds : null
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L460)

```diff
-       const FU = uU ? UU : KU === UU ? null : KU;
+       const xs = ds ? ss : ws === ss ? null : ws;
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L468` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L468) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L468)

```diff
-     function kU(UU) {
+     function as(ss) {
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L474` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L474) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L474)

```diff
-   41909: UU => {
+   41854: ss => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1ecb862d068eab8e0623e405216239fed956e0342ef06cf37286c14a82e62819)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1ecb862d068eab8e0623e405216239fed956e0342ef06cf37286c14a82e62819R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1ecb862d068eab8e0623e405216239fed956e0342ef06cf37286c14a82e62819) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-cooking-cookingClient.js#L4)

```diff
-   42908: (UU, uU, FU) => {
+   42848: (ss, ds, xs) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-adda92567445c3b15ddea338f159d025976957a58e919b05512cd360a9bcccf3)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-adda92567445c3b15ddea338f159d025976957a58e919b05512cd360a9bcccf3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-adda92567445c3b15ddea338f159d025976957a58e919b05512cd360a9bcccf3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-defusal-defusalClient.js#L4)

```diff
-   42916: (UU, uU, FU) => {
+   42851: (ss, ds, xs) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (123 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L4)

```diff
-   39947: (UU, uU, FU) => {
+   39810: (ss, ds, xs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L6-L7)

```diff
-       d: () => eU,
-       g: () => bU,
+       e: () => Fs,
+       h: () => is,
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L11-L18` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L11-L18) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L11-L18)

```diff
-     var tU = FU(36733),
-       aU = FU(3919),
-       gU = FU(3925),
-       pU = FU(10709),
-       nU = FU(1789),
-       NU = FU(55),
-       dU = FU(76),
-       AU = FU(1548);
+     var fs = xs(36659),
+       Bs = xs(3872),
+       Gs = xs(3875),
+       Ys = xs(10785),
+       Xs = xs(1765),
+       rs = xs(66),
+       Es = xs(88),
+       qs = xs(1518);
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L22-L23` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L22-L23) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L22-L23)

```diff
-       return (0, nU.h)(aU.h, (0, aU.B)()), (0, AU.jsx)(AU.Fragment, {
-         children: null === (UU = (0, aU.B)()) || void 0 === UU ? void 0 : UU.content
+       return (0, Xs.f)(Bs.i, (0, Bs.A)()), (0, qs.jsx)(qs.Fragment, {
+         children: null === (ss = (0, Bs.A)()) || void 0 === ss ? void 0 : ss.content
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L32-L33` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L32-L33) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L32-L33)

```diff
-       (0, nU.h)(aU.h, (0, aU.B)());
-       const dU = null === (uU = (0, aU.B)()) || void 0 === uU ? void 0 : uU.menu;
+       (0, Xs.f)(Bs.i, (0, Bs.A)());
+       const Es = null === (ds = (0, Bs.A)()) || void 0 === ds ? void 0 : ds.menu;
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L36-L37)

```diff
-         FU || (null === dU || void 0 === dU || null === (UU = dU.onClose) || void 0 === UU || UU.call(dU), (0, gU.n)())
-       }), [FU, dU]), (0, NU.useEffect)((() => FU ? (0, pU.h)(gU.t, gU.f) : void 0), [FU]), (0, AU.jsx)(tU.e, {
+         xs || (null === Es || void 0 === Es || null === (ss = Es.onClose) || void 0 === ss || ss.call(Es), (0, Gs.r)())
+       }), [xs, Es]), (0, rs.useEffect)((() => xs ? (0, Ys.i)(Gs.A, Gs.f) : void 0), [xs]), (0, qs.jsx)(fs.e, {
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L63)

```diff
-         id: `clientGameHud-${uU}`,
+         id: `clientGameHud-${ds}`,
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L77)

```diff
-         return null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null
+         return null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L82)

```diff
-           aU(null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null)
+           Bs(null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null)
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L90)

```diff
-   36733: (UU, uU, FU) => {
+   36659: (ss, ds, xs) => {
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L94-L95` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L94-L95) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L94-L95)

```diff
-     var tU = FU(6046),
-       aU = FU(6053);
+     var fs = xs(5946),
+       Bs = xs(5948);
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L106)

```diff
-       return (0, aU.d)(!0, FU, gU, NU), (0, tU.b)(nU, FU), FU || pU ? uU : null
+       return (0, Bs.c)(!0, xs, Gs, rs), (0, fs.d)(Xs, xs), xs || Ys ? ds : null
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L109) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L109)

```diff
-   36932: (UU, uU, FU) => {
+   36875: (ss, ds, xs) => {
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L111-L115` → after: `L111-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L111-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L111-L115) · [Before (L111-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L111-L115)

```diff
-       b: () => nU,
-       e: () => NU,
-       f: () => dU,
-       j: () => AU,
-       l: () => xU
+       c: () => Xs,
+       g: () => rs,
+       k: () => Es,
+       o: () => qs,
+       s: () => Ls
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L117-L120` → after: `L117-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L117-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L117-L120) · [Before (L117-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L117-L120)

```diff
-     var tU = FU(55),
-       aU = FU(5075),
-       gU = FU(4003),
-       pU = FU(25);
+     var fs = xs(66),
+       Bs = xs(4986),
+       Gs = xs(3953),
+       Ys = xs(19);
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L126` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L126) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L126)

```diff
-       const [uU] = (0, aU.c)(), [FU, gU] = (0, tU.useState)(!1);
+       const [ds] = (0, Bs.b)(), [xs, Gs] = (0, fs.useState)(!1);
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L129-L130` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L129-L130) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L129-L130)

```diff
-         const uU = document.querySelector(`.${NU}`),
-           FU = document.querySelector(`.${dU}`),
+         const ds = document.querySelector(`.${rs}`),
+           xs = document.querySelector(`.${Es}`),
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L146)

```diff
-     const oU = `.InGameUi .${NU}`,
+     const Ns = `.InGameUi .${rs}`,
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L177-L178` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L177-L178) · [Before (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L177-L178)

```diff
-             eU = Math.max(null !== (gU = null === LU || void 0 === LU ? void 0 : LU.getBoundingClientRect().bottom) && void 0 !== gU ? gU : 0, ...xU.map((UU => UU.getBoundingClientRect().bottom))),
-             bU = null !== (pU = null === uU || void 0 === uU || null === (dU = uU.offsetParent) || void 0 === dU ? void 0 : dU.getBoundingClientRect().top) && void 0 !== pU ? pU : 0;
+             Fs = Math.max(null !== (Gs = null === Vs || void 0 === Vs ? void 0 : Vs.getBoundingClientRect().bottom) && void 0 !== Gs ? Gs : 0, ...Ls.map((ss => ss.getBoundingClientRect().bottom))),
+             is = null !== (Ys = null === ds || void 0 === ds || null === (Es = ds.offsetParent) || void 0 === Es ? void 0 : Es.getBoundingClientRect().top) && void 0 !== Ys ? Ys : 0;
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L183) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L183)

```diff
-         const xU = (0, pU.j)(gU.e, dU);
+         const Ls = (0, Ys.m)(Gs.e, Es);
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L190) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L190)

```diff
-   39982: (UU, uU, FU) => {
+   39838: (ss, ds, xs) => {
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L193-L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L194) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L193-L194)

```diff
-       g: () => aU,
-       j: () => gU
+       f: () => Gs
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L196` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L196) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L196)

```diff
-     var tU = FU(55);
+     var fs = xs(66);
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L207` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L207) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L207)

```diff
-       return `${Math.floor(UU/60)}:${String(UU%60).padStart(2,"0")}`
+       return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L216) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L216)

```diff
-           FU((uU => (null === uU || void 0 === uU ? void 0 : uU.endsAt) === UU && uU.value === tU ? uU : {
+           xs((ds => (null === ds || void 0 === ds ? void 0 : ds.endsAt) === ss && ds.value === fs ? ds : {
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L235)

```diff
-   40031: (UU, uU, FU) => {
+   39872: (ss, ds, xs) => {
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L264)

```diff
-   10709: (UU, uU, FU) => {
+   10785: (ss, ds, xs) => {
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L266-L267` → after: `L266-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L266-L267) · [Before (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L266-L267)

```diff
-       d: () => gU,
-       h: () => aU
+       e: () => Gs,
+       i: () => Bs
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L284` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L284) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L284)

```diff
-   41887: (UU, uU, FU) => {
+   41827: (ss, ds, xs) => {
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L290)

```diff
-       } = FU, pU = null !== (tU = UU.text) && void 0 !== tU ? tU : UU, nU = (pU.x / 100 - .5) * aU, NU = (pU.y / 100 - .5) * gU, dU = aU / 2 - uU.x;
+       } = xs, Ys = null !== (fs = ss.text) && void 0 !== fs ? fs : ss, Xs = (Ys.x / 100 - .5) * Bs, rs = (Ys.y / 100 - .5) * Gs, Es = Bs / 2 - ds.x;
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L295` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L295) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L295)

```diff
-       const AU = Math.min(0 === nU ? 1 / 0 : dU / Math.abs(nU), NU > 0 ? (gU / 2 - uU.bottom) / NU : NU < 0 ? (uU.top - gU / 2) / NU : 1 / 0);
+       const qs = Math.min(0 === Xs ? 1 / 0 : Es / Math.abs(Xs), rs > 0 ? (Gs / 2 - ds.bottom) / rs : rs < 0 ? (ds.top - Gs / 2) / rs : 1 / 0);
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L305) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L305)

```diff
-       e: () => tU
+       d: () => fs
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L308) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L308)

```diff
-   42679: (UU, uU, FU) => {
+   42627: (ss, ds, xs) => {
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L310) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L310)

```diff
-       e: () => aU
+       c: () => Bs
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L316` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L316) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L316)

```diff
-       return 0 !== uU && Math.abs(FU - uU) < tU ? uU : FU
+       return 0 !== ds && Math.abs(xs - ds) < fs ? ds : xs
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L319) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L319)

```diff
-   42943: (UU, uU, FU) => {
+   42873: (ss, ds, xs) => {
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L321) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L321)

```diff
-       c: () => NU
+       d: () => rs
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L323-L327` → after: `L323-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L323-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L323-L327) · [Before (L323-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L323-L327)

```diff
-     var tU = FU(40031),
-       aU = FU(1424),
-       gU = FU(1498),
-       pU = FU(41820),
-       nU = FU(41887);
+     var fs = xs(39872),
+       Bs = xs(1418),
+       Gs = xs(1477),
+       Ys = xs(41767),
+       Xs = xs(41827);
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L334` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L334) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L334)

```diff
-         }, this.render = null, this.Rx = !1, this.eC = () => {
+         }, this.render = null, this.UK = !1, this.Qp = () => {
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L339) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L339)

```diff
-         }, window.addEventListener("resize", this.eC), null === (FU = window.visualViewport) || void 0 === FU || FU.addEventListener("resize", this.eC)
+         }, window.addEventListener("resize", this.Qp), null === (xs = window.visualViewport) || void 0 === xs || xs.addEventListener("resize", this.Qp)
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L346` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L346) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L346)

```diff
-           null === (tU = this.markers.get(UU)) || void 0 === tU || tU.stopObserving(), this.markers.delete(UU), uU && !this.Rx ? (this.markers.set(UU, this.mount(uU)), this.refs.set(UU, FU)) : this.refs.delete(UU)
+           null === (fs = this.markers.get(ss)) || void 0 === fs || fs.stopObserving(), this.markers.delete(ss), ds && !this.UK ? (this.markers.set(ss, this.mount(ds)), this.refs.set(ss, xs)) : this.refs.delete(ss)
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L358) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L358)

```diff
-         gU && (gU.target ??= [0, 0, 0], gU.target[0] = uU, gU.target[1] = FU, gU.target[2] = tU, this.place(gU), this.Up(gU, aU && Math.hypot(uU - aU[0], FU - aU[1], tU - aU[2])))
+         Gs && (Gs.target ??= [0, 0, 0], Gs.target[0] = ds, Gs.target[1] = xs, Gs.target[2] = fs, this.place(Gs), this.EB(Gs, Bs && Math.hypot(ds - Bs[0], xs - Bs[1], fs - Bs[2])))
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L366)

```diff
-         this.Rx = !0, window.removeEventListener("resize", this.eC), null === (UU = window.visualViewport) || void 0 === UU || UU.removeEventListener("resize", this.eC);
+         this.UK = !0, window.removeEventListener("resize", this.Qp), null === (ss = window.visualViewport) || void 0 === ss || ss.removeEventListener("resize", this.Qp);
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L383-L384` → after: `L383-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L383-L384) · [Before (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L383-L384)

```diff
-           NU = null !== gU && void 0 !== gU ? gU : uU.projectWorldPosToScreenPos(UU.target),
-           dU = (0, nU.e)({
+           rs = null !== Gs && void 0 !== Gs ? Gs : ds.projectWorldPosToScreenPos(ss.target),
+           Es = (0, Xs.d)({
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L389` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L389) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L389)

```diff
-         (0, pU.e)(UU.root, Math.round(100 * dU.x) / 100, Math.round(100 * dU.y) / 100)
+         (0, Ys.c)(ss.root, Math.round(100 * Es.x) / 100, Math.round(100 * Es.y) / 100)
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L394` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L394) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L394)

```diff
-         (null === UU.metres || (0, tU.e)(uU, UU.metres, UU.metresShownAt)) && (UU.metres = Math.round(uU), UU.metresShownAt = FU, UU.distance.textContent = (0, aU.x)(gU.h.get().getCurrentLanguageCode(), this.distanceKey, {
+         (null === ss.metres || (0, fs.e)(ds, ss.metres, ss.metresShownAt)) && (ss.metres = Math.round(ds), ss.metresShownAt = xs, ss.distance.textContent = (0, Bs.B)(Gs.h.get().getCurrentLanguageCode(), this.distanceKey, {
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L429` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L429) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L429)

```diff
-   42923: (UU, uU, FU) => {
+   42860: (ss, ds, xs) => {
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L434-L440` → after: `L434-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L434-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L434-L440) · [Before (L434-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L434-L440)

```diff
-     var aU = FU(55),
-       gU = FU(3919),
-       pU = FU(42930),
-       nU = FU(40334),
-       NU = FU(39997),
-       dU = FU(2155),
-       AU = FU(25);
+     var Bs = xs(66),
+       Gs = xs(3872),
+       Ys = xs(42866),
+       Xs = xs(40190),
+       rs = xs(39850),
+       Es = xs(2102),
+       qs = xs(19);
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L534` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L534) · [Before (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L534)

```diff
-         for (let pU = 0; pU < 4; pU++) FU.push((aU = pU * uU + .35, gU = (pU + 1) * uU - .35, LU(`M${WU+(tU=6+UU)*Math.cos(aU)} ${WU+tU*Math.sin(aU)} A${tU} ${tU} 0 0 1 ${WU+tU*Math.cos(gU)} ${WU+tU*Math.sin(gU)}`, 2)));
+         for (let Ys = 0; Ys < 4; Ys++) xs.push((Bs = Ys * ds + .35, Gs = (Ys + 1) * ds - .35, Vs(`M${Ks+(fs=6+ss)*Math.cos(Bs)} ${Ks+fs*Math.sin(Bs)} A${fs} ${fs} 0 0 1 ${Ks+fs*Math.cos(Gs)} ${Ks+fs*Math.sin(Gs)}`, 2)));
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L539` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L539) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L539)

```diff
-       marksman: UU => [LU(`M${26-UU/2} ${39+UU/2} L32 33 L${38+UU/2} ${39+UU/2}`, 2), KU(14 - UU, WU, 24 - UU, WU, 1.5), KU(40 + UU, WU, 50 + UU, WU, 1.5), KU(14 - UU, 30, 14 - UU, 34, 1.5), KU(50 + UU, 30, 50 + UU, 34, 1.5)],
+       marksman: ss => [Vs(`M${26-ss/2} ${39+ss/2} L32 33 L${38+ss/2} ${39+ss/2}`, 2), ws(14 - ss, Ks, 24 - ss, Ks, 1.5), ws(40 + ss, Ks, 50 + ss, Ks, 1.5), ws(14 - ss, 30, 14 - ss, 34, 1.5), ws(50 + ss, 30, 50 + ss, 34, 1.5)],
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L548` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L548) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L548)

```diff
-           ]) FU.push(LU(`M${WU+tU*uU} ${WU+aU*(uU-5)} L${WU+tU*uU} ${WU+aU*uU} L${WU+tU*(uU-5)} ${WU+aU*uU}`, 2));
+           ]) xs.push(Vs(`M${Ks+fs*ds} ${Ks+Bs*(ds-5)} L${Ks+fs*ds} ${Ks+Bs*ds} L${Ks+fs*(ds-5)} ${Ks+Bs*ds}`, 2));
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L561-L563` → after: `L561-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L561-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L561-L563) · [Before (L561-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L561-L563)

```diff
-       } = UU, aU = `<${uU}`;
-       for (const [gU, pU] of Object.entries(FU)) aU += ` ${gU}="${pU}"`;
-       return void 0 === tU ? `${aU}/>` : `${aU}>${tU}</${uU}>`
+       } = ss, Bs = `<${ds}`;
+       for (const [Gs, Ys] of Object.entries(xs)) Bs += ` ${Gs}="${Ys}"`;
+       return void 0 === fs ? `${Bs}/>` : `${Bs}>${fs}</${ds}>`
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L571` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L571) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L571)

```diff
-         }, this.tokens = [AU.h.subscribe("aimingOverlay", (UU => {
+         }, this.tokens = [qs.k.subscribe("aimingOverlay", (ss => {
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L573` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L573) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L573)

```diff
-         })), AU.h.subscribe("mouseState", (UU => {
+         })), qs.k.subscribe("mouseState", (ss => {
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L588` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L588) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L588)

```diff
-         } = this, gU = aU.isAlive(this.localPlayerId) && null !== (FU = null === (tU = aU.kaU(this.localPlayerId)) || void 0 === tU ? void 0 : tU.name) && void 0 !== FU ? FU : null, pU = (nU = gU) && oU[nU] || null;
+         } = this, Gs = Bs.isAlive(this.localPlayerId) && null !== (xs = null === (fs = Bs.dBs(this.localPlayerId)) || void 0 === fs ? void 0 : fs.name) && void 0 !== xs ? xs : null, Ys = (Xs = Gs) && Ns[Xs] || null;
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L598` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L598) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L598)

```diff
-           KU = null !== NU && void 0 !== NU ? NU : 0;
+           ws = null !== rs && void 0 !== rs ? rs : 0;
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L604` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L604) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L604)

```diff
-         for (const UU of this.tokens) AU.h.unsubscribe(UU);
+         for (const ss of this.tokens) qs.k.unsubscribe(ss);
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L610-L611` → after: `L610-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L610-L611) · [Before (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L610-L611)

```diff
-           return `<svg viewBox="0 0 64 64">${qU[UU](uU).map(CU).join("")}</svg>`
-         }(UU, uU), this.shapes = Array.from(null !== (FU = null === (tU = this.element.firstElementChild) || void 0 === tU ? void 0 : tU.children) && void 0 !== FU ? FU : [])) : uU !== this.drawnGap && (this.drawnGap = uU, function(UU, uU, FU) {
+           return `<svg viewBox="0 0 64 64">${Os[ss](ds).map(ps).join("")}</svg>`
+         }(ss, ds), this.shapes = Array.from(null !== (xs = null === (fs = this.element.firstElementChild) || void 0 === fs ? void 0 : fs.children) && void 0 !== xs ? xs : [])) : ds !== this.drawnGap && (this.drawnGap = ds, function(ss, ds, xs) {
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L625` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L625) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L625)

```diff
-         const FU = UU * nU.k / 2;
+         const xs = ss * Xs.l / 2;
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L629` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L629) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L629)

```diff
-         const uU = 2 + ((0, NU.i)(UU) - 1) * this.gapPerVh;
+         const ds = 2 + ((0, rs.f)(ss) - 1) * this.gapPerVh;
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L636` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L636) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L636)

```diff
-     var iU = FU(1331),
+     var gs = xs(1311),
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L638-L644` → after: `L638-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L638-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L638-L644) · [Before (L638-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L638-L644)

```diff
-       GU = FU(39947),
-       PU = FU(36932),
-       hU = FU(1424),
-       EU = FU(1789),
-       yU = FU(39982),
-       cU = FU(42934),
-       zU = FU(42679);
+       Rs = xs(39810),
+       Ss = xs(36875),
+       bs = xs(1418),
+       Ws = xs(1765),
+       cs = xs(39838),
+       Hs = xs(42871),
+       vs = xs(42627);
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L661` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L661) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L661)

```diff
-         this.wire = UU, AU.h.ao(JU, UU, !0)
+         this.wire = ss, qs.k.EE(Us, ss, !0)
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L664` → after: `L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L664) · [Before (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L664)

```diff
-         const uU = "scoreboard" === UU[0] ? (0, zU.e)(UU[5], this.scoreboard.endsAt) : 0;
+         const ds = "scoreboard" === ss[0] ? (0, vs.c)(ss[5], this.scoreboard.endsAt) : 0;
```

#### 65. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L668` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L668) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L668)

```diff
-         }, AU.h.ao(SU, this.scoreboard, !0)
+         }, qs.k.EE(Ts, this.scoreboard, !0)
```

#### 66. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L671` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L671) · [Before (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L671)

```diff
-     var jU = FU(1548);
+     var Zs = xs(1518);
```

#### 67. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L684) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L684)

```diff
-         className: sU()(uU, `Owner-${aU||"None"}`, `Leader-${pU||"None"}`, {
+         className: es()(ds, `Owner-${Bs||"None"}`, `Leader-${Ys||"None"}`, {
```

#### 68. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L694) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L694)

```diff
-             width: `${gU}%`
+             width: `${Gs}%`
```

#### 69. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L706` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L706) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L706)

```diff
-         } = (0, hU.C)();
+         } = (0, bs.I)();
```

#### 70. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L720` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L720) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L720)

```diff
-                   className: sU()("FrontlinePointMarkerHomeTurf", `Team-${aU}`),
+                   className: es()("FrontlinePointMarkerHomeTurf", `Team-${Bs}`),
```

#### 71. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L732` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L732) · [Before (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L732)

```diff
-       kU = {
+       as = {
```

#### 72. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L753-L754` → after: `L753-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L753-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L753-L754) · [Before (L753-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L753-L754)

```diff
-       const gU = (0, EU.h)(JU, uU.getWire()),
-         pU = (0, EU.h)(SU, uU.getScoreboard());
+       const Gs = (0, Ws.f)(Us, ds.getWire()),
+         Ys = (0, Ws.f)(Ts, ds.getScoreboard());
```

#### 73. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L766` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L766) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L766)

```diff
-         }), (0, jU.jsx)(GU.g, {
+         }), (0, Zs.jsx)(Rs.h, {
```

#### 74. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L779` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L779) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L779)

```diff
-         } = (0, hU.C)();
+         } = (0, bs.I)();
```

#### 75. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L783` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L783) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L783)

```diff
-             className: sU()("FrontlinePlate", `Status-${tU}`, `Leader-${gU||"None"}`),
+             className: es()("FrontlinePlate", `Status-${fs}`, `Leader-${Gs||"None"}`),
```

#### 76. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L800` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L800) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L800)

```diff
-                   children: FU(kU[tU])
+                   children: xs(as[fs])
```

#### 77. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L817` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L817) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L817)

```diff
-             className: sU()("FrontlinePlate", "FrontlineAlert", `Tone-${aU}`),
+             className: es()("FrontlinePlate", "FrontlineAlert", `Tone-${Bs}`),
```

#### 78. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L835` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L835) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L835)

```diff
-         } = (0, hU.C)(), tU = (0, aU.useRef)(null), gU = function(UU, uU) {
+         } = (0, bs.I)(), fs = (0, Bs.useRef)(null), Gs = function(ss, ds) {
```

#### 79. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L840-L841` → after: `L840-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L840-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L840-L841) · [Before (L840-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L840-L841)

```diff
-             const FU = document.querySelector(`.${PU.e}`),
-               aU = document.querySelector(`.${PU.f}`),
+             const xs = document.querySelector(`.${Ss.g}`),
+               Bs = document.querySelector(`.${Ss.k}`),
```

#### 80. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L846` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L846) · [Before (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L846)

```diff
-                   nU = uU.getBoundingClientRect().width - 2 * (null !== (UU = null === gU || void 0 === gU ? void 0 : gU.getBoundingClientRect().width) && void 0 !== UU ? UU : 0),
+                   Xs = ds.getBoundingClientRect().width - 2 * (null !== (ss = null === Gs || void 0 === Gs ? void 0 : Gs.getBoundingClientRect().width) && void 0 !== ss ? ss : 0),
```

#### 81. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L850) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L850)

```diff
-                   WU = Math.min(NU - AU, oU - NU) - PU.b - nU / 2,
+                   Ks = Math.min(rs - qs, Ns - rs) - Ss.c - Xs / 2,
```

#### 82. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L852-L853` → after: `L852-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L852-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L852-L853) · [Before (L852-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L852-L853)

```diff
-                   xU = KU ? (window.innerWidth - nU) / 2 - PU.b : WU;
-                 uU.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(xU,14*pU)))}px`), tU(KU)
+                   Ls = ws ? (window.innerWidth - Xs) / 2 - Ss.c : Ks;
+                 ds.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Ls,14*Ys)))}px`), fs(ws)
```

#### 83. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L912` → after: `L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L912) · [Before (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L912)

```diff
-       } = (0, hU.C)(), pU = String(FU).padStart(3, "0"), nU = pU.search(/[1-9]/), NU = -1 === nU ? pU : pU.slice(0, nU), dU = Math.min(20, Math.floor(FU / tU * 20));
+       } = (0, bs.I)(), Ys = String(xs).padStart(3, "0"), Xs = Ys.search(/[1-9]/), rs = -1 === Xs ? Ys : Ys.slice(0, Xs), Es = Math.min(20, Math.floor(xs / fs * 20));
```

#### 84. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L914` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L914) · [Before (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L914)

```diff
-         className: sU()("FrontlineTeamScore", aU, `Team-${uU}`),
+         className: es()("FrontlineTeamScore", Bs, `Team-${ds}`),
```

#### 85. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L955` → after: `L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L955) · [Before (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L955)

```diff
-       const FU = (0, yU.j)(uU);
+       const xs = (0, cs.f)(ds);
```

#### 86. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L960` → after: `L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L960) · [Before (L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L960)

```diff
-         children: (0, yU.d)(FU)
+         children: (0, cs.b)(xs)
```

#### 87. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L973` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L973) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L973)

```diff
-     var HU = FU(42943);
+     var Ms = xs(42873);
```

#### 88. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L976` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L976) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L976)

```diff
-         this.hud = UU, this.points = new HU.c({
+         this.hud = ss, this.points = new Ms.d({
```

#### 89. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L988-L989` → after: `L988-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L988-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L988-L989) · [Before (L988-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L988-L989)

```diff
-     var wU = FU(8114),
-       YU = FU(4228);
+     var hs = xs(8192),
+       Ds = xs(4154);
```

#### 90. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1008` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1008) · [Before (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1008)

```diff
-         }, AU.h.ao(VU, this.view, !0)
+         }, qs.k.EE(sj, this.view, !0)
```

#### 91. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1011-L1012` → after: `L1011-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1011-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1011-L1012) · [Before (L1011-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1011-L1012)

```diff
-     var Uu = FU(3589);
-     const uu = (0, aU.lazy)((() => (0, YU.b)(Promise.all([FU.e(294), FU.e(247)]).then((() => FU(56825))), (UU => UU.FrontlineMvpLineup)))),
+     var dj = xs(3574);
+     const xj = (0, Bs.lazy)((() => (0, Ds.c)(Promise.all([xs.e(294), xs.e(247)]).then((() => xs(56667))), (ss => ss.FrontlineMvpLineup)))),
```

#### 92. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1026-L1027` → after: `L1026-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1026-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1026-L1027) · [Before (L1026-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1026-L1027)

```diff
-       const FU = (0, EU.h)(VU, uU.getView()),
-         tU = (0, yU.g)(FU.endsAt);
+       const xs = (0, Ws.f)(sj, ds.getView()),
+         fs = (0, cs.d)(xs.endsAt);
```

#### 93. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1040-L1041` → after: `L1040-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1040-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1040-L1041) · [Before (L1040-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1040-L1041)

```diff
-       } = (0, hU.C)();
-       (0, aU.useEffect)((() => (0, Uu.g)()), []);
+       } = (0, bs.I)();
+       (0, Bs.useEffect)((() => (0, dj.c)()), []);
```

#### 94. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1055` → after: `L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1055) · [Before (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1055)

```diff
-         className: sU()("FrontlineRoundEnd", `Result-${pU}`),
+         className: es()("FrontlineRoundEnd", `Result-${Ys}`),
```

#### 95. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1124-L1125` → after: `L1124-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1124-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1124-L1125) · [Before (L1124-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1124-L1125)

```diff
-       } = (0, hU.C)(), [aU, gU, pU, nU, NU] = uU, [dU, AU] = tU(function(UU, uU) {
-         return 1 === uU && "damage" !== UU ? `frontlineRoundEnd:${UU}One` : `frontlineRoundEnd:${UU}`
+       } = (0, bs.I)(), [Bs, Gs, Ys, Xs, rs] = ds, [Es, qs] = fs(function(ss, ds) {
+         return 1 === ds && "damage" !== ss ? `frontlineRoundEnd:${ss}One` : `frontlineRoundEnd:${ss}`
```

#### 96. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1131` → after: `L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1131) · [Before (L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1131)

```diff
-         className: sU()("FrontlineMvpCard", `Place-${FU+1}`, `Team-${gU}`),
+         className: es()("FrontlineMvpCard", `Place-${xs+1}`, `Team-${Gs}`),
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1133` → after: `L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1133) · [Before (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1133)

```diff
-           "--revealMs": `${Fu[FU]}ms`
+           "--revealMs": `${fj[xs]}ms`
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1169` → after: `L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1169) · [Before (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1169)

```diff
-         null === (UU = oU) || void 0 === UU || UU.QG(!FU), null === (uU = WU) || void 0 === uU || uU.QG(!tU)
+         null === (ss = Ns) || void 0 === ss || ss.dW(!xs), null === (ds = Ks) || void 0 === ds || ds.dW(!fs)
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1173` → after: `L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1173) · [Before (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1173)

```diff
-           AU = UU, oU = new vU(UU, nU), WU = new pU.d(UU, nU), KU = new mU(NU), eU(), xU = (0, gU.O)((0, aU.createElement)(aU.Fragment, null, (0, aU.createElement)(MU, {
+           qs = ss, Ns = new us(ss, Xs), Ks = new Ys.b(ss, Xs), ws = new ts(rs), Fs(), Ls = (0, Gs.P)((0, Bs.createElement)(Bs.Fragment, null, (0, Bs.createElement)(os, {
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1188` → after: `L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1188) · [Before (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1188)

```diff
-           null === (FU = oU) || void 0 === FU || FU.frame(UU, uU.tanHalfFovY), null === (tU = WU) || void 0 === tU || tU.frame(uU.cameraHeading), null === (aU = KU) || void 0 === aU || aU.frame(uU, null !== (gU = null === (pU = AU) || void 0 === pU ? void 0 : pU.getPositionView(n … [truncated]
+           null === (xs = Ns) || void 0 === xs || xs.frame(ss, ds.tanHalfFovY), null === (fs = Ks) || void 0 === fs || fs.frame(ds.cameraHeading), null === (Bs = ws) || void 0 === Bs || Bs.frame(ds, null !== (Gs = null === (Ys = qs) || void 0 === Ys ? void 0 : Ys.getPositionView(X … [truncated]
```

#### 101. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1191` → after: `L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1191) · [Before (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1191)

```diff
-           "frontlineHud" === UU ? NU.ro(uU) : "frontlineScoreboard" === UU ? NU.receiveScoreboard(uU) : "frontlineRoundEnd" === UU ? dU.ro(uU) : "frontlinePrefs" === UU && (LU = uU, eU())
+           "frontlineHud" === ss ? rs.ZE(ds) : "frontlineScoreboard" === ss ? rs.receiveScoreboard(ds) : "frontlineRoundEnd" === ss ? Es.ZE(ds) : "frontlinePrefs" === ss && (Vs = ds, Fs())
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1196` → after: `L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1196) · [Before (L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1196)

```diff
-   42934: (UU, uU, FU) => {
+   42871: (ss, ds, xs) => {
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1200-L1201` → after: `L1200-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1200-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1200-L1201) · [Before (L1200-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1200-L1201)

```diff
-     var tU = FU(55),
-       aU = FU(1548);
+     var fs = xs(66),
+       Bs = xs(1518);
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1220` → after: `L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1220) · [Before (L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1220)

```diff
-   42930: (UU, uU, FU) => {
+   42866: (ss, ds, xs) => {
```

#### 105. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1222` → after: `L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1222) · [Before (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1222)

```diff
-       d: () => nU
+       b: () => Xs
```

#### 106. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1224` → after: `L1224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1224) · [Before (L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1224)

```diff
-     var tU = FU(25);
+     var fs = xs(19);
```

#### 107. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1239` → after: `L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1239) · [Before (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1239)

```diff
-         }, this.maxHealth = null, this.pu = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = UU => {
+         }, this.maxHealth = null, this.lJ = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = ss => {
```

#### 108. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1241` → after: `L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1241) · [Before (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1241)

```diff
-           this.clearHits(), this.root = UU, this.lowLayer = null !== (uU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".DamageFeedbackLow")) && void 0 !== uU ? uU : null, this.arcLayer = null !== (FU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".Damag … [truncated]
+           this.clearHits(), this.root = ss, this.lowLayer = null !== (ds = null === ss || void 0 === ss ? void 0 : ss.querySelector(".DamageFeedbackLow")) && void 0 !== ds ? ds : null, this.arcLayer = null !== (xs = null === ss || void 0 === ss ? void 0 : ss.querySelector(".Damag … [truncated]
```

#### 109. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1246` → after: `L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1246) · [Before (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1246)

```diff
-         }, this.enabled = pU, this.token = tU.h.subscribe("damagedByOtherPlayer", (UU => {
+         }, this.enabled = Ys, this.token = fs.k.subscribe("damagedByOtherPlayer", (ss => {
```

#### 110. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1249` → after: `L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1249) · [Before (L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1249)

```diff
-             au: FU
+             zJ: xs
```

#### 111. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1262` → after: `L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1262) · [Before (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1262)

```diff
-         tU.h.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(aU)
+         fs.k.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Bs)
```

#### 112. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1275-L1276` → after: `L1275-L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1275-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1275-L1276) · [Before (L1275-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1275-L1276)

```diff
-         if (this.readHealth = UU, this.readShield = uU, this.readMaxHealth = FU, null === UU || void 0 === UU || !FU) return this.lastHealthPool = null, this.maxHealth = null, this.pu = 1, this.dead = !1, void this.drawLow();
-         const tU = UU + (null !== uU && void 0 !== uU ? uU : 0);
+         if (this.readHealth = ss, this.readShield = ds, this.readMaxHealth = xs, null === ss || void 0 === ss || !xs) return this.lastHealthPool = null, this.maxHealth = null, this.lJ = 1, this.dead = !1, void this.drawLow();
+         const fs = ss + (null !== ds && void 0 !== ds ? ds : 0);
```

#### 113. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1288` → after: `L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1288) · [Before (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1288)

```diff
-         this.dead = UU <= 0, this.dead && this.clearHits(), this.lastHealthPool = tU, this.maxHealth = FU, this.pu = UU > 0 ? UU / FU : 1, this.drawLow()
+         this.dead = ss <= 0, this.dead && this.clearHits(), this.lastHealthPool = fs, this.maxHealth = xs, this.lJ = ss > 0 ? ss / xs : 1, this.drawLow()
```

#### 114. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1308-L1311` → after: `L1308-L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1308-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1308-L1311) · [Before (L1308-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1308-L1311)

```diff
-         const UU = dU((gU - this.pu) / .25),
-           uU = dU((pU - this.pu) / .15000000000000002),
-           FU = this.pu < gU;
-         this.lowLayer.classList.toggle("Active", FU), this.lowLayer.classList.toggle("Critical", this.pu < pU), this.lowLayer.style.opacity = String(FU ? .55 + .3 * UU + .15 * uU : 0)
+         const ss = Es((Gs - this.lJ) / .25),
+           ds = Es((Ys - this.lJ) / .15000000000000002),
+           xs = this.lJ < Gs;
+         this.lowLayer.classList.toggle("Active", xs), this.lowLayer.classList.toggle("Critical", this.lJ < Ys), this.lowLayer.style.opacity = String(xs ? .55 + .3 * ss + .15 * ds : 0)
```

#### 115. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1363` → after: `L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1363) · [Before (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1363)

```diff
-         (null === UU.drawnAngle || Math.abs(uU - UU.drawnAngle) > .005) && (UU.drawnAngle = uU, UU.element.style.rotate = `${uU}rad`)
+         (null === ss.drawnAngle || Math.abs(ds - ss.drawnAngle) > .005) && (ss.drawnAngle = ds, ss.element.style.rotate = `${ds}rad`)
```

#### 116. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1368` → after: `L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1368) · [Before (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1368)

```diff
-         let gU = this.flashes.find((uU => null === uU.angle || null === UU ? uU.angle === UU : NU(uU.angle, UU) < .5));
+         let Gs = this.flashes.find((ds => null === ds.angle || null === ss ? ds.angle === ss : rs(ds.angle, ss) < .5));
```

#### 117. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1418` → after: `L1418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1418) · [Before (L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1418)

```diff
-         gU.glow.classList.toggle("Everywhere", null === UU), xU.setProperty("--glowX", `${dU}px`), xU.setProperty("--glowY", `${oU}px`), xU.setProperty("--glowRx", `${WU}px`), xU.setProperty("--glowRy", `${KU}px`), gU.element.style.transformOrigin = `${dU}px ${oU}px`, null === (a … [truncated]
+         Gs.glow.classList.toggle("Everywhere", null === ss), Ls.setProperty("--glowX", `${Es}px`), Ls.setProperty("--glowY", `${Ns}px`), Ls.setProperty("--glowRx", `${Ks}px`), Ls.setProperty("--glowRy", `${ws}px`), Gs.element.style.transformOrigin = `${Es}px ${Ns}px`, null === (B … [truncated]
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1470` → after: `L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1470) · [Before (L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1470)

```diff
-   8114: (UU, uU, FU) => {
+   8192: (ss, ds, xs) => {
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1487` → after: `L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1487) · [Before (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1487)

```diff
-   41820: (UU, uU, FU) => {
+   41767: (ss, ds, xs) => {
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1489-L1490` → after: `L1489-L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1489-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1489-L1490) · [Before (L1489-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1489-L1490)

```diff
-       e: () => pU,
-       i: () => gU
+       c: () => Ys,
+       g: () => Gs
```

#### 121. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1510` → after: `L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1510) · [Before (L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1510)

```diff
-       tU.x === uU && tU.y === FU || (tU.x = uU, tU.y = FU, UU.style.translate = `${uU}vw ${FU}vh`)
+       fs.x === ds && fs.y === xs || (fs.x = ds, fs.y = xs, ss.style.translate = `${ds}vw ${xs}vh`)
```

#### 122. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1513` → after: `L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1513) · [Before (L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1513)

```diff
-   40361: (UU, uU, FU) => {
+   40224: (ss, ds, xs) => {
```

#### 123. `bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js` (Changed code · before: `L1515` → after: `L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bcR1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c3de35264da1d1a247d8599e62154628f8332d423a08d9d6b057d9c3a8e5d6bc) · [After (L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1515) · [Before (L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-frontline-frontlineClient.js#L1515)

```diff
-       c: () => tU
+       e: () => fs
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8024f1096aa3987cffee4f64e94a6d99aaabf2d5e497ff8bb80d97b3f95af2e0)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8024f1096aa3987cffee4f64e94a6d99aaabf2d5e497ff8bb80d97b3f95af2e0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8024f1096aa3987cffee4f64e94a6d99aaabf2d5e497ff8bb80d97b3f95af2e0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js#L4)

```diff
-   42951: (UU, uU, FU) => {
+   42882: (ss, ds, xs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8024f1096aa3987cffee4f64e94a6d99aaabf2d5e497ff8bb80d97b3f95af2e0R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8024f1096aa3987cffee4f64e94a6d99aaabf2d5e497ff8bb80d97b3f95af2e0) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js#L63)

```diff
-             "ballState" === UU ? (NU = null !== (FU = uU.eId) && void 0 !== FU ? FU : null, NU || LU()) : "frozen" === UU ? nU = uU.frozen : "pitchInfo" === UU && (dU = uU.goalZRed, AU = uU.goalZBlue, oU = Math.abs(AU - dU) / 2)
+             "ballState" === ss ? (rs = null !== (xs = ds.eId) && void 0 !== xs ? xs : null, rs || Vs()) : "frozen" === ss ? Xs = ds.frozen : "pitchInfo" === ss && (Es = ds.goalZRed, qs = ds.goalZBlue, Ns = Math.abs(qs - Es) / 2)
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8024f1096aa3987cffee4f64e94a6d99aaabf2d5e497ff8bb80d97b3f95af2e0R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8024f1096aa3987cffee4f64e94a6d99aaabf2d5e497ff8bb80d97b3f95af2e0) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-goalRush-goalRushClient.js#L65)

```diff
-           Bo: UU => {
+           zE: ss => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L4)

```diff
-   36733: (UU, uU, FU) => {
+   36659: (ss, ds, xs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L8-L9)

```diff
-     var tU = FU(6046),
-       aU = FU(6053);
+     var fs = xs(5946),
+       Bs = xs(5948);
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L20-L29` → after: `L20-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L20-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L20-L29) · [Before (L20-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L20-L29)

```diff
-       return (0, aU.d)(!0, FU, gU, NU), (0, tU.b)(nU, FU), FU || pU ? uU : null
-     }
-   },
-   39982: (UU, uU, FU) => {
-     FU.d(uU, {
-       d: () => pU,
-       g: () => aU,
-       j: () => gU
-     });
-     var tU = FU(55);
+       return (0, Bs.c)(!0, xs, Gs, rs), (0, fs.d)(Xs, xs), xs || Ys ? ds : null
+     }
+   },
+   39838: (ss, ds, xs) => {
+     xs.d(ds, {
+       b: () => Ys,
+       d: () => Bs,
+       f: () => Gs
+     });
+     var fs = xs(66);
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L40)

```diff
-       return `${Math.floor(UU/60)}:${String(UU%60).padStart(2,"0")}`
+       return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L49)

```diff
-           FU((uU => (null === uU || void 0 === uU ? void 0 : uU.endsAt) === UU && uU.value === tU ? uU : {
+           xs((ds => (null === ds || void 0 === ds ? void 0 : ds.endsAt) === ss && ds.value === fs ? ds : {
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L68)

```diff
-   40031: (UU, uU, FU) => {
+   39872: (ss, ds, xs) => {
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L97)

```diff
-   41856: (UU, uU, FU) => {
+   41798: (ss, ds, xs) => {
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L101-L105` → after: `L101-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L101-L105) · [Before (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L101-L105)

```diff
-       g: () => nU,
-       j: () => dU,
-       m: () => oU,
-       p: () => WU,
-       t: () => AU
+       h: () => Xs,
+       l: () => Es,
+       n: () => Ns,
+       o: () => Ks,
+       q: () => qs
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L196-L207` → after: `L196-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L196-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L196-L207) · [Before (L196-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L196-L207)

```diff
-   41809: (UU, uU, FU) => {
-     FU.d(uU, {
-       d: () => pU,
-       g: () => nU
-     });
-     var tU = FU(384),
-       aU = FU(36762),
-       gU = FU(5294);
- 
-     function pU(UU) {
-       const uU = (0, gU.c)(UU);
-       return (0, tU.ac)(UU, void 0 === uU ? void 0 : (0, aU.displayNameOf)(uU))
+   41754: (ss, ds, xs) => {
+     xs.d(ds, {
+       d: () => Ys,
+       h: () => Xs
+     });
+     var fs = xs(456),
+       Bs = xs(36692),
+       Gs = xs(5161);
+ 
+     function Ys(ss) {
+       const ds = (0, Gs.b)(ss);
+       return (0, fs.vc)(ss, void 0 === ds ? void 0 : (0, Bs.displayNameOf)(ds))
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L214-L220` → after: `L214-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L214-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L214-L220) · [Before (L214-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L214-L220)

```diff
-   41812: (UU, uU, FU) => {
-     FU.d(uU, {
-       d: () => gU,
-       g: () => nU,
-       i: () => pU
-     });
-     var tU = FU(913);
+   41760: (ss, ds, xs) => {
+     xs.d(ds, {
+       b: () => Gs,
+       d: () => Xs,
+       f: () => Ys
+     });
+     var fs = xs(1201);
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L224-L228` → after: `L224-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L224-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L224-L228) · [Before (L224-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L224-L228)

```diff
-       return (0, tU.d)(aU)
-     }
- 
-     function pU(UU) {
-       return (0, tU.i)(aU, UU)
+       return (0, fs.e)(Bs)
+     }
+ 
+     function Ys(ss) {
+       return (0, fs.h)(Bs, ss)
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L232-L238` → after: `L232-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L232-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L232-L238) · [Before (L232-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L232-L238)

```diff
-       return (0, tU.h)(aU)
-     }
-   },
-   41820: (UU, uU, FU) => {
-     FU.d(uU, {
-       e: () => pU,
-       i: () => gU
+       return (0, fs.g)(Bs)
+     }
+   },
+   41767: (ss, ds, xs) => {
+     xs.d(ds, {
+       c: () => Ys,
+       g: () => Gs
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a4092478f700978aa2c42071810752126e2f1c1b36f7afe47c6d31204f792b06) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-greenville-greenvilleClient.js#L258)

```diff
-       tU.x === uU && tU.y === FU || (tU.x = uU, tU.y = FU, UU.style.translate = `${uU}vw ${FU}vh`)
+       fs.x === ds && fs.y === xs || (fs.x = ds, fs.y = xs, ss.style.translate = `${ds}vw ${xs}vh`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-5a8c989df8faabe35131935ee62de7f3855d599a0234a97ed0477f242244fa4f)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-5a8c989df8faabe35131935ee62de7f3855d599a0234a97ed0477f242244fa4fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-5a8c989df8faabe35131935ee62de7f3855d599a0234a97ed0477f242244fa4f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-hideseek-hideseekClient.js#L4)

```diff
-   42987: (UU, uU, FU) => {
+   42931: (ss, ds, xs) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (64 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L4)

```diff
-   39947: (UU, uU, FU) => {
+   39810: (ss, ds, xs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L6-L7)

```diff
-       d: () => eU,
-       g: () => bU,
+       e: () => Fs,
+       h: () => is,
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L11-L18` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L11-L18) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L11-L18)

```diff
-     var tU = FU(36733),
-       aU = FU(3919),
-       gU = FU(3925),
-       pU = FU(10709),
-       nU = FU(1789),
-       NU = FU(55),
-       dU = FU(76),
-       AU = FU(1548);
+     var fs = xs(36659),
+       Bs = xs(3872),
+       Gs = xs(3875),
+       Ys = xs(10785),
+       Xs = xs(1765),
+       rs = xs(66),
+       Es = xs(88),
+       qs = xs(1518);
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L22-L23` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L22-L23) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L22-L23)

```diff
-       return (0, nU.h)(aU.h, (0, aU.B)()), (0, AU.jsx)(AU.Fragment, {
-         children: null === (UU = (0, aU.B)()) || void 0 === UU ? void 0 : UU.content
+       return (0, Xs.f)(Bs.i, (0, Bs.A)()), (0, qs.jsx)(qs.Fragment, {
+         children: null === (ss = (0, Bs.A)()) || void 0 === ss ? void 0 : ss.content
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L32-L33` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L32-L33) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L32-L33)

```diff
-       (0, nU.h)(aU.h, (0, aU.B)());
-       const dU = null === (uU = (0, aU.B)()) || void 0 === uU ? void 0 : uU.menu;
+       (0, Xs.f)(Bs.i, (0, Bs.A)());
+       const Es = null === (ds = (0, Bs.A)()) || void 0 === ds ? void 0 : ds.menu;
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L36-L37)

```diff
-         FU || (null === dU || void 0 === dU || null === (UU = dU.onClose) || void 0 === UU || UU.call(dU), (0, gU.n)())
-       }), [FU, dU]), (0, NU.useEffect)((() => FU ? (0, pU.h)(gU.t, gU.f) : void 0), [FU]), (0, AU.jsx)(tU.e, {
+         xs || (null === Es || void 0 === Es || null === (ss = Es.onClose) || void 0 === ss || ss.call(Es), (0, Gs.r)())
+       }), [xs, Es]), (0, rs.useEffect)((() => xs ? (0, Ys.i)(Gs.A, Gs.f) : void 0), [xs]), (0, qs.jsx)(fs.e, {
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L63)

```diff
-         id: `clientGameHud-${uU}`,
+         id: `clientGameHud-${ds}`,
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L77)

```diff
-         return null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null
+         return null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L82)

```diff
-           aU(null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null)
+           Bs(null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null)
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L90)

```diff
-   36733: (UU, uU, FU) => {
+   36659: (ss, ds, xs) => {
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L94-L95` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L94-L95) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L94-L95)

```diff
-     var tU = FU(6046),
-       aU = FU(6053);
+     var fs = xs(5946),
+       Bs = xs(5948);
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L106)

```diff
-       return (0, aU.d)(!0, FU, gU, NU), (0, tU.b)(nU, FU), FU || pU ? uU : null
+       return (0, Bs.c)(!0, xs, Gs, rs), (0, fs.d)(Xs, xs), xs || Ys ? ds : null
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L109) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L109)

```diff
-   10709: (UU, uU, FU) => {
+   10785: (ss, ds, xs) => {
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L111-L112` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L111-L112) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L111-L112)

```diff
-       d: () => gU,
-       h: () => aU
+       e: () => Gs,
+       i: () => Bs
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L129)

```diff
-   42995: (UU, uU, FU) => {
+   42934: (ss, ds, xs) => {
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L143-L145` → after: `L143-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L143-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L143-L145) · [Before (L143-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L143-L145)

```diff
-     var aU = FU(55),
-       gU = FU(41375),
-       pU = FU(384);
+     var Bs = xs(66),
+       Gs = xs(41280),
+       Ys = xs(456);
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L149)

```diff
-       return `${"Basic"===uU?"":`${uU} `}${"Simple"===UU?"":`${UU} `}Lucky Block`
+       return `${"Basic"===ds?"":`${ds} `}${"Simple"===ss?"":`${ss} `}Lucky Block`
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L162) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L162)

```diff
-       KU = [...["Red", "Blue", "Green", "Yellow"].map((UU => `${(0,pU.U)(UU)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", oU, ...WU];
+       ws = [...["Red", "Blue", "Green", "Yellow"].map((ss => `${(0,Ys.eb)(ss)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", Ns, ...Ks];
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L167)

```diff
-     var LU = FU(721);
+     var Vs = xs(744);
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L183-L185` → after: `L183-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L183-L185) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L183-L185)

```diff
-       length: LU.p - LU.m
-     }, ((UU, uU) => LU.m + uU)), ...Array.from({
-       length: LU.m
+       length: Vs.q - Vs.o
+     }, ((ss, ds) => Vs.o + ds)), ...Array.from({
+       length: Vs.o
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L195) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L195)

```diff
-         (null === tU || void 0 === tU ? void 0 : tU.name) === UU && (null !== (uU = tU.amount) && void 0 !== uU ? uU : 1) <= 1 && CU(UU) && this.pending.set(FU, UU)
+         (null === fs || void 0 === fs ? void 0 : fs.name) === ss && (null !== (ds = fs.amount) && void 0 !== ds ? ds : 1) <= 1 && ps(ss) && this.pending.set(xs, ss)
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L198) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L198)

```diff
-         uU < LU.m && null === this.inventory.itemAt(uU) && CU(UU) && this.refill(uU, UU)
+         ds < Vs.o && null === this.inventory.itemAt(ds) && ps(ss) && this.refill(ds, ss)
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L211` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L211) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L211)

```diff
-             if (!nU || pU < LU.m && uU !== FU) continue;
+             if (!Xs || Ys < Vs.o && ds !== xs) continue;
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L224-L226` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L224-L226) · [Before (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L224-L226)

```diff
-     var vU = FU(3919),
-       iU = FU(76),
-       sU = FU(1331),
+     var us = xs(3872),
+       gs = xs(88),
+       es = xs(1311),
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L242-L254` → after: `L242-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L242-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L242-L254) · [Before (L242-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L242-L254)

```diff
-     var cU = FU(371),
-       zU = FU(3888),
-       JU = FU(22),
-       SU = FU(4199),
-       ZU = FU(2539),
-       jU = FU(39947),
-       QU = FU(1712);
-     var rU = FU(5079),
-       IU = FU(1548);
-     const kU = {
-       Basic: pU.I.whiteUiText,
-       Rare: pU.I.goldUiText,
-       Super: pU.I.cyanUiText
+     var Hs = xs(447),
+       vs = xs(3847),
+       Us = xs(16),
+       Ts = xs(4126),
+       ys = xs(2492),
+       Zs = xs(39810),
+       Cs = xs(1676);
+     var As = xs(4989),
+       zs = xs(1518);
+     const as = {
+       Basic: Ys.M.whiteUiText,
+       Rare: Ys.M.goldUiText,
+       Super: Ys.M.cyanUiText
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L259) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L259)

```diff
-       const UU = (0, zU.i)("currencyAmounts"),
+       const ss = (0, vs.g)("currencyAmounts"),
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L261` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L261) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L261)

```diff
-       return !uU || uU.hidden ? null : (0, IU.jsx)(jU.g, {
+       return !ds || ds.hidden ? null : (0, zs.jsx)(Zs.h, {
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L275)

```diff
-       } = (0, JU.m)(["openEverythingMenuName"]), dU = (0, SU.b)(), [AU, oU] = (0, aU.useState)(gU), [WU, KU] = (0, aU.useState)(null), [xU, LU] = (0, aU.useState)(0), [eU, bU] = (0, aU.useState)([]), qU = (0, aU.useRef)(gU), CU = (0, aU.useRef)(!1), vU = (0, aU.useRef)(null), sU  … [truncated]
+       } = (0, Us.o)(["openEverythingMenuName"]), Es = (0, Ts.b)(), [qs, Ns] = (0, Bs.useState)(Gs), [Ks, ws] = (0, Bs.useState)(null), [Ls, Vs] = (0, Bs.useState)(0), [Fs, is] = (0, Bs.useState)([]), Os = (0, Bs.useRef)(Gs), ps = (0, Bs.useRef)(!1), us = (0, Bs.useRef)(null), es  … [truncated]
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L279)

```diff
-         const uU = dU || eU.length > 0 || (0, rU.e)() ? 0 : (FU = gU - UU, tU = !CU.current, FU <= 0 || !tU && FU < 40 ? 0 : Math.min(4, Math.ceil(FU / 30)));
+         const ds = Es || Fs.length > 0 || (0, As.c)() ? 0 : (xs = Gs - ss, fs = !ps.current, xs <= 0 || !fs && xs < 40 ? 0 : Math.min(4, Math.ceil(xs / 30)));
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L299) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L299)

```diff
-           const FU = pU.c.clamp((uU - nU) / 600, 0, 1);
+           const xs = Ys.e.clamp((ds - Xs) / 600, 0, 1);
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L308) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L308)

```diff
-           const FU = null !== (uU = nU.find((uU => UU < EU(uU)))) && void 0 !== uU ? uU : "Super";
+           const xs = null !== (ds = Xs.find((ds => ss < Ws(ds)))) && void 0 !== ds ? ds : "Super";
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L311)

```diff
-             progress: pU.c.clamp(UU / EU(FU), 0, 1)
+             progress: Ys.e.clamp(ss / Ws(xs), 0, 1)
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L323` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L323) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L323)

```diff
-               "--luckyTierColour": kU[zU]
+               "--luckyTierColour": as[vs]
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L328` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L328) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L328)

```diff
-                 transform: `scaleX(${hU.progress})`
+                 transform: `scaleX(${bs.progress})`
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L333) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L333)

```diff
-                 animationDelay: `${null!==(uU=null===WU||void 0===WU?void 0:WU.delayMs)&&void 0!==uU?uU:0}ms`
+                 animationDelay: `${null!==(ds=null===Ks||void 0===Ks?void 0:Ks.delayMs)&&void 0!==ds?ds:0}ms`
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L339) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L339)

```diff
-                 animationDelay: `${null!==(tU=null===WU||void 0===WU?void 0:WU.delayMs)&&void 0!==tU?tU:0}ms`
+                 animationDelay: `${null!==(fs=null===Ks||void 0===Ks?void 0:Ks.delayMs)&&void 0!==fs?fs:0}ms`
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L341) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L341)

```diff
-               children: (0, IU.jsx)(ZU.e, {
+               children: (0, zs.jsx)(ys.d, {
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L345) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L345)

```diff
-             }, null !== (FU = null === WU || void 0 === WU ? void 0 : WU.id) && void 0 !== FU ? FU : 0), (0, IU.jsx)("span", {
+             }, null !== (xs = null === Ks || void 0 === Ks ? void 0 : Ks.id) && void 0 !== xs ? xs : 0), (0, zs.jsx)("span", {
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L348` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L348) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L348)

```diff
-             }), zU && (0, IU.jsx)(QU.c, {
+             }), vs && (0, zs.jsx)(Cs.e, {
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L378` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L378) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L378)

```diff
-           transform: `translate(${pU}px, ${nU}px) scale(0.3)`,
+           transform: `translate(${Ys}px, ${Xs}px) scale(0.3)`,
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L381` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L381) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L381)

```diff
-           transform: `translate(${NU}px, ${dU}px) scale(1.3)`,
+           transform: `translate(${rs}px, ${Es}px) scale(1.3)`,
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L385` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L385) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L385)

```diff
-           transform: `translate(${aU.left}px, ${aU.top}px) scale(0.8)`,
+           transform: `translate(${Bs.left}px, ${Bs.top}px) scale(0.8)`,
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L399` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L399) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L399)

```diff
-         children: (0, IU.jsx)(ZU.e, {
+         children: (0, zs.jsx)(ys.d, {
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L405) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L405)

```diff
-     var fU = FU(25);
+     var Qs = xs(19);
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L417` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L417) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L417)

```diff
-       return null !== (uU = OU[UU.split(" ")[0]]) && void 0 !== uU ? uU : "#e07bff"
+       return null !== (ds = Ps[ss.split(" ")[0]]) && void 0 !== ds ? ds : "#e07bff"
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L440` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L440) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L440)

```diff
-         this.ao()
+         this.EE()
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L455` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L455) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L455)

```diff
-         FU && this.ao()
+         xs && this.EE()
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L461-L465` → after: `L461-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L461-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L461-L465) · [Before (L461-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L461-L465)

```diff
-         }, fU.h.ao(lU, this.view)
-       }
-     }
-     var mU = FU(1789),
-       wU = FU(42962);
+         }, Qs.k.EE(ks, this.view)
+       }
+     }
+     var ts = xs(1765),
+       hs = xs(42893);
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L474` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L474) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L474)

```diff
-         tU(null !== (UU = null === (FU = (0, wU.e)(uU.slot)) || void 0 === FU ? void 0 : FU.getBoundingClientRect()) && void 0 !== UU ? UU : null)
+         fs(null !== (ss = null === (xs = (0, hs.c)(ds.slot)) || void 0 === xs ? void 0 : xs.getBoundingClientRect()) && void 0 !== ss ? ss : null)
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L500` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L500) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L500)

```diff
-           const pU = null !== (aU = null !== (gU = document.querySelector(".BottomMiddleElements")) && void 0 !== gU ? gU : document.querySelector(".InGameUi")) && void 0 !== aU ? aU : document.body;
+           const Ys = null !== (Bs = null !== (Gs = document.querySelector(".BottomMiddleElements")) && void 0 !== Gs ? Gs : document.querySelector(".InGameUi")) && void 0 !== Bs ? Bs : document.body;
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L504` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L504) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L504)

```diff
-           }), FU = pU), tU((0, wU.e)(uU))
+           }), xs = Ys), fs((0, hs.c)(ds))
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L518` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L518) · [Before (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L518)

```diff
-       const FU = (0, mU.h)(lU, uU.getView());
+       const xs = (0, ts.f)(ks, ds.getView());
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L545)

```diff
-           placeAgainstBeds: (0, gU.e)()
+           placeAgainstBeds: (0, Gs.d)()
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L548` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L548) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L548)

```diff
-           nU = UU, dU = (0, vU.O)((0, aU.createElement)(aU.Fragment, null, (0, aU.createElement)(MU), (0, aU.createElement)(DU, {
+           Xs = ss, Es = (0, us.P)((0, Bs.createElement)(Bs.Fragment, null, (0, Bs.createElement)(os), (0, Bs.createElement)(jj, {
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L556-L557` → after: `L556-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L556-L557) · [Before (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L556-L557)

```diff
-         Bo: () => {
-           AU.Bo(), oU.Bo()
+         zE: () => {
+           qs.zE(), Ns.zE()
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L560` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L560) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L560)

```diff
-           "luckyGearUpgrade" === UU && oU.ro(uU)
+           "luckyGearUpgrade" === ss && Ns.ZE(ds)
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L577` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L577) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L577)

```diff
-   41375: (UU, uU, FU) => {
+   41280: (ss, ds, xs) => {
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L579) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L579)

```diff
-       e: () => nU
+       d: () => Xs
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L581-L584` → after: `L581-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L581-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L581-L584) · [Before (L581-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L581-L584)

```diff
-     var tU = FU(384),
-       aU = FU(40242),
-       gU = FU(5995);
-     const pU = ["Leaf Bed", "_Leaf Bed Head", ...tU.Rc.flatMap((UU => [`${UU} Bed`, `_${UU} Bed Head`, `${UU} Strongbed`, `_${UU} Strongbed Head`]))];
+     var fs = xs(456),
+       Bs = xs(40110),
+       Gs = xs(5881);
+     const Ys = ["Leaf Bed", "_Leaf Bed Head", ...fs.ld.flatMap((ss => [`${ss} Bed`, `_${ss} Bed Head`, `${ss} Strongbed`, `_${ss} Strongbed Head`]))];
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L595)

```diff
-           if ((0, aU.e)(UU.getMetaInfo(nU).rootName) && !UU.isEntityInteractable(NU) && (0, gU.e)(null === (dU = UU.kaU(uU)) || void 0 === dU ? void 0 : dU.typeObj.type)) return "preventAction"
+           if ((0, Bs.c)(ss.getMetaInfo(Xs).rootName) && !ss.isEntityInteractable(rs) && (0, Gs.c)(null === (Es = ss.dBs(ds)) || void 0 === Es ? void 0 : Es.typeObj.type)) return "preventAction"
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L600-L602` → after: `L600-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L600-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L600-L602) · [Before (L600-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L600-L602)

```diff
-   42962: (UU, uU, FU) => {
-     function tU(UU) {
-       return document.querySelector(`.HotBar [data-inven-idx="${UU}"]`)
+   42893: (ss, ds, xs) => {
+     function fs(ss) {
+       return document.querySelector(`.HotBar [data-inven-idx="${ss}"]`)
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L605` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L605) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L605)

```diff
-       e: () => tU
+       c: () => fs
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L608) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L608)

```diff
-   40242: (UU, uU, FU) => {
+   40110: (ss, ds, xs) => {
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js` (Changed code · before: `L626-L628` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-4719f516274ca0a82a1c3dc683100feb696fc34189422449db47f9d4db1c2c55) · [After (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L627-L628) · [Before (L626-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-luckyBedwars-luckyBedwarsClient.js#L626-L628)

```diff
-       i: () => tU,
-       k: () => gU,
-       l: () => aU
+       h: () => Gs,
+       k: () => Bs
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-murderMystery-murderMysteryClient.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-murderMystery-murderMysteryClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0e318eb54a6a14b05b02da4b91f26ddf562cdb4f5cb43a92813086fe4fe24da3)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-murderMystery-murderMysteryClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0e318eb54a6a14b05b02da4b91f26ddf562cdb4f5cb43a92813086fe4fe24da3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0e318eb54a6a14b05b02da4b91f26ddf562cdb4f5cb43a92813086fe4fe24da3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-murderMystery-murderMysteryClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-murderMystery-murderMysteryClient.js#L4)

```diff
-   43003: (UU, uU, FU) => {
+   42942: (ss, ds, xs) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8c03526af80e1f08abc0c54d2f713d8f89979689c8cdb1bfde429767bdaa9e33)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8c03526af80e1f08abc0c54d2f713d8f89979689c8cdb1bfde429767bdaa9e33R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8c03526af80e1f08abc0c54d2f713d8f89979689c8cdb1bfde429767bdaa9e33) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L4)

```diff
-   43006: (UU, uU, FU) => {
+   42949: (ss, ds, xs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8c03526af80e1f08abc0c54d2f713d8f89979689c8cdb1bfde429767bdaa9e33R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8c03526af80e1f08abc0c54d2f713d8f89979689c8cdb1bfde429767bdaa9e33) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L8)

```diff
-     var tU = FU(25);
+     var fs = xs(19);
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8c03526af80e1f08abc0c54d2f713d8f89979689c8cdb1bfde429767bdaa9e33R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8c03526af80e1f08abc0c54d2f713d8f89979689c8cdb1bfde429767bdaa9e33) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L16) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-ninetyNineNights-ninetyNineNightsClient.js#L16)

```diff
-           uU || "Workbench" !== aU.getMetaInfo(nU).rootName || tU.h.ao("toggleMenu", "inventory|Workbench")
+           ds || "Workbench" !== Bs.getMetaInfo(Xs).rootName || fs.k.EE("toggleMenu", "inventory|Workbench")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L4)

```diff
-   36932: (UU, uU, FU) => {
+   36875: (ss, ds, xs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L6-L10` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L6-L10) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L6-L10)

```diff
-       b: () => nU,
-       e: () => NU,
-       f: () => dU,
-       j: () => AU,
-       l: () => xU
+       c: () => Xs,
+       g: () => rs,
+       k: () => Es,
+       o: () => qs,
+       s: () => Ls
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L12-L15` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L12-L15) · [Before (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L12-L15)

```diff
-     var tU = FU(55),
-       aU = FU(5075),
-       gU = FU(4003),
-       pU = FU(25);
+     var fs = xs(66),
+       Bs = xs(4986),
+       Gs = xs(3953),
+       Ys = xs(19);
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L21)

```diff
-       const [uU] = (0, aU.c)(), [FU, gU] = (0, tU.useState)(!1);
+       const [ds] = (0, Bs.b)(), [xs, Gs] = (0, fs.useState)(!1);
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L24-L25)

```diff
-         const uU = document.querySelector(`.${NU}`),
-           FU = document.querySelector(`.${dU}`),
+         const ds = document.querySelector(`.${rs}`),
+           xs = document.querySelector(`.${Es}`),
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L41)

```diff
-     const oU = `.InGameUi .${NU}`,
+     const Ns = `.InGameUi .${rs}`,
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L72-L73` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L72-L73) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L72-L73)

```diff
-             eU = Math.max(null !== (gU = null === LU || void 0 === LU ? void 0 : LU.getBoundingClientRect().bottom) && void 0 !== gU ? gU : 0, ...xU.map((UU => UU.getBoundingClientRect().bottom))),
-             bU = null !== (pU = null === uU || void 0 === uU || null === (dU = uU.offsetParent) || void 0 === dU ? void 0 : dU.getBoundingClientRect().top) && void 0 !== pU ? pU : 0;
+             Fs = Math.max(null !== (Gs = null === Vs || void 0 === Vs ? void 0 : Vs.getBoundingClientRect().bottom) && void 0 !== Gs ? Gs : 0, ...Ls.map((ss => ss.getBoundingClientRect().bottom))),
+             is = null !== (Ys = null === ds || void 0 === ds || null === (Es = ds.offsetParent) || void 0 === Es ? void 0 : Es.getBoundingClientRect().top) && void 0 !== Ys ? Ys : 0;
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L78)

```diff
-         const xU = (0, pU.j)(gU.e, dU);
+         const Ls = (0, Ys.m)(Gs.e, Es);
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L85)

```diff
-   41856: (UU, uU, FU) => {
+   41798: (ss, ds, xs) => {
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L89-L93` → after: `L89-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L89-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L89-L93) · [Before (L89-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L89-L93)

```diff
-       g: () => nU,
-       j: () => dU,
-       m: () => oU,
-       p: () => WU,
-       t: () => AU
+       h: () => Xs,
+       l: () => Es,
+       n: () => Ns,
+       o: () => Ks,
+       q: () => qs
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L184` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L184) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L184)

```diff
-   43015: (UU, uU, FU) => {
+   42954: (ss, ds, xs) => {
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L188-L190` → after: `L188-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L188-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L188-L190) · [Before (L188-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L188-L190)

```diff
-     var tU = FU(55),
-       aU = FU(3919),
-       gU = FU(43021);
+     var fs = xs(66),
+       Bs = xs(3872),
+       Gs = xs(42961);
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L199)

```diff
-         this.api = UU, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new gU.r(UU)
+         this.api = ss, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new Gs.l(ss)
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L208) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L208)

```diff
-           FU = new gU.n,
+           xs = new Gs.k,
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L214` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L214) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L214)

```diff
-         const aU = `${nU.indexOf(uU)}|${tU.join(",")}`;
+         const Bs = `${Xs.indexOf(ds)}|${fs.join(",")}`;
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L221-L222` → after: `L221-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L221-L222) · [Before (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L221-L222)

```diff
-     var dU = FU(25),
-       AU = FU(41820);
+     var Es = xs(19),
+       qs = xs(41767);
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L234) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L234)

```diff
-         null === this.holdTimeout ? (this.card = UU, dU.h.ao(oU, UU, !0), "task" === UU[0] && UU[4] && (this.holdTimeout = setTimeout((() => {
+         null === this.holdTimeout ? (this.card = ss, Es.k.EE(Ns, ss, !0), "task" === ss[0] && ss[4] && (this.holdTimeout = setTimeout((() => {
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L244)

```diff
-         dU.h.ao(WU, UU, !0)
+         Es.k.EE(Ks, ss, !0)
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L247` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L247) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L247)

```diff
-         dU.h.ao(KU, UU, !0)
+         Es.k.EE(ws, ss, !0)
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L258)

```diff
-         (0, AU.i)(uU, !aU), aU && (0, AU.e)(uU, Math.round(100 * tU.x) / 100, Math.round(100 * tU.y) / 100)
+         (0, qs.g)(ds, !Bs), Bs && (0, qs.c)(ds, Math.round(100 * fs.x) / 100, Math.round(100 * fs.y) / 100)
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L261-L264` → after: `L261-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L261-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L261-L264) · [Before (L261-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L261-L264)

```diff
-     var LU = FU(2539),
-       eU = FU(1789),
-       bU = FU(1424),
-       qU = FU(1548);
+     var Vs = xs(2492),
+       Fs = xs(1765),
+       is = xs(1418),
+       Os = xs(1518);
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L269) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L269)

```diff
-       return (0, eU.d)(WU, (() => {
+       return (0, Fs.e)(Ks, (() => {
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L277)

```diff
-       })), (0, eU.d)(KU, (UU => {
+       })), (0, Fs.e)(ws, (ss => {
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L288` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L288) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L288)

```diff
-               "--ob-pop-drift": `${UU.driftRem}rem`
+               "--ob-pop-drift": `${ss.driftRem}rem`
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L332` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L332) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L332)

```diff
-       } = (0, bU.C)(), [gU, pU, nU, NU] = uU, dU = Object.hasOwn(iU, gU) ? aU(iU[gU]) : gU, AU = (0, tU.useRef)(FU);
+       } = (0, is.I)(), [Gs, Ys, Xs, rs] = ds, Es = Object.hasOwn(gs, Gs) ? Bs(gs[Gs]) : Gs, qs = (0, fs.useRef)(xs);
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L371) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L371)

```diff
-               children: (0, qU.jsx)(LU.e, {
+               children: (0, Os.jsx)(Vs.d, {
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L380` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L380) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L380)

```diff
-               children: (0, qU.jsx)(LU.e, {
+               children: (0, Os.jsx)(Vs.d, {
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L389` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L389) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L389)

```diff
-     var GU = FU(1331),
+     var Rs = xs(1311),
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L391` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L391) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L391)

```diff
-       hU = FU(36932);
+       bs = xs(36875);
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L434` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L434) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L434)

```diff
-       const FU = (0, eU.h)(oU, uU.getCard());
+       const xs = (0, Fs.f)(Ns, ds.getCard());
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L469) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L469)

```diff
-       } = (0, bU.C)(), [oU, WU] = (0, tU.useState)(null), KU = (0, hU.j)(oU);
+       } = (0, is.I)(), [Ns, Ks] = (0, fs.useState)(null), ws = (0, bs.o)(Ns);
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L488` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L488) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L488)

```diff
-             children: [(0, qU.jsx)(LU.e, {
+             children: [(0, Os.jsx)(Vs.d, {
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L543` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L543) · [Before (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L543)

```diff
-               transform: `scaleX(${tU>0?gU/tU:0})`
+               transform: `scaleX(${fs>0?Gs/fs:0})`
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L598` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L598) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L598)

```diff
-           pU = UU, AU = new NU(pU), oU = (0, aU.O)((0, tU.createElement)(tU.Fragment, null, (0, tU.createElement)(yU, {
+           Ys = ss, qs = new rs(Ys), Ns = (0, Bs.P)((0, fs.createElement)(fs.Fragment, null, (0, fs.createElement)(cs, {
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L611)

```diff
-             null === (FU = AU) || void 0 === FU || FU.ro(uU)
+             null === (xs = qs) || void 0 === xs || xs.ZE(ds)
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L618` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L618) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L618)

```diff
-         Bo: () => {
+         zE: () => {
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L639` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L639) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L639)

```diff
-   43021: (UU, uU, FU) => {
+   42961: (ss, ds, xs) => {
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L641-L645` → after: `L641-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L641-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L641-L645) · [Before (L641-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L641-L645)

```diff
-       e: () => nU,
-       h: () => NU,
-       j: () => pU,
-       n: () => dU,
-       r: () => AU
+       b: () => Xs,
+       d: () => rs,
+       g: () => Ys,
+       k: () => Es,
+       l: () => qs
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L647-L648` → after: `L647-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L647-L648) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L647-L648)

```diff
-     var tU = FU(43027),
-       aU = FU(41856);
+     var fs = xs(42968),
+       Bs = xs(41798);
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L666` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L666) · [Before (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L666)

```diff
-         let pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tU.b;
+         let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : fs.d;
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L715` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L715) · [Before (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L715)

```diff
-           (0, aU.j)(UU, uU, tU, FU.size + .01, .12)
+           (0, Bs.l)(ss, ds, fs, xs.size + .01, .12)
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L756` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L756) · [Before (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L756)

```diff
-   41820: (UU, uU, FU) => {
+   41767: (ss, ds, xs) => {
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L758-L759` → after: `L758-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L758-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L758-L759) · [Before (L758-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L758-L759)

```diff
-       e: () => pU,
-       i: () => gU
+       c: () => Ys,
+       g: () => Gs
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L779` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L779) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L779)

```diff
-       tU.x === uU && tU.y === FU || (tU.x = uU, tU.y = FU, UU.style.translate = `${uU}vw ${FU}vh`)
+       fs.x === ds && fs.y === xs || (fs.x = ds, fs.y = xs, ss.style.translate = `${ds}vw ${xs}vh`)
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L782` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L782) · [Before (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L782)

```diff
-   43027: (UU, uU, FU) => {
+   42968: (ss, ds, xs) => {
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L784` → after: `L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L784) · [Before (L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L784)

```diff
-       b: () => pU,
+       d: () => Ys,
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L787-L789` → after: `L787-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L787-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L787-L789) · [Before (L787-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L787-L789)

```diff
-     var tU = FU(11314),
-       aU = FU(11340),
-       gU = FU(11361);
+     var fs = xs(11351),
+       Bs = xs(11378),
+       Gs = xs(11392);
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L791` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L791) · [Before (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L791)

```diff
-       nU = (0, aU.d)([
+       Xs = (0, Bs.b)([
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L794` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L794) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L794)

```diff
-       NU = (0, aU.d)([
+       rs = (0, Bs.b)([
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L797` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L797) · [Before (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L797)

```diff
-       dU = (0, aU.d)([
+       Es = (0, Bs.b)([
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L800` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L800) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L800)

```diff
-       AU = [0, 1, 2, 3].map((UU => (0, aU.d)((0, aU.m)([
+       qs = [0, 1, 2, 3].map((ss => (0, Bs.b)((0, Bs.k)([
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L806` → after: `L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L806) · [Before (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L806)

```diff
-         ke: uU,
+         uL: ds,
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js` (Changed code · before: `L810-L811` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729dR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-8bf05d69786149dbe3304ece56a7b181c5f75b7190195e114a2cb564902b729d) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L810-L811) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-oneBlock-oneBlockClient.js#L810-L811)

```diff
-       } = tU.j[UU];
-       return void 0 !== uU ? uU : "CentreCross" === FU ? nU : null !== aU && void 0 !== aU && aU.startsWith("torch") ? oU.halfblockPlacement === gU.d.side ? AU[oU.rot - 1] : oU.halfblockPlacement === gU.d.top ? dU : NU : pU
+       } = fs.f[ss];
+       return void 0 !== ds ? ds : "CentreCross" === xs ? Xs : null !== Bs && void 0 !== Bs && Bs.startsWith("torch") ? Ns.halfblockPlacement === Gs.d.side ? qs[Ns.rot - 1] : Ns.halfblockPlacement === Gs.d.top ? Es : rs : Ys
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (357 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4)

```diff
-   39947: (UU, uU, FU) => {
+   39810: (ss, ds, xs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L6-L7)

```diff
-       d: () => eU,
-       g: () => bU,
+       e: () => Fs,
+       h: () => is,
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L11-L18` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L11-L18) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L11-L18)

```diff
-     var tU = FU(36733),
-       aU = FU(3919),
-       gU = FU(3925),
-       pU = FU(10709),
-       nU = FU(1789),
-       NU = FU(55),
-       dU = FU(76),
-       AU = FU(1548);
+     var fs = xs(36659),
+       Bs = xs(3872),
+       Gs = xs(3875),
+       Ys = xs(10785),
+       Xs = xs(1765),
+       rs = xs(66),
+       Es = xs(88),
+       qs = xs(1518);
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L22-L23` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L22-L23) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L22-L23)

```diff
-       return (0, nU.h)(aU.h, (0, aU.B)()), (0, AU.jsx)(AU.Fragment, {
-         children: null === (UU = (0, aU.B)()) || void 0 === UU ? void 0 : UU.content
+       return (0, Xs.f)(Bs.i, (0, Bs.A)()), (0, qs.jsx)(qs.Fragment, {
+         children: null === (ss = (0, Bs.A)()) || void 0 === ss ? void 0 : ss.content
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L32-L33` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L32-L33) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L32-L33)

```diff
-       (0, nU.h)(aU.h, (0, aU.B)());
-       const dU = null === (uU = (0, aU.B)()) || void 0 === uU ? void 0 : uU.menu;
+       (0, Xs.f)(Bs.i, (0, Bs.A)());
+       const Es = null === (ds = (0, Bs.A)()) || void 0 === ds ? void 0 : ds.menu;
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L36-L37)

```diff
-         FU || (null === dU || void 0 === dU || null === (UU = dU.onClose) || void 0 === UU || UU.call(dU), (0, gU.n)())
-       }), [FU, dU]), (0, NU.useEffect)((() => FU ? (0, pU.h)(gU.t, gU.f) : void 0), [FU]), (0, AU.jsx)(tU.e, {
+         xs || (null === Es || void 0 === Es || null === (ss = Es.onClose) || void 0 === ss || ss.call(Es), (0, Gs.r)())
+       }), [xs, Es]), (0, rs.useEffect)((() => xs ? (0, Ys.i)(Gs.A, Gs.f) : void 0), [xs]), (0, qs.jsx)(fs.e, {
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L63)

```diff
-         id: `clientGameHud-${uU}`,
+         id: `clientGameHud-${ds}`,
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L77)

```diff
-         return null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null
+         return null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L82)

```diff
-           aU(null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null)
+           Bs(null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null)
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L90)

```diff
-   36733: (UU, uU, FU) => {
+   36659: (ss, ds, xs) => {
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L94-L95` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L94-L95) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L94-L95)

```diff
-     var tU = FU(6046),
-       aU = FU(6053);
+     var fs = xs(5946),
+       Bs = xs(5948);
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L106)

```diff
-       return (0, aU.d)(!0, FU, gU, NU), (0, tU.b)(nU, FU), FU || pU ? uU : null
+       return (0, Bs.c)(!0, xs, Gs, rs), (0, fs.d)(Xs, xs), xs || Ys ? ds : null
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L109) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L109)

```diff
-   40196: (UU, uU, FU) => {
+   40066: (ss, ds, xs) => {
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L111-L114` → after: `L111-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L111-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L111-L114) · [Before (L111-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L111-L114)

```diff
-       e: () => PU,
-       g: () => sU,
-       j: () => GU,
-       l: () => xU
+       b: () => Ss,
+       d: () => es,
+       h: () => Rs,
+       k: () => Ls
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L116)

```diff
-     var tU = FU(1331),
+     var fs = xs(1311),
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L118-L126` → after: `L118-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L118-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L118-L126) · [Before (L118-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L118-L126)

```diff
-       gU = FU(55),
-       pU = FU(76),
-       nU = FU(1688),
-       NU = FU(1796),
-       dU = FU(1679),
-       AU = FU(1530),
-       oU = FU(1424),
-       WU = FU(40200),
-       KU = FU(1548);
+       Gs = xs(66),
+       Ys = xs(88),
+       Xs = xs(1651),
+       rs = xs(1774),
+       Es = xs(1646),
+       qs = xs(1501),
+       Ns = xs(1418),
+       Ks = xs(40070),
+       ws = xs(1518);
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L129-L131` → after: `L129-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-0f7f1cef101145dff230a9c7ea3d1a88381aa229cc14c2bbd93a9158416ebaf2) · [After (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L129-L131) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L129-L131)

```diff
-       const [uU, FU] = (0, gU.useState)((() => (0, WU.m)(UU)));
-       return (0, gU.useEffect)((() => (FU((0, WU.m)(UU)), (0, WU.A)((() => {
-         FU((0, WU.m)(UU))
+       const [ds, xs] = (0, Gs.useState)((() => (0, Ks.g)(ss)));
+       return (0, Gs.useEffect)((() => (xs((0, Ks.g)(ss)), (0, Ks.D)((() => {
+         xs((0, Ks.g)(ss))
```
