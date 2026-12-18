# Changed — Bundle Modifications Report (Part 049 / 129)

- **Updated at**: `2026-12-19T01:32 JST`
- **Part**: `49 / 129` (**279** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 048](part-048.md) · [Part 050 →](part-050.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/258.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50 · continued)

- **File**: `bundles/bloxd.io/chunks/js/258.js` (292 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d)

#### 117. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4337-L4347` → after: `L2616-L2623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR2616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L2616-L2623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L2616-L2623) · [Before (L4337-L4347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4337-L4347)

```diff
-       let {
-         entry: jU
-       } = UU;
-       return (0, pe.jsx)(SK, {
-         title: (0, pe.jsx)(KK.c, {
-           text: jU.item.customTitle
-         }),
-         children: (0, pe.jsx)(KK.c, {
-           text: jU.item.description
-         })
-       })
+       const Pe = rP(ee);
+       return Pe ? {
+         complexTypeKlass: VP[Pe],
+         childType: ee[Pe]
+       } : {
+         complexTypeKlass: !1,
+         childType: ee
+       }
```

#### 118. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4350-L4355` → after: `L2626-L2631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR2626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L2626-L2631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L2626-L2631) · [Before (L4350-L4355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4350-L4355)

```diff
-     function NK(UU) {
-       return 0 === UU.options.length ? null : (0, pe.jsx)(mO.b, {
-         ...UU,
-         className: en()("SmpChoice", UU.className),
-         reselectable: !0
-       })
+     function GP(ee, Pe) {
+       const Ne = BP(ee),
+         Me = rP(Ne),
+         qe = Me && rP(Ne[Me]);
+       if (qe) throw new Error(`${Pe?`${Pe}: `:""}@colyseus/schema: nested collections are not supported ("${Me}" of "${qe}"). Collections can only hold primitive types or Schema classes, wrap the inner ${qe} in a Schema class.`);
+       return Ne
```

#### 119. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4358-L4362` → after: `L2634-L2635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR2634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L2634-L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L2634-L2635) · [Before (L4358-L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4358-L4362)

```diff
-     function XK() {
-       return (0, pe.jsx)("span", {
-         className: "SmpLoader",
-         children: (0, pe.jsx)(je.e, {})
-       })
+     function rP(ee) {
+       return "object" === typeof ee && null !== ee ? Object.keys(ee).find((ee => void 0 !== VP[ee])) : void 0
```

#### 120. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4366-L4381` → after: `L2639-L2641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR2639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L2639-L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L2639-L2641) · [Before (L4366-L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4366-L4381)

```diff
-       let {
-         value: jU,
-         onChange: eU,
-         min: FU = 1,
-         max: OU,
-         step: pU = 1,
-         label: KU
-       } = UU;
-       const TU = (0, nU.useRef)(null),
-         wU = (0, nU.useRef)(jU);
-       wU.current = jU;
-       const [qU, uU] = (0, nU.useState)(null), AU = UU => Math.max(FU, Math.min(OU, Math.floor(UU))), lU = UU => {
-         const jU = wU.current,
-           nU = "function" === typeof pU ? pU(jU, UU) : pU,
-           FU = AU(jU + nU * UU);
-         wU.current = FU, eU(FU)
+       if ("object" !== typeof ee || null === ee) return ee;
+       if (Array.isArray(ee)) return {
+         array: BP(ee[0])
```

#### 121. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4383-L4418` → after: `L2643-L2724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR2643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L2643-L2724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L2643-L2724) · [Before (L4383-L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4383-L4418)

```diff
-       (0, nU.useEffect)((() => {
-         if (null === qU) return;
-         let UU;
-         const jU = () => {
-             uU(null)
-           },
-           eU = setTimeout((() => {
-             UU = setInterval((() => {
-               lU(qU);
-               const UU = wU.current;
-               (qU > 0 ? UU >= OU : UU <= FU) && jU()
-             }), 70)
-           }), 380);
-         return window.addEventListener("pointerup", jU), window.addEventListener("pointercancel", jU), window.addEventListener("blur", jU), () => {
-           clearTimeout(eU), clearInterval(UU), window.removeEventListener("pointerup", jU), window.removeEventListener("pointercancel", jU), window.removeEventListener("blur", jU)
-         }
- ... (20 more removed lines; see GitHub link above)
+       const Pe = function(ee) {
+         const Pe = Object.keys(ee),
+           Ne = Pe.filter((ee => /\d+/.test(ee)));
+         if (Ne.length > 0 && Ne.length === Pe.length / 2 && ee[ee[Ne[0]]] == Ne[0]) return "number";
+         if (Pe.length > 0 && Pe.every((Pe => ee[Pe] === Pe))) return "string"
+       }(ee);
+       if (Pe) return Pe;
+       if (UP(ee)) return "string" === typeof ee.quantized.wire ? ee : {
+         quantized: nP(ee.quantized)
+       };
+       if (void 0 !== ee.type) return BP(ee.type);
+       const Ne = rP(ee);
+       return Ne && (ee[Ne] = BP(ee[Ne])), ee
+     }
+     const CP = [We, Je, ve, pe, Ae, ne, Ke];
+ 
+ ... (66 more added lines; see GitHub link above)
```

#### 122. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4420-L4421` → after: `L2726-L2734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR2726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L2726-L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L2726-L2734) · [Before (L4420-L4421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4420-L4421)

```diff
-         onKeyDown: jU => {
-           "Enter" !== jU.key && " " !== jU.key || lU(UU)
+         setUnreliable(ee, Pe) {
+           const Ne = ee[Pe];
+           if ("string" !== typeof ee[Ne].type) throw new Error(`@unreliable cannot be applied to ref-type field "${Pe}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
+           ee[Ne].unreliable = !0, ee[Je] || Object.defineProperty(ee, Je, {
+             value: [],
+             enumerable: !1,
+             configurable: !0,
+             writable: !0
+           }), ee[Je].push(Ne)
```

#### 123. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4423-L4424` → after: `L2736-L2739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR2736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L2736-L2739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L2736-L2739) · [Before (L4423-L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4423-L4424)

```diff
-         onContextMenu: UU => {
-           UU.preventDefault()
+         setPatchOnly(ee, Pe) {
+           const Ne = ee[Pe];
+           if (ee[Ne].fullStateOnly) throw new Error(`field "${Pe}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
+           ee[Ne].patchOnly = !0, fP(ee, ve, Ne), fP(ee, pe, Ne)
```

#### 124. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4426-L4439` → after: `L2741-L2802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR2741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L2741-L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L2741-L2802) · [Before (L4426-L4439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4426-L4439)

```diff
-         children: UU > 0 ? "+" : "\u2212"
-       });
-       return (0, pe.jsxs)("div", {
-         className: "SmpStepper",
-         children: [JU(-1), (0, pe.jsx)(ee.c, {
-           className: "SmpStepperInput",
-           domRef: TU,
-           defaultValue: String(jU),
-           ariaLabel: KU,
-           type: "text",
-           blurOnEnter: !0,
-           onValueChange: UU => {
-             const jU = UU.replace(/[^\d]/g, "");
-             TU.current && jU !== UU && (TU.current.value = jU), "" !== jU && eU(AU(Number(jU)))
+         setDeprecated(ee, Pe) {
+           const Ne = ee[Pe];
+           ee[Ne].deprecated = !0, fP(ee, pe, Ne), Object.defineProperty(ee, Ne, {
+             value: ee[Ne],
+             enumerable: !1,
+             configurable: !0
+           })
+         },
+         setFullStateOnly(ee, Pe) {
+           const Ne = ee[Pe];
+           if (ee[Ne].patchOnly) throw new Error(`field "${Pe}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
+           ee[Ne].fullStateOnly = !0, fP(ee, Ae, Ne)
+         },
+         setStream(ee, Pe) {
+           const Ne = ee[Pe];
+           ee[Ne].stream = !0, ee[ne] || Object.defineProperty(ee, ne, {
+ ... (46 more added lines; see GitHub link above)
```

#### 125. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4441-L4442` → after: `L2804-L2918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR2804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L2804-L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L2804-L2918) · [Before (L4441-L4442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4441-L4442)

```diff
-         }), JU(1)]
-       })
+           return ee
+         },
+         isDeprecated: (ee, Pe) => !0 === ee[Pe].deprecated,
+         initialize(ee) {
+           const Pe = Object.getPrototypeOf(ee),
+             Ne = Pe[Symbol.metadata];
+           let Me = ee[Symbol.metadata] ?? Object.create(null);
+           if (Pe !== kM && Me === Ne && (Me = Object.create(null), Ne)) {
+             Object.setPrototypeOf(Me, Ne), Object.defineProperty(Me, ze, {
+               value: Ne[ze],
+               enumerable: !1,
+               configurable: !0,
+               writable: !0
+             }), void 0 !== Ne[ke] && (Object.defineProperty(Me, ke, {
+               value: [...Ne[ke]],
+               enumerable: !1,
+ ... (99 more added lines; see GitHub link above)
```

#### 126. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4444-L4446` → after: `L2920-L2977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR2920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L2920-L2977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L2920-L2977) · [Before (L4444-L4446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4444-L4446)

```diff
- 
-     function EK(UU) {
-       return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, UU))) - 1))
+     class cP {
+       rD = new Map;
+       pureOps = [];
+       record(ee, Pe) {
+         const Ne = this.rD.get(ee);
+         void 0 === Ne ? this.rD.set(ee, Pe) : (Ne === qe.DELETE || Ne === qe.ADD && Pe === qe.DELETE_AND_ADD) && this.rD.set(ee, qe.DELETE_AND_ADD)
+       }
+       recordDelete(ee, Pe) {
+         this.rD.set(ee, Pe)
+       }
+       recordRaw(ee, Pe) {
+         this.rD.set(ee, Pe)
+       }
+       recordPure(ee) {
+         this.pureOps.push([this.rD.size, ee])
+       }
+ ... (42 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4455-L4457` → after: `L2980-L2981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR2980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L2980-L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L2980-L2981) · [Before (L4455-L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4455-L4457)

```diff
-     function IK(UU, jU) {
-       var eU;
-       return jU && (null === (eU = UU[jU]) || void 0 === eU ? void 0 : eU.smp) || null
+     function aP(ee) {
+       return 16843009 * ((ee = (858993459 & (ee -= ee >>> 1 & 1431655765)) + (ee >>> 2 & 858993459)) + (ee >>> 4) & 252645135) >>> 24
```

#### 128. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4460-L4463` → after: `L2984-L2987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR2984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L2984-L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L2984-L2987) · [Before (L4460-L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4460-L4463)

```diff
-     function GK(UU, jU) {
-       const eU = [];
-       for (const FU of (0, JK.m)(UU)) {
-         var nU;
+     function bP(ee) {
+       if (void 0 === ee) return 0;
+       let Pe = 0;
+       for (let Ne = 0, Me = ee.length; Ne < Me; Ne++) {
```

#### 129. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4465-L4469` → after: `L2989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR2989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L2989) · [Before (L4465-L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4465-L4469)

```diff
-         (null === (nU = OU.smp) || void 0 === nU ? void 0 : nU.kind) === jU && eU.push({
-           key: FU,
-           item: OU,
-           meta: OU.smp
-         })
+         Me < 32 && (Pe |= 1 << Me)
```

#### 130. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4505-L4545` → after: `L2995-L3021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR2995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L2995-L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L2995-L3021) · [Before (L4505-L4545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4505-L4545)

```diff
-       const jU = UU.map(Pp.f),
-         eU = [];
-       return jU.forEach(((UU, nU) => {
-         const FU = function(UU) {
-             const jU = UU.match(/\d+/);
-             return jU ? Number(jU[0]) : 0
-           }(UU),
-           OU = nU === jU.length - 1;
-         (OU || 1 === FU || 10 === FU || 100 === FU) && eU.push({
-           label: UU,
-           quantity: FU,
-           isAll: OU
-         })
-       })), eU
-     }
-     let QK = null;
- ... (25 more removed lines; see GitHub link above)
+       const Pe = ee.constructor;
+       if (Object.prototype.hasOwnProperty.call(Pe, je)) return Pe[je];
+       const Ne = Pe[Symbol.metadata],
+         Me = IP.isValidInstance(ee),
+         qe = (Ne?.[ke]?.length ?? 0) > 0,
+         ye = function(ee) {
+           const Pe = [],
+             Ne = [],
+             Me = [],
+             qe = [],
+             ye = ee?.[ze];
+           if (void 0 === ye) return {
+             names: Pe,
+             types: Ne,
+             tags: Me,
+             encoders: qe
+ ... (11 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4547` → after: `L3023-L3041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3023-L3041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3023-L3041) · [Before (L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4547)

```diff
-           return !0
+         }(Ne),
+         Ye = Me && !qe ? void 0 : Pe[xe],
+         te = {
+           encoder: Pe[se],
+           filter: Ye,
+           metadata: Ne,
+           isSchema: Me,
+           filterBitmask: Me ? bP(Ne?.[ke]) : 0,
+           hasAnyFullStateOnly: (Ne?.[Ae]?.length ?? 0) > 0,
+           hasAnyUnreliable: (Ne?.[Je]?.length ?? 0) > 0,
+           hasAnyStream: (Ne?.[ne]?.length ?? 0) > 0,
+           hasAnyView: qe,
+           fullStateOnlyBitmask: bP(Ne?.[Ae]),
+           unreliableBitmask: bP(Ne?.[Je]),
+           streamBitmask: bP(Ne?.[ne]),
+           names: ye.names,
+ ... (3 more added lines; see GitHub link above)
```

#### 132. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4549-L4554` → after: `L3043-L3048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3043-L3048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3043-L3048) · [Before (L4549-L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4549-L4554)

```diff
-       return UU.filter((UU => pU(UU.lowerLabel) || pU(UU.lowerName)))
-     }
- 
-     function mK(UU, jU) {
-       var eU;
-       return null !== (eU = null === UU || void 0 === UU ? void 0 : UU[jU]) && void 0 !== eU ? eU : jU
+       return Object.defineProperty(Pe, je, {
+         value: te,
+         enumerable: !1,
+         writable: !0,
+         configurable: !0
+       }), te
```

#### 133. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4558-L4564` → after: `L3052-L3055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3052-L3055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3052-L3055) · [Before (L4558-L4564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4558-L4564)

```diff
-       const eU = UU.userInput;
-       return void 0 !== jU && "dropdown" === (null === eU || void 0 === eU ? void 0 : eU.type) && eU.dropdownOptions.map(Pp.f).includes(jU) ? jU : function(UU) {
-         const jU = UU.userInput;
-         if ("dropdown" !== (null === jU || void 0 === jU ? void 0 : jU.type) || 0 === jU.dropdownOptions.length) return null;
-         const eU = jU.dropdownOptions.map(Pp.f);
-         return jU.initialValue && eU.includes(jU.initialValue) ? jU.initialValue : eU[eU.length - 1]
-       }(UU)
+       if (void 0 !== ee.parentRef && Pe(ee.parentRef, ee._parentIndex)) return !0;
+       for (let Ne = ee.extraParents; void 0 !== Ne; Ne = Ne.next)
+         if (Pe(Ne.ref, Ne.index)) return !0;
+       return !1
```

#### 134. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4567-L4568` → after: `L3062-L3086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3062-L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3062-L3086) · [Before (L4567-L4568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4567-L4568)

```diff
-     function sK(UU) {
-       return void 0 === UU ? "" : JSON.stringify(UU)
+     function qN(ee, Pe, Ne) {
+       const Me = ee.refTarget;
+       if (void 0 !== Me[ue]) {
+         if (ee.isPatchOnly) return;
+         if (Array.isArray(Me.items)) {
+           const ee = Me.items;
+           for (let Me = 0, qe = ee.length; Me < qe; Me++) void 0 !== ee[Me] && Ne(Pe, Me)
+         } else if (void 0 !== Me.journal)
+           for (const [ee, qe] of Me.journal.keyByIndex) Me.$items.has(qe) && Ne(Pe, ee);
+         else if (void 0 !== Me.$items)
+           for (const ee of Me.$items.keys()) Ne(Pe, ee)
+       } else {
+         const qe = ee.metadata;
+         if (!qe) return;
+         const ye = qe[ze] ?? -1,
+           Ye = qe[pe],
+ ... (9 more added lines; see GitHub link above)
```

#### 135. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4572-L4608` → after: `L3089-L3111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3089-L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3089-L3111) · [Before (L4572-L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4572-L4608)

```diff
-     function MK() {
-       return (0, nU.useContext)(bK)
-     }
-     var xK = eU(5609);
-     const vK = (0, nU.memo)((function(UU) {
-         let {
-           name: jU,
-           label: eU,
-           onPick: nU
-         } = UU;
-         return (0, pe.jsxs)(RK, {
-           className: "SmpCatalogueTile",
-           title: eU,
-           onClick: () => {
-             nU(jU)
-           },
- ... (21 more removed lines; see GitHub link above)
+     function yN(ee, Pe, Ne, Me) {
+       ! function(ee, Pe, Ne) {
+         if (!Pe) return;
+         const Me = Pe[he],
+           qe = !Me._isSchema;
+         let ye;
+         qe ? (Pe = Me.parent, Ne = Me.parentIndex, ye = Pe?.[he].metadata) : ye = Me.metadata;
+         const Ye = (ye?.[ve]?.includes(Ne) ? jN : 0) | (ye?.[Ae]?.includes(Ne) ? KN : 0),
+           te = Me.flags & kN | Ye,
+           le = ee.flags;
+         ee.flags = le | te;
+         te & ~le & KN && (ee.reset(), ee.unreliableRecorder?.reset());
+         const se = ee.root?.types;
+         if (!se?.hasFilters) return;
+         const Qe = ye?.[ke]?.includes(Ne) ?? !1,
+           xe = ye?.[ne]?.includes(Ne) ?? !1,
+ ... (7 more added lines; see GitHub link above)
```

#### 136. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4610-L4695` → after: `L3113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3113) · [Before (L4610-L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4610-L4695)

```diff
-           return [...rK, "other"].filter((UU => jU.has(UU))).map((UU => ({
-             category: UU,
-             items: jU.get(UU)
-           })))
-         }(jU)), [jU]), qU = (0, nU.useMemo)((() => CK(jU, eU).slice(0, 60)), [jU, eU]);
-         return eU.trim() ? 0 === qU.length ? (0, pe.jsx)(SK, {
-           title: OU("smpShop:noItemsFound", {
-             query: eU.trim()
-           }),
-           children: OU("smpShop:tryShorterName")
-         }) : (0, pe.jsx)(xK.c, {
-           lazyLoadedClassName: "SmpCatalogueGrid",
-           observerRoot: "SmpBody",
-           rootMargin: VK,
-           observerUpdateDeps: [eU],
-           children: qU.map((UU => (0, pe.jsx)(vK, {
- ... (70 more removed lines; see GitHub link above)
+           ee.root?.registerStream(ee.ref)
```

#### 137. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4697-L4722` → after: `L3115-L3117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3115-L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3115-L3117) · [Before (L4697-L4722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4697-L4722)

```diff
-       }(UU, jU), KU = (0, nU.useMemo)((() => function() {
-         var UU;
-         let jU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
-           eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
-           nU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const FU = `${(0,YK.g)()}\x1f${jU.join("\x1e")}\x1f${eU.join("\x1e")}\x1f${JSON.stringify(nU)}`;
-         if ((null === (UU = QK) || void 0 === UU ? void 0 : UU.key) === FU) return QK.items;
-         const OU = new Set(eU),
-           pU = new Set,
-           KU = [],
-           TU = (UU, jU) => {
-             var eU;
-             if (!UU || pU.has(UU) || OU.has(UU)) return;
-             pU.add(UU);
-             const FU = null !== (eU = nU[UU]) && void 0 !== eU ? eU : UU;
-             KU.push({
- ... (10 more removed lines; see GitHub link above)
+         if (Re) {
+           const Pe = tN(ee);
+           ee.isVisibilitySharedWithParent = Me.isFiltered && Pe && !xe && (!Qe || qe && ye[Ne].tag !== mM)
```

#### 138. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4724-L4745` → after: `L3119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3119) · [Before (L4724-L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4724-L4745)

```diff
-         for (const qU of jU) TU(qU, "other");
-         return QK = {
-           key: FU,
-           items: KU
-         }, KU
-       }(null === UU || void 0 === UU ? void 0 : UU.meta.extra, null === UU || void 0 === UU ? void 0 : UU.meta.excluded, null === UU || void 0 === UU ? void 0 : UU.meta.names)), [null === UU || void 0 === UU ? void 0 : UU.meta.extra, null === UU || void 0 === UU ? void 0 : UU.met … [truncated]
-         wU(""), uU((UU => UU + 1)), OU(UU)
-       }), [OU]), WU = "browse" === AU || "" !== TU.trim();
-       return {
-         searched: eU,
-         shown: FU,
-         searchFor: OU,
-         loading: pU,
-         catalogue: KU,
-         names: null === UU || void 0 === UU ? void 0 : UU.meta.names,
-         query: TU,
- ... (6 more removed lines; see GitHub link above)
+       }(ee, Pe, Ne), ee.isFullStateOnly || (ee.has() && ee.root?.enqueueChangeTree(ee), ee.unreliableRecorder?.has() && ee.root?.enqueueUnreliable(ee), ee.has() || ee.unreliableRecorder?.has() || ee.root?.enqueueChangeTree(ee))
```

#### 139. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4749-L4776` → after: `L3123-L3128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3123-L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3123-L3128) · [Before (L4749-L4776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4749-L4776)

```diff
-       let {
-         browser: jU,
-         children: eU
-       } = UU;
-       const {
-         t: nU
-       } = (0, wU.P)(), FU = MK();
-       return (0, pe.jsxs)("div", {
-         className: "SmpTopBar",
-         children: [(0, pe.jsx)("div", {
-           className: "SmpSearch",
-           children: (0, pe.jsx)(ee.c, {
-             className: "SmpSearchInput",
-             placeholderText: nU("smpShop:searchPlaceholder"),
-             defaultValue: jU.query,
-             onValueChange: UU => {
- ... (12 more removed lines; see GitHub link above)
+       const Pe = ee.pendingFilterRefresh;
+       for (let Ne = 0; Ne < Pe.length; Ne++) {
+         const ee = Pe[Ne];
+         0 !== (ee.flags & WN) && lN(ee)
+       }
+       Pe.length = 0
```

#### 140. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4780-L4802` → after: `L3132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3132) · [Before (L4780-L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4780-L4802)

```diff
-       let {
-         browser: jU,
-         recentLabel: eU,
-         children: nU
-       } = UU;
-       const {
-         t: FU
-       } = (0, wU.P)();
-       return (0, pe.jsxs)("div", {
-         className: "SmpViewBar",
-         children: [(0, pe.jsx)(NK, {
-           options: [{
-             value: "recent",
-             label: eU
-           }, {
-             value: "browse",
- ... (7 more removed lines; see GitHub link above)
+       return ee._isSchema || "string" !== typeof ee.refTarget[ue]
```

#### 141. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4806-L4833` → after: `L3136-L3179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3136-L3179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3136-L3179) · [Before (L4806-L4833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4806-L4833)

```diff
-       let {
-         item: jU,
-         names: eU,
-         summary: nU,
-         onBack: FU,
-         children: OU
-       } = UU;
-       const {
-         t: pU
-       } = (0, wU.P)();
-       return (0, pe.jsxs)("div", {
-         className: "SmpItemHeader",
-         children: [(0, pe.jsx)(dj.c, {
-           className: "SmpBackButton",
-           onClick: FU,
-           children: pU("general:back")
- ... (12 more removed lines; see GitHub link above)
+       ee.flags &= ~WN;
+       const Pe = ee.root;
+       if (void 0 === Pe || void 0 === ee.parentRef) return;
+       const Ne = tN(ee);
+       let Me = LN(ee, ee.parentRef, ee._parentIndex, Ne);
+       for (let ye = ee.extraParents; void 0 !== ye && Me !== RN; ye = ye.next) Me |= LN(ee, ye.ref, ye.index, Ne);
+       if (0 === Me) return;
+       ee.isVisibilitySharedWithParent = 0 !== (Me & xN);
+       const qe = 0 === (Me & QN);
+       qe !== ee.isFiltered && (ee.isFiltered = qe, qe || ee.isFullStateOnly || (ee.forEachLiveWithCtx(ee, NN), ee.has() && Pe.enqueueChangeTree(ee), ee.unreliableRecorder?.has() && Pe.enqueueUnreliable(ee)), ee.forEachChildWithCtx(ee, mN))
+     }
+     const sN = 1,
+       QN = 2,
+       xN = 4,
+       RN = sN | QN | xN;
+ 
+ ... (28 more added lines; see GitHub link above)
```

#### 142. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4836-L4872` → after: `L3185-L3213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3185-L3213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3185-L3213) · [Before (L4836-L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4836-L4872)

```diff
-     function nT(UU) {
-       let {
-         browser: jU,
-         className: eU,
-         action: nU,
-         above: FU,
-         list: OU,
-         summary: pU,
-         recentLabel: KU,
-         listControls: TU,
-         onBack: wU
-       } = UU;
-       return (0, pe.jsxs)("div", {
-         className: en()("SmpScreen", eU),
-         children: [(0, pe.jsx)(UT, {
-           browser: jU,
- ... (21 more removed lines; see GitHub link above)
+     function hN(ee, Pe, Ne, Me) {
+       if (ee.addParent(Pe, Me), !Ne) return;
+       const qe = Ne.add(ee);
+       Ne !== ee.root && (ee.root = Ne, yN(ee, Pe, Me));
+       const ye = Pe?.[he];
+       if (void 0 !== ye && void 0 !== ye.subscribedViews && void 0 !== Pe[ue] && function(ee, Pe, Ne, Me) {
+           const qe = ee.subscribedViews;
+           if (void 0 === qe) return;
+           const ye = ee.isStreamCollection,
+             Ye = ye ? ee.ref : void 0,
+             te = ye ? void 0 : Ne[he];
+           for (let le = 0, se = qe.length; le < se; le++) {
+             let ee = qe[le];
+             for (; 0 !== ee;) {
+               const Ne = ee & -ee;
+               ee ^= Ne;
+ ... (13 more added lines; see GitHub link above)
```

#### 143. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4875-L4882` → after: `L3216-L3217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3216-L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3216-L3217) · [Before (L4875-L4882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4875-L4882)

```diff
-     function FT(UU, jU) {
-       const eU = UU.map((UU => {
-         let {
-           meta: jU
-         } = UU;
-         return jU.pricePerItem
-       }));
-       return "min" === jU ? Math.min(...eU) : Math.max(...eU)
+     function uN(ee, Pe, Ne) {
+       ee(Pe, Ne)
```

#### 144. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4940-L4966` → after: `L3220-L3248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3220-L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3220-L3248) · [Before (L4940-L4966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4940-L4966)

```diff
-     function KT(UU) {
-       let {
-         view: jU,
-         onChange: eU
-       } = UU;
-       const {
-         t: nU
-       } = (0, wU.P)();
-       return (0, pe.jsx)(mO.b, {
-         className: "SmpChoice SmpViewToggle",
-         ariaLabel: nU("smpShop:layout"),
-         options: [{
-           value: "list",
-           label: (0, pe.jsx)(Ue.c, {
-             name: "list"
-           }),
- ... (11 more removed lines; see GitHub link above)
+     function HN(ee, Pe, Ne) {
+       const Me = ee.refTarget;
+       if (Me[ue]) {
+         if ("string" !== typeof Me[ue]) {
+           const ee = Me.items;
+           if (void 0 !== ee)
+             for (let Me = 0, qe = ee.length; Me < qe; Me++) {
+               const qe = ee[Me];
+               qe && Ne(Pe, qe[he], Me)
+             } else {
+               const ee = Me.$items,
+                 qe = Me._collectionIndexes;
+               for (const Me of ee.keys()) {
+                 const ye = ee.get(Me);
+                 ye && Ne(Pe, ye[he], qe?.[Me] ?? Me)
+               }
+ ... (13 more added lines; see GitHub link above)
```

#### 145. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4969-L5016` → after: `L3251-L3252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3251-L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3251-L3252) · [Before (L4969-L5016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L4969-L5016)

```diff
-     function TT(UU) {
-       let {
-         entries: jU,
-         view: eU
-       } = UU;
-       const {
-         t: nU
-       } = (0, wU.P)(), FU = MK(), OU = "grid" === eU;
-       return (0, pe.jsxs)(pe.Fragment, {
-         children: [!OU && (0, pe.jsxs)("div", {
-           className: "SmpColumns",
-           "aria-hidden": "true",
-           children: [(0, pe.jsx)("span", {}), (0, pe.jsx)("span", {
-             children: nU("smpShop:columnItem")
-           }), (0, pe.jsx)("span", {
-             children: nU("smpShop:columnPriceEach")
- ... (32 more removed lines; see GitHub link above)
+     function XN(ee, Pe, Ne) {
+       Pe.root !== ee ? Pe.setRoot(ee) : ee.add(Pe)
```

#### 146. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L5018-L5019` → after: `L3254-L3255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3254-L3255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3254-L3255) · [Before (L5018-L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L5018-L5019)

```diff
-     const wT = [1, 10, 100],
-       qT = [1, 10, 100, 999];
+     const dN = [];
+     let VN = 0;
```

#### 147. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L5021-L5236` → after: `L3257-L3259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3257-L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3257-L3259) · [Before (L5021-L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L5021-L5236)

```diff
-     function uT(UU) {
-       var jU, eU, FU, OU, pU, KU, TU, qU, uU, AU;
-       const {
-         t: lU
-       } = (0, wU.P)(), JU = MK(), {
-         creator: WU,
-         mode: aU
-       } = UU, [zU, fU] = (0, nU.useState)(null !== (jU = null === WU || void 0 === WU ? void 0 : WU.meta.item) && void 0 !== jU ? jU : null), [tU, HU] = (0, nU.useState)(1), [DU, RU] = (0, nU.useState)(0), [LU, SU] = (0, nU.useState)(""), [cU, NU] = (0, nU.useState)(0), XU = (0,  … [truncated]
-       (0, nU.useEffect)((() => {
-         UU.searching || null === ZU || ZU === XU.current || (XU.current = ZU, oU.current = !1, fU(ZU), RU(0), HU("list" === aU ? Math.max(1, rU) : 1))
-       }), [ZU, UU.searching]);
-       const YU = !!WU && !!zU && WU.meta.item === zU,
-         IU = YU ? WU.meta.owned : null !== (OU = null === (pU = UU.inventory) || void 0 === pU || null === (KU = pU.find((UU => UU.item === zU))) || void 0 === KU ? void 0 : KU.quantity) && void 0 !== OU ? OU : 0,
-         GU = "list" === aU ? Math.max(1, IU) : 45954,
-         hU = null !== (TU = UU.prices[0]) && void 0 !== TU ? TU : null,
-         VU = UU.prices.length ? Math.round(UU.prices.reduce(((UU, jU) => UU + jU), 0) / UU.prices.length) : null,
- ... (200 more removed lines; see GitHub link above)
+     function FN(ee, Pe, Ne) {
+       if (Pe.root === ee.root) return ee.root.add(Pe), void ee.root.moveNextToParent(Pe);
+       Pe.setParent(ee.parentRef, ee.root, Ne)
```

#### 148. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L5239-L5314` → after: `L3262-L3443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3262-L3443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3262-L3443) · [Before (L5239-L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L5239-L5314)

```diff
-     function AT() {
-       var UU;
-       const {
-         t: jU
-       } = (0, wU.P)(), eU = MK(), FU = null === (UU = eU.shopInfo[eU.categoryKey]) || void 0 === UU ? void 0 : UU.items, OU = hK(FU, "search"), pU = hK(FU, "creator"), KU = GK(FU, "enchantedCreator"), TU = GK(FU, "listing"), qU = hK(FU, "empty"), uU = dK(OU, TU.length > 0 || null … [truncated]
-         searched: AU,
-         shown: lU,
-         loading: JU
-       } = uU, [WU, aU] = (0, nU.useState)(!1), [zU, fU] = function() {
-         const [UU, jU] = (0, OT.b)("smpMarketView", "list");
-         return ["grid" === UU ? "grid" : "list", jU]
-       }(), tU = "grid" === zU, HU = (0, nU.useMemo)((() => TU.filter((UU => {
-         let {
-           meta: jU
-         } = UU;
-         return null !== jU.seller && jU.item === AU
- ... (60 more removed lines; see GitHub link above)
+     function SN(ee, Pe, Ne) {
+       const Me = (3 & Ne) << 3;
+       return Ne < 4 ? ee >>> Me & 255 : Pe >>> Me & 255
+     }
+     const ZN = (ee, Pe, Ne) => ee(Pe, Ne);
+     const jN = 16,
+       KN = 32,
+       zN = 128,
+       WN = 256,
+       kN = jN | KN;
+     class DN {
+       ref;
+       refTarget;
+       get isArray() {
+         return this.refTarget !== this.ref
+       }
+ ... (166 more added lines; see GitHub link above)
```

#### 149. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L5316-L5341` → after: `L3445-L3767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3445-L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3445-L3767) · [Before (L5316-L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L5316-L5341)

```diff
-           }), KU.length > 0 && (0, pe.jsx)(lT, {
-             entries: KU
-           })]
-         }),
-         listControls: (0, pe.jsx)(KT, {
-           view: zU,
-           onChange: fU
-         }),
-         summary: lU && (TU.length > 0 ? jU(1 === TU.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
-           count: TU.length,
-           price: aK(FT(TU, "min"))
-         }) : jU("smpShop:noOneSelling", {
-           item: mK(uU.names, lU)
-         })),
-         list: JU ? (0, pe.jsx)(LK, {
-           grid: tU
- ... (10 more removed lines; see GitHub link above)
+             for (; 0 !== Me;) {
+               const Ne = Me & -Me,
+                 ye = 31 - Math.clz32(Ne) + 32;
+               Me ^= Ne, Pe(ee, ye, qe[ye])
+             }
+           } else {
+             const Me = this.opsLow,
+               qe = this.opsHigh;
+             for (; 0 !== Ne;) {
+               const ye = Ne & -Ne,
+                 Ye = 31 - Math.clz32(ye);
+               Ne ^= ye, Pe(ee, Ye, SN(Me, qe, Ye))
+             }
+           }
+           return
+         }
+ ... (307 more added lines; see GitHub link above)
```

#### 150. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L5345-L5397` → after: `L3771-L3776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3771-L3776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3771-L3776) · [Before (L5345-L5397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L5345-L5397)

```diff
-       let {
-         entries: jU
-       } = UU;
-       const {
-         t: eU
-       } = (0, wU.P)(), FU = MK(), [OU, pU] = (0, nU.useState)({});
-       return (0, pe.jsx)("div", {
-         className: "SmpList",
-         children: jU.map((UU => {
-           var jU, nU, KU;
-           let {
-             key: TU,
-             item: wU,
-             meta: qU
-           } = UU;
-           const uU = null !== (jU = OU[TU]) && void 0 !== jU ? jU : 1;
- ... (37 more removed lines; see GitHub link above)
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
+       var Ne;
+       Object.defineProperty(ee, he, {
+         value: (Ne = Pe, new JN(Ne)),
+         enumerable: !1,
+         writable: !0
```

#### 151. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L5428-L5489` → after: `L3780-L3781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3780-L3781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3780-L3781) · [Before (L5428-L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L5428-L5489)

```diff
-     function WT() {
-       var UU;
-       const {
-         t: jU
-       } = (0, wU.P)(), eU = MK(), FU = null === (UU = eU.shopInfo[eU.categoryKey]) || void 0 === UU ? void 0 : UU.items, OU = GK(FU, "sell"), pU = hK(FU, "empty"), [KU, TU] = (0, nU.useState)(null), [qU, uU] = (0, nU.useState)({}), AU = OU.find((UU => {
-         let {
-           key: jU
-         } = UU;
-         return jU === KU
-       }));
-       return 0 === OU.length ? (0, pe.jsx)("div", {
-         className: "SmpScreen",
-         children: (0, pe.jsx)(SK, {
-           title: pU ? (0, pe.jsx)(KK.c, {
-             text: pU.item.customTitle
-           }) : jU("smpShop:nothingToSell"),
- ... (46 more removed lines; see GitHub link above)
+     function pN(ee, Pe, Ne, Me, ye, Ye, le) {
+       void 0 !== le ? le(Pe, Me, Ye) : "string" === typeof Ne ? PP[Ne]?.(Pe, Me, Ye) : null != Ne[Symbol.metadata] ? (PP.number(Pe, Me[te], Ye), (ye & qe.ADD) === qe.ADD && ee.tryEncodeTypeId(Pe, Ne, Me.constructor, Ye)) : PP.number(Pe, Me[te], Ye)
```

#### 152. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L5492-L5551` → after: `L3828-L3841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3828-L3841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3828-L3841) · [Before (L5492-L5551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L5492-L5551)

```diff
-     function aT(UU) {
-       var jU, eU, nU, FU;
-       let {
-         entry: OU,
-         choice: pU,
-         onChoose: KU
-       } = UU;
-       const {
-         t: TU
-       } = (0, wU.P)(), qU = MK(), {
-         key: uU,
-         item: AU,
-         meta: lU
-       } = OU, JU = gK("dropdown" === (null === (jU = AU.userInput) || void 0 === jU ? void 0 : jU.type) ? AU.userInput.dropdownOptions : []), WU = null === pU ? 0 : -(0, Pp.b)(AU, pU);
-       return (0, pe.jsxs)(pe.Fragment, {
-         children: [(0, pe.jsx)(fK, {
- ... (44 more removed lines; see GitHub link above)
+     function TN(ee, Pe, Ne, Me, ye, Ye, le) {
+       const se = ee.resyncVisited;
+       let Qe = se.get(ee.currentRefId);
+       if (void 0 === Qe && se.set(ee.currentRefId, Qe = new Set), Qe.add(Me), void 0 !== ye && Ne === qe.ADD && ye !== Ye) {
+         const Ne = ye[te];
+         void 0 !== Ne && (ee.root.removeRef(Ne), le?.push({
+           ref: Pe,
+           refId: ee.currentRefId,
+           op: qe.DELETE,
+           dynamicIndex: Me,
+           value: void 0,
+           previousValue: ye
+         }))
+       }
```

#### 153. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L5558-L5697` → after: `L3844-L3858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3844-L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3844-L3858) · [Before (L5558-L5697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L5558-L5697)

```diff
-     function DT(UU) {
-       let {
-         count: jU
-       } = UU;
-       const {
-         t: eU
-       } = (0, wU.P)(), nU = (0, OU.b)().userContext.getPlayerRanks().includes(He.h.rank), FU = (0, tT.c)(), pU = nU ? zT.m : zT.h;
-       return (0, pe.jsxs)("h3", {
-         className: "SmpSectionTitle SmpListingsTitle",
-         children: [eU(jU > pU ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
-           count: jU,
-           limit: pU
-         }), !nU && FU && (0, pe.jsxs)(RK, {
-           className: "SmpHyperLimit",
-           onClick: () => {
-             (0, HT.u)("smpListings", "hyperLimit:smpListings")
- ... (124 more removed lines; see GitHub link above)
+     function oN(ee, Pe, Ne, Me) {
+       const qe = Pe[te];
+       if (void 0 === qe || Ne.has(qe)) return;
+       Ne.add(qe);
+       const ye = Pe.constructor[Symbol.metadata],
+         Ye = ye?.[We];
+       if (void 0 === Ye) return;
+       const le = ye[ve];
+       for (let te = 0; te < Ye.length; te++) {
+         const qe = Ye[te];
+         if (void 0 !== le && le.includes(qe)) continue;
+         const se = ye[qe],
+           Qe = Pe[se.name];
+         Qe && (kM.is(se.type) ? oN(ee, Qe, Ne, Me) : gN(ee, Qe, Ne, Me))
+       }
```

#### 154. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L5700-L5770` → after: `L3861-L3882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3861-L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3861-L3882) · [Before (L5700-L5770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L5700-L5770)

```diff
-     function ST(UU) {
-       var jU, eU, nU;
-       let {
-         entry: FU,
-         choice: OU,
-         onChoose: pU
-       } = UU;
-       const {
-         t: KU
-       } = (0, wU.P)(), TU = MK(), {
-         key: qU,
-         item: uU,
-         meta: AU
-       } = FU, lU = "dropdown" === (null === (jU = uU.userInput) || void 0 === jU ? void 0 : jU.type) ? uU.userInput.dropdownOptions : [], JU = !0 === AU.processing, WU = null !== AU.creator && (AU.owned > 0 || JU), aU = WU && AU.owned > 0 ? gK(lU) : [], zU = null === OU ? 0 : nul … [truncated]
-       return (0, pe.jsxs)(DK, {
-         className: "SmpRow SmpOrderRow",
- ... (55 more removed lines; see GitHub link above)
+     function gN(ee, Pe, Ne, Me) {
+       const ye = Pe[He] ?? Pe,
+         Ye = ye[te];
+       if (void 0 === Ye || Ne.has(Ye)) return;
+       Ne.add(Ye);
+       const le = ee.resyncVisited.get(Ye);
+       if (void 0 === le) return;
+       const se = ee.root;
+       ye[me](le, ((ee, Ne) => {
+         Me?.push({
+           ref: Pe,
+           refId: Ye,
+           op: qe.DELETE,
+           dynamicIndex: Ne,
+           value: void 0,
+           previousValue: ee
+ ... (6 more added lines; see GitHub link above)
```

#### 155. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L5773-L5817` → after: `L3890-L3931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3890-L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3890-L3931) · [Before (L5773-L5817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L5773-L5817)

```diff
-     function cT() {
-       var UU;
-       const {
-         t: jU
-       } = (0, wU.P)(), eU = MK(), FU = null === (UU = eU.shopInfo[eU.categoryKey]) || void 0 === UU ? void 0 : UU.items, OU = hK(FU, "search"), pU = hK(FU, "creator"), KU = GK(FU, "order"), TU = hK(FU, "empty"), qU = dK(OU, KU.length > 0 || null !== TU), [uU, AU] = (0, nU.useStat … [truncated]
-       return (0, pe.jsx)(nT, {
-         browser: qU,
-         recentLabel: jU("smpShop:recentOrders"),
-         action: (0, pe.jsx)(dj.r, {
-           onClick: () => {
-             AU((UU => !UU))
-           },
-           children: jU("smpShop:createOrder")
-         }),
-         above: uU && (0, pe.jsx)(uT, {
-           mode: "order",
- ... (29 more removed lines; see GitHub link above)
+     function IN(ee, Pe, Ne, Me, ye, Ye, le, se, Qe) {
+       const xe = ee.root;
+       let Re;
+       if ((Pe & qe.DELETE) === qe.DELETE) {
+         const ee = ye?.[te];
+         void 0 !== ee && xe.removeRef(ee), Pe !== qe.DELETE_AND_ADD && Ne[Le](Me), Re = void 0
+       }
+       if (Pe === qe.DELETE);
+       else if ("string" === typeof Ye) Re = dP[Ye](le, se);
+       else if (UP(Ye)) Re = function(ee, Pe, Ne) {
+         return EP(ee, (0, dP[ee.wire])(Pe, Ne))
+       }(Ye.quantized, le, se);
+       else if (kM.is(Ye)) {
+         const Ne = dP.number(le, se);
+         if (Re = xe.refs.get(Ne), (Pe & qe.ADD) === qe.ADD) {
+           const Me = ee.getInstanceType(le, se, Ye);
+ ... (26 more added lines; see GitHub link above)
```

#### 156. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L5820-L5829` → after: `L3934-L3937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3934-L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3934-L3937) · [Before (L5820-L5829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L5820-L5829)

```diff
-           }, UU.key)))
-         }) : TU ? (0, pe.jsx)(cK, {
-           entry: TU
-         }) : (0, pe.jsx)(LK, {
-           count: 3
-         })
-       })
-     }
- 
-     function NT() {
+           }
+         }
+         xe.addRef(Me, Re, Le !== ye || Pe === qe.DELETE_AND_ADD && Le === ye)
+       }
```

#### 157. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L5831-L5838` → after: `L3939-L3996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3939-L3996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3939-L3996) · [Before (L5831-L5838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L5831-L5838)

```diff
-       const {
-         t: jU
-       } = (0, wU.P)(), eU = MK(), nU = GK(null === (UU = eU.shopInfo[eU.categoryKey]) || void 0 === UU ? void 0 : UU.items, "myOrder");
-       return 0 === nU.length ? (0, pe.jsx)("div", {
-         className: "SmpScreen",
-         children: (0, pe.jsx)(SK, {
-           title: jU("smpShop:noOrders"),
-           children: jU("smpShop:noOrdersHint")
+       return Re
+     }
+     const iN = function(ee, Pe, Ne, Me, qe) {
+         const ye = Pe[Ne.offset++],
+           Ye = Me.constructor[Symbol.metadata],
+           te = ye >> 6 << 6,
+           le = ye % (te || 255),
+           se = Ye[le];
+         if (void 0 === se) return console.warn("@colyseus/schema: field not defined at", {
+           index: le,
+           ref: Me.constructor.name,
+           metadata: Ye
+         }), -1;
+         const Qe = !0 === se.deprecated,
+           xe = Qe ? void 0 : Me[Re](le),
+           Le = IN(ee, te, Me, le, xe, se.type, Pe, Ne, qe);
+ ... (42 more added lines; see GitHub link above)
```

#### 158. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L5840-L5886` → after: `L3998-L4033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR3998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L3998-L4033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L3998-L4033) · [Before (L5840-L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L5840-L5886)

```diff
-       }) : (0, pe.jsx)("div", {
-         className: "SmpScreen",
-         children: (0, pe.jsx)("div", {
-           className: "SmpList",
-           children: nU.map((UU => {
-             let {
-               key: nU,
-               item: FU,
-               meta: OU
-             } = UU;
-             const pU = eU.isPending(nU) || !1 === FU.canBuy;
-             return (0, pe.jsxs)(DK, {
-               className: "SmpRow",
-               children: [(0, pe.jsx)(fK, {
-                 item: OU.item,
-                 amount: OU.collectable
- ... (31 more removed lines; see GitHub link above)
+       },
+       cN = function(ee, Pe, Ne, Me, ye) {
+         const Ye = Me[He] ?? Me;
+         let te, le = Pe[Ne.offset++];
+         if (le === qe.CLEAR) return ee.removeChildRefs(Ye, ye), void Ye.clear();
+         if (le === qe.REVERSE) return void Ye.items.reverse();
+         if (le === qe.DELETE_BY_REFID) {
+           const le = dP.number(Pe, Ne),
+             se = ee.root.refs.get(le);
+           if (void 0 === se) return;
+           if (ee.root.removeRef(le), te = Ye.findIndex((ee => ee === se)), -1 === te) return;
+           return Ye[Le](te), void ye?.push({
+             ref: Me,
+             refId: ee.currentRefId,
+             op: qe.DELETE,
+             dynamicIndex: te,
+ ... (20 more added lines; see GitHub link above)
```

#### 159. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L5899-L5903` → after: `L4038-L4039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4038-L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L4038-L4039) · [Before (L5899-L5903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L5899-L5903)

```diff
-     function ET(UU, jU) {
-       let eU = !1;
-       const nU = {};
-       for (const FU in UU) jU(FU, UU[FU]) ? nU[FU] = UU[FU] : eU = !0;
-       return eU ? nU : UU
+     function bN(ee, Pe, Ne, Me) {
+       if (!(ee instanceof Pe)) throw new aN(`a '${Pe.name}' was expected, but '${ee&&ee.constructor.name}' was provided in ${Ne.constructor.name}#${Me}`)
```

#### 160. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L5905-L5930` → after: `L4041-L4065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4041-L4065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L4041-L4065) · [Before (L5905-L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L5905-L5930)

```diff
- 
-     function BT(UU) {
-       var jU, eU, FU, OU;
-       const {
-         show: pU,
-         shopInfo: KU,
-         selectedCategoryKey: TU
-       } = UU, {
-         t: qU
-       } = (0, wU.P)(), uU = null !== TU && void 0 !== TU ? TU : "", AU = IK(KU, uU), lU = null === (jU = KU[uU]) || void 0 === jU ? void 0 : jU.items, JU = null !== AU, [WU, aU] = (0, nU.useState)({}), [zU, fU] = (0, nU.useState)([]), [tU, HU] = (0, nU.useState)(!1), [DU, RU] = ( … [truncated]
-         items: lU,
-         pending: WU,
-         shopInfo: KU,
-         active: JU,
-         show: pU,
-         canAfford: UU.canAfford,
- ... (10 more removed lines; see GitHub link above)
+     const eM = (ee, Pe) => {
+         const Ne = ee.toString(),
+           Me = Pe.toString();
+         return Ne < Me ? -1 : Ne > Me ? 1 : 0
+       },
+       PM = {
+         get: (ee, Pe) => "symbol" === typeof Pe || isNaN(Pe) ? Reflect.get(ee, Pe) : ee.items[Pe],
+         set: (ee, Pe, Ne) => {
+           if ("symbol" !== typeof Pe && !isNaN(Pe)) {
+             if (void 0 === Ne || null === Ne) ee.$deleteAt(Pe);
+             else {
+               let Me;
+               if (Ne[he]) {
+                 bN(Ne, ee[ue], ee, Pe);
+                 const ye = ee.items[Pe];
+                 ee.isMovingItems ? (Me = ee.$wireIndex(Number(Pe)), void 0 !== ye ? Ne[he].isNew ? ee[he].indexedOperation(Me, qe.MOVE_AND_ADD) : (ee[he].getChange(Me) & qe.DELETE) === qe.DELETE ? ee[he].indexedOperation(Me, qe.DELETE_AND_MOVE) : ee[he].indexedOperation(Me, qe.MO … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 161. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L5932-L5946` → after: `L4067-L4134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4067-L4134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L4067-L4134) · [Before (L5932-L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L5932-L5946)

```diff
-       const XU = (0, nU.useCallback)((UU => {
-         SU.current++;
-         const jU = SU.current;
-         fU((eU => [{
-           id: jU,
-           text: UU
-         }, ...eU].slice(0, 8))), RU(jU)
-       }), []);
-       (0, nU.useEffect)((() => {
-         if (null === DU) return;
-         const UU = setTimeout((() => {
-           RU(null)
-         }), JK.b);
-         return () => {
-           clearTimeout(UU)
+     class NM {
+       [he];
+       [te];
+       [He];
+       [ue];
+       items = [];
+       tmpItems = [];
+       deletedIndexes = [];
+       isMovingItems = !1;
+       _needsCompaction = !1;
+       static[se] = EN;
+       static[Qe] = cN;
+       static COLLECTION_KIND = rN;
+       static[xe](ee, Pe, Ne) {
+         if (!Ne) return !0;
+         const Me = ee[He] ?? ee;
+ ... (52 more added lines; see GitHub link above)
```

#### 162. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L5948-L5985` → after: `L4136-L4226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4136-L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L4136-L4226) · [Before (L5948-L5985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L5948-L5985)

```diff
-       }), [DU]), (0, nU.useEffect)((() => {
-         const jU = UU.message;
-         if (!jU) return;
-         const {
-           shopInfo: eU,
-           active: nU,
-           items: FU
-         } = NU.current, OU = null !== jU.categoryKey ? null !== IK(eU, jU.categoryKey) : nU;
-         (OU || nU) && XU(jU.text), OU && aU((UU => ET(UU, (UU => {
-           var jU, eU;
-           return !XT.has(null === FU || void 0 === FU || null === (jU = FU[UU]) || void 0 === jU || null === (eU = jU.smp) || void 0 === eU ? void 0 : eU.kind)
-         }))))
-       }), [UU.message, XU]), (0, nU.useEffect)((() => {
-         aU((UU => ET(UU, ((UU, jU) => sK(null === lU || void 0 === lU ? void 0 : lU[UU]) === jU.snapshot))))
-       }), [KU, lU]);
-       const oU = Object.keys(WU).length > 0;
- ... (22 more removed lines; see GitHub link above)
+         return Ye
+       }
+       pop() {
+         const ee = this[He],
+           Pe = ee.tmpItems,
+           Ne = ee.deletedIndexes;
+         let Me = -1;
+         for (let ye = Pe.length - 1; ye >= 0; ye--)
+           if (!0 !== Ne[ye]) {
+             Me = ye;
+             break
+           } if (Me < 0) return;
+         const qe = ee.$isUnsentAdd(Me);
+         return ee[he].delete(Me), qe ? ee.$cancelAdd(Me) : Ne[Me] = !0, ee.items.pop()
+       }
+       at(ee) {
+ ... (75 more added lines; see GitHub link above)
```

#### 163. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L5987-L6112` → after: `L4228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L4228) · [Before (L5987-L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L5987-L6112)

```diff
-       }), [oU]), (0, nU.useEffect)((() => {
-         aU({})
-       }), [uU]), (0, nU.useEffect)((() => {
-         pU || HU(!1)
-       }), [pU]);
-       const EU = (0, nU.useCallback)((function(UU, jU) {
-           let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-           const {
-             items: nU,
-             pending: FU,
-             canAfford: OU,
-             buy: pU
-           } = NU.current, KU = null === nU || void 0 === nU ? void 0 : nU[UU];
-           if (!KU || UU in FU || !1 === KU.canBuy) return !1;
-           if (!OU(KU, (0, Pp.b)(KU, jU))) return !1;
-           pU(UU, KU, jU);
- ... (110 more removed lines; see GitHub link above)
+         return Pe.operation(qe.REVERSE), ee.items.reverse(), ee.tmpItems.reverse(), ee.$reindexChildren(0), this
```

#### 164. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L6114-L6135` → after: `L4230-L4239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4230-L4239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L4230-L4239) · [Before (L6114-L6135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L6114-L6135)

```diff
-       return jU.sort(((UU, jU) => GT(UU.config) - GT(jU.config)))
-     }
- 
-     function GT(UU) {
-       return "gun" === UU.slot ? 0 : UU.tier
-     }
- 
-     function hT(UU) {
-       const jU = [];
-       for (const eU of (0, JK.m)(UU)) UU[eU].loadout ? jU.includes(YT) || jU.push(YT) : jU.push(eU);
-       return jU
-     }
- 
-     function VT(UU, jU) {
-       const eU = [];
-       for (const nU in UU) {
- ... (6 more removed lines; see GitHub link above)
+       shift() {
+         const ee = this[He],
+           Pe = ee.items;
+         if (0 === Pe.length) return;
+         const Ne = ee[he],
+           Me = ee.deletedIndexes;
+         let ye = 0;
+         for (; !0 === Me[ye];) ye++;
+         const Ye = ee.$isUnsentAdd(ye);
+         return Ne.delete(ye, qe.DELETE), Ye ? ee.$cancelAdd(ye) : Me[ye] = !0, Pe.shift()
```

#### 165. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L6137-L6161` → after: `L4241-L4436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4241-L4436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L4241-L4436) · [Before (L6137-L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L6137-L6161)

```diff
-       return eU.sort(((UU, jU) => {
-         const eU = iT(UU.meta) - iT(jU.meta);
-         return 0 !== eU ? eU : UU.meta.free !== jU.meta.free ? UU.meta.free ? -1 : 1 : UU.key.localeCompare(jU.key)
-       }))
-     }
-     const yT = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];
- 
-     function iT(UU) {
-       return "gun" === UU.kind ? yT.indexOf(UU.gunClass) : 0
-     }
-     const gT = ["damage", "fireRate", "accuracy"];
- 
-     function QT(UU, jU) {
-       var eU, nU, FU;
-       const OU = rT.e[UU];
-       if (!OU) return null;
- ... (9 more removed lines; see GitHub link above)
+       slice(ee, Pe) {
+         const Ne = new NM;
+         return Ne.push(...this.items.slice(ee, Pe)), Ne
+       }
+       sort() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eM;
+         const Pe = this[He];
+         Pe.isMovingItems = !0;
+         const Ne = Pe[he];
+         return Pe.items.sort(ee).forEach(((ee, Pe) => Ne.change(Pe, qe.REPLACE))), Pe.tmpItems.sort(ee), Pe.$reindexChildren(0), Pe.isMovingItems = !1, this
+       }
+       splice(ee, Pe) {
+         const Ne = this[He],
+           Me = Ne[he],
+           ye = Ne.items,
+           Ye = Ne.tmpItems,
+ ... (180 more added lines; see GitHub link above)
```

#### 166. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L6164-L6185` → after: `L4439-L4481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4439-L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L4439-L4481) · [Before (L6164-L6185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L6164-L6185)

```diff
- 
-     function CT(UU, jU, eU) {
-       return 6e4 * jU / (6e4 / UU + (jU - 1) * eU)
-     }
- 
-     function mT(UU, jU, eU, nU) {
-       if ("accuracy" !== UU) return eU <= 0 ? 1 : jU / eU;
-       const FU = Math.sqrt(-nU) - Math.sqrt(-eU);
-       return FU <= 0 ? 1 : 1 - (Math.sqrt(-jU) - Math.sqrt(-eU)) / FU * .94
-     }
- 
-     function kT(UU) {
-       let {
-         iconName: jU
-       } = UU;
-       return qU.gameBridge.lookup("isItemName", jU) ? (0, pe.jsx)(jK.c, {
- ... (6 more removed lines; see GitHub link above)
+     SP("array", {
+       constructor: NM
+     });
+     class MM {
+       keyByIndex = new Map;
+       indexByKey = Object.create(null);
+       nextIndex = 0;
+       snapshots;
+       indexOf(ee) {
+         const Pe = this.indexByKey[ee];
+         return void 0 === Pe ? void 0 : Pe
+       }
+       assign(ee) {
+         const Pe = this.nextIndex++;
+         return this.indexByKey[ee] = Pe, this.keyByIndex.set(Pe, ee), Pe
+       }
+ ... (27 more added lines; see GitHub link above)
```

#### 167. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L6187-L10408` → after: `L4483-L4492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4483-L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L4483-L4492) · [Before (L6187-L10408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L6187-L10408)

```diff
- 
-     function sT(UU) {
-       let {
-         currency: jU,
-         className: eU,
-         iconRef: nU
-       } = UU;
-       return (0, pe.jsx)("span", {
-         ref: nU,
-         className: eU,
-         style: {
-           color: jU.iconColour
-         },
-         children: (0, pe.jsx)(kT, {
-           iconName: jU.icon
-         })
- ... (4206 more removed lines; see GitHub link above)
+     class qM {
+       [he];
+       [te];
+       childType;
+       [ue];
+       $items = new Map;
+       journal = new MM;
+       _stream;
+       get maxPerTick() {
+         return this._stream?.maxPerTick ?? 32
```

#### 168. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L10410-L10475` → after: `L4494-L4539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4494-L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L4494-L4539) · [Before (L10410-L10475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L10410-L10475)

```diff
-       return FU
-     }
- 
-     function XA(UU, jU) {
-       let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
-       const nU = NA(UU, jU, eU);
-       if (null === nU) return UU;
-       const FU = cA(nU, eU) - UU;
-       return UU + FU - 2 * Math.PI * Math.round(FU / (2 * Math.PI))
-     }
-     const oA = 32;
- 
-     function EA(UU) {
-       if (0 === UU.width || 0 === UU.height) return !0;
-       const jU = document.createElement("canvas");
-       jU.width = oA, jU.height = oA;
- ... (50 more removed lines; see GitHub link above)
+       set maxPerTick(ee) {
+         (this._stream ??= KP()).maxPerTick = ee
+       }
+       get priority() {
+         return this._stream?.priority
+       }
+       set priority(ee) {
+         (this._stream ??= KP()).priority = ee
+       }
+       get $indexes() {
+         return this.journal.keyByIndex
+       }
+       get _collectionIndexes() {
+         return this.journal.indexByKey
+       }
+       static[se] = nN;
+ ... (30 more added lines; see GitHub link above)
```

#### 169. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L10477-L10478` → after: `L4541-L4662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4541-L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L4541-L4662) · [Before (L10477-L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L10477-L10478)

```diff
-       } finally {
-         document.removeEventListener("visibilitychange", OU)
+       }
+       set(ee, Pe) {
+         if (void 0 === Pe || null === Pe) throw new Error(`MapSchema#set('${ee}', ${Pe}): trying to set ${Pe} value on '${ee}'.`);
+         "object" === typeof Pe && this[ue] && bN(Pe, this[ue], this, ee), ee = ee.toString();
+         const Ne = this[he],
+           Me = void 0 !== Pe[he],
+           ye = this.journal;
+         let Ye, te = ye.indexOf(ee);
+         if (void 0 !== te) {
+           Ye = qe.REPLACE;
+           const Ne = this.$items.get(ee);
+           if (Ne === Pe) return;
+           Me && (Ye = qe.DELETE_AND_ADD, void 0 !== Ne && Ne[he].root?.remove(Ne[he])), void 0 !== ye.snapshotAt(te) && ye.forgetSnapshot(te)
+         } else te = ye.assign(ee), Ye = qe.ADD;
+         return this.$items.set(ee, Pe), Ye === qe.ADD && Ne.isStreamCollection ? void 0 !== Ne.root && WP(this, Ne.root, te) : Ne.change(te, Ye), Me && Pe[he].setParent(this, Ne.root, te), this
+       }
+ ... (106 more added lines; see GitHub link above)
```

#### 170. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L10481-L10532` → after: `L4665-L4726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4665-L4726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L4665-L4726) · [Before (L10481-L10532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L10481-L10532)

```diff
- 
-     function IA(UU) {
-       let {
-         cosmetics: jU
-       } = UU;
-       return (0, pe.jsx)("div", {
-         className: "DailyDropRevealHead",
-         children: (0, pe.jsx)(fq.b, {
-           cosmetics: jU
-         })
-       })
-     }
- 
-     function GA(UU) {
-       let {
-         worn: jU,
- ... (36 more removed lines; see GitHub link above)
+     SP("map", {
+       constructor: qM
+     });
+     class yM {
+       [he];
+       [te];
+       [ue];
+       $items = new Map;
+       deletedItems = {};
+       $refId = 0;
+       _stream;
+       get maxPerTick() {
+         return this._stream?.maxPerTick ?? 32
+       }
+       set maxPerTick(ee) {
+         (this._stream ??= KP()).maxPerTick = ee
+ ... (46 more added lines; see GitHub link above)
```

#### 171. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L10534-L10536` → after: `L4728-L4733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4728-L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L4728-L4733) · [Before (L10534-L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L10534-L10536)

```diff
-           }
-           if (null !== eU) WU.current[OU] = eU, FU++, 0 === OU && uU("stills");
-           else if (0 === OU) break
+           } if (void 0 === Ne) return !1;
+         const qe = this[he];
+         if (qe.isStreamCollection) {
+           const ee = qe.root,
+             Pe = this.$items.get(Ne);
+           return void 0 !== ee && kP(this, ee, this[te], Ne), void 0 !== Pe?.[he] && ee?.remove(Pe[he]), this.deletedItems[Ne] = Pe, this.$items.delete(Ne)
```

#### 172. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L10538` → after: `L4735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L4735) · [Before (L10538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L10538)

```diff
-         FU > 0 && console.info(`Lucky Skin Block's Before: ${FU} stills in ${Math.round(performance.now()-eU)} ms`)
+         return this.deletedItems[Ne] = qe.delete(Ne), this.$items.delete(Ne)
```

#### 173. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L10540-L10699` → after: `L4737-L4821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4737-L4821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L4737-L4821) · [Before (L10540-L10699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L10540-L10699)

```diff
- 
-       function RU(UU) {
-         var jU, eU;
-         (null === (jU = fU.current) || void 0 === jU ? void 0 : jU.pointerId) === UU.pointerId && (fU.current = null, tU.current || (zU.current = XA(zU.current, WU.current), HU(), null === (eU = TU.current) || void 0 === eU || eU.turnCamera(zU.current)))
-       }(0, nU.useEffect)((() => {
-         "stills" === qU && HU()
-       }), [qU, HU]), (0, nU.useEffect)((() => () => {
-         for (const UU of WU.current) UU && BA(UU);
-         WU.current = []
-       }), []);
-       const LU = OU,
-         SU = LU ? {
-           onPointerDown: UU => {
-             null === fU.current && (UU.currentTarget.setPointerCapture(UU.pointerId), fU.current = {
-               pointerId: UU.pointerId,
-               startX: UU.clientX,
- ... (144 more removed lines; see GitHub link above)
+       clear() {
+         const ee = this[he];
+         ee.discard(), ee.forEachChild(((Pe, Ne) => {
+           ee.root?.remove(Pe)
+         })), this.$items.clear(), ee.operation(qe.CLEAR)
+       } [de]() {
+         const ee = this[he];
+         if (ee.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
+         this.$items.forEach((ee => ee?.[de]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ee.recycle(), this[te] = void 0
+       }
+       has(ee) {
+         return Array.from(this.$items.values()).some((Pe => Pe === ee))
+       }
+       forEach(ee) {
+         this.$items.forEach(((Pe, Ne, Me) => ee(Pe, Ne, this)))
+       }
+ ... (69 more added lines; see GitHub link above)
```

#### 174. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L10701-L10715` → after: `L4823-L4874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4823-L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L4823-L4874) · [Before (L10701-L10715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L10701-L10715)

```diff
- 
-       function oU(UU) {
-         null !== RU && function(UU, jU) {
-           SU.g.setItem(UU.askedKey, !0), (0, JF.j)(), (0, zF.s)("daily_drop.remind", jU ? "yes" : "no"), jU && LF(UU.requester)
-         }(RU, UU), eU()
-       }(0, nU.useEffect)((() => {
-         (0, zF.s)("daily_drop.reveal_step", qU)
-       }), [qU]), (0, nU.useEffect)((() => {
-         const UU = VA[qU];
-         if (void 0 === UU) return;
-         const jU = setTimeout((() => {
-           uU(hA[qU])
-         }), UU);
-         return () => {
-           clearTimeout(jU)
+       set maxPerTick(ee) {
+         (this._stream ??= KP()).maxPerTick = ee
+       }
+       get priority() {
+         return this._stream?.priority
+       }
+       set priority(ee) {
+         (this._stream ??= KP()).priority = ee
+       }
+       static[se] = UN;
+       static[Qe] = ON;
+       static COLLECTION_KIND = BN;
+       static[xe](ee, Pe, Ne) {
+         return !Ne || "string" === typeof ee[ue] || Ne.isVisible((ee[Re](Pe) ?? ee.deletedItems[Pe])[he])
+       }
+       static is(ee) {
+ ... (36 more added lines; see GitHub link above)
```

#### 175. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L10717-L10878` → after: `L4876-L4953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4876-L4953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L4876-L4953) · [Before (L10717-L10878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L10717-L10878)

```diff
-       }), [qU]);
-       const EU = FU(`dailyDrop:kind_${WU.Zj}`),
-         BU = KU && FU("dailyDrop:collected", {
-           count: KU.collected.length,
-           total: KU.total
-         }),
-         ZU = "revealed" === qU || "shrinking" === qU,
-         rU = "equip" !== qU && "remind" !== qU;
-       return (0, pe.jsx)(Mp.d, {
-         className: "DailyDropRevealScreen",
-         close: "remind" === qU ? () => {
-           oU(!1)
-         } : eU,
-         togglePointerLock: !1,
-         closeOnPressBackground: !1,
-         children: (0, pe.jsxs)(Fn.c, {
- ... (146 more removed lines; see GitHub link above)
+         return this.deletedItems[Ne] = qe.delete(Ne), this.$items.delete(Ne)
+       }
+       clear() {
+         const ee = this[he];
+         ee.discard(), this.$items.clear(), ee.operation(qe.CLEAR)
+       } [de]() {
+         const ee = this[he];
+         if (ee.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
+         this.$items.forEach((ee => ee?.[de]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ee.recycle(), this[te] = void 0
+       }
+       has(ee) {
+         const Pe = this.$items.values();
+         let Ne, Me = !1;
+         for (;
+           (Ne = Pe.next()) && !Ne.done;)
+           if (ee === Ne.value) {
+ ... (62 more added lines; see GitHub link above)
```

#### 176. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L10880-L10928` → after: `L4955-L5035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4955-L5035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L4955-L5035) · [Before (L10880-L10928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L10880-L10928)

```diff
- 
-     function QA(UU, jU) {
-       const {
-         t: eU
-       } = (0, wU.P)(), FU = function(UU, jU) {
-         const {
-           state: eU,
-           view: FU
-         } = (0, zF.x)(), [OU, pU] = (0, nU.useState)(!1), [KU, TU] = (0, nU.useState)(!1), [wU, qU] = (0, nU.useState)(null), uU = (0, nU.useRef)(null), AU = (0, nU.useRef)(!1), lU = jU && "ready" === (null === FU || void 0 === FU ? void 0 : FU.kind);
-         (0, nU.useEffect)((() => {
-           UU ? lU && !AU.current && (AU.current = !0, (0, zF.s)("daily_drop.shown", "tile")) : AU.current = !1
-         }), [UU, lU]), (0, nU.useEffect)((() => {
-           UU || (tU(), TU(!1))
-         }), [UU]);
-         const WU = UU && null === wU && !(0, zF.q)(FU);
-         (0, nU.useEffect)((() => {
- ... (33 more removed lines; see GitHub link above)
+     SP("set", {
+       constructor: YM
+     });
+     class tM {
+       [he];
+       [te];
+       [ue];
+       $items = new Map;
+       $nextPosition = 0;
+       _itemIndex = new Map;
+       _stream;
+       get maxPerTick() {
+         return this._stream?.maxPerTick ?? 32
+       }
+       set maxPerTick(ee) {
+         (this._stream ??= KP()).maxPerTick = ee
+ ... (65 more added lines; see GitHub link above)
```

#### 177. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L10930-L10931` → after: `L5037-L5038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5037-L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5037-L5038) · [Before (L10930-L10931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L10930-L10931)

```diff
-           },
-           closeReveal: tU
+           }(this, ee, this[te]);
+           for (const Pe of this.$items.values()) void 0 !== Pe[he] && ee.remove(Pe[he])
```

#### 178. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L10933-L10949` → after: `L5040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5040) · [Before (L10933-L10949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L10933-L10949)

```diff
-       }(UU, jU);
-       return {
-         shown: (0, zF.q)(FU.view) || null !== FU.reveal,
-         tile: FU.state && FU.view && (0, pe.jsx)(RA, {
-           state: FU.state,
-           view: FU.view,
-           claiming: FU.claiming,
-           onOpen: FU.open
-         }),
-         claimFailed: FU.claimFailed && (0, pe.jsx)("div", {
-           className: "StoreNotice StoreNoticeError",
-           children: eU("dailyDrop:claimFailed")
-         }),
-         reveal: FU.reveal && (0, pe.jsx)(yA, {
-           drop: FU.reveal.drop,
-           onClose: FU.closeReveal
- ... (1 more removed lines; see GitHub link above)
+         this.$items.clear(), this._itemIndex.clear()
```

#### 179. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L10951-L11249` → after: `L5042-L5077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5042-L5077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5042-L5077) · [Before (L10951-L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L10951-L11249)

```diff
-     }
- 
-     function CA(UU) {
-       let {
-         show: jU
-       } = UU;
-       const eU = QA(jU, jU);
-       return (0, Qe.A)(jU && eU.shown, (0, Qe.B)(), (UU => {
-         (0, zF.s)("daily_drop.store_only_open", UU)
-       })), jU && eU.shown ? (0, pe.jsx)(Pj.c, {
-         className: "Store",
-         children: (0, pe.jsxs)("div", {
-           className: "StoreScroller StoreDailyDropOnly",
-           children: [eU.claimFailed, eU.tile && (0, pe.jsxs)("div", {
-             className: "StoreDailyDropOnlyTile",
-             children: [eU.tile, (0, pe.jsx)(gA, {})]
- ... (283 more removed lines; see GitHub link above)
+       forEach(ee) {
+         for (const [Pe, Ne] of this.$items) ee(Ne, Pe, this)
+       }
+       values() {
+         return this.$items.values()
+       }
+       entries() {
+         return this.$items.entries()
+       } [Symbol.iterator]() {
+         return this.$items.values()
+       }
+       get size() {
+         return this.$items.size
+       }
+       get length() {
+         return this.$items.size
+ ... (20 more added lines; see GitHub link above)
```

#### 180. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L11251-L11292` → after: `L5079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5079) · [Before (L11251-L11292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L11251-L11292)

```diff
-           if (Tl = !0, (0, Qe.o)(), xU && xU.seq !== vU.current) {
-             var UU;
-             vU.current = xU.seq, "loginResume" !== xU.source && (0, Qe.y)();
-             const jU = (0, Qe.c)(xU);
-             fU || tU(jU), VU(null !== (UU = xU.highlight) && void 0 !== UU ? UU : null);
-             const eU = "newPlayerDeal" === xU.source || "loginResume" === xU.source && void 0 !== xU.highlight && (0, PA.f)(KU).includes(xU.highlight);
-             iU((UU => eU ? UU + 1 : 0)), rU(null), "gift" === xU.mode && xU.giftRecipientName ? uU.choose(xU.giftRecipientName, "prefilled") : uU.clear(), "gift" !== xU.mode || xU.giftRecipientName || PU()
-           }
-         } else iU(0)
-       }), [FU, xU]), (0, Qe.A)(FU, xU, (UU => {
-         (0, IU.reportAnalyticsClick)({
-           id: "store.open",
-           value: UU
-         })
-       }));
-       const dU = (0, PA.I)(),
- ... (26 more removed lines; see GitHub link above)
+           return Object.assign(new tM, this)
```

#### 181. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L11294-L11385` → after: `L5081-L5084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5081-L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5081-L5084) · [Before (L11294-L11385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L11294-L11385)

```diff
-       }), [HU, FU]), (0, nU.useEffect)((() => {
-         rU(null)
-       }), [uU.query, HU]), (0, nU.useEffect)((() => {
-         if (!YU) return;
-         const UU = setTimeout((() => {
-           GU(null)
-         }), 8e3);
-         return () => {
-           clearTimeout(UU)
-         }
-       }), [YU]);
-       const jj = KU.superRankInfo,
-         ej = KU.getOwnedCosmeticPacks(),
-         nj = (0, nu.p)(uU.query),
-         Fj = (0, nu.g)({
-           mode: nj,
- ... (76 more removed lines; see GitHub link above)
+         const Pe = new tM;
+         return Pe.maxPerTick = this.maxPerTick, this.forEach((ee => {
+           Pe.add("function" === typeof ee?.clone ? ee.clone() : ee)
+         })), Pe
```

#### 182. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L11387-L11455` → after: `L5086-L5087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5086-L5087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5086-L5087) · [Before (L11387-L11455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L11387-L11455)

```diff
-       async function Rj(UU) {
-         var jU, eU;
-         if (MU.current) return;
-         rU(null), VU(null);
-         const nU = "gift" === nj ? {
-           name: (0, nu.i)(uU.recipient),
-           cosmetics: uU.recipientCosmetics
-         } : null;
-         if (nU && !nU.name) return void PU();
-         const FU = "superRank" === UU ? (0, De.q)(Date.now()).id : (0, vq.b)(UU),
-           OU = (0, Qe.i)();
-         MU.current = !0;
-         const pU = await (0, ju.l)(FU, null !== (jU = null === nU || void 0 === nU ? void 0 : nU.name) && void 0 !== jU ? jU : null, Ae.e, OU);
-         if (MU.current = !1, !pU) return;
-         BU(UU);
-         const KU = await Xe.premiumCurrencyWalletStore.purchase(FU, null !== (eU = null === nU || void 0 === nU ? void 0 : nU.name) && void 0 !== eU ? eU : null, pU, OU);
- ... (53 more removed lines; see GitHub link above)
+       _dropView(ee) {
+         pP(this, ee)
```

#### 183. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L11457-L11880` → after: `L5089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5089) · [Before (L11457-L11880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L11457-L11880)

```diff
-       var cj;
-       "superRank" === zU.kind && null !== Fj.superRank && (Sj = (0, pe.jsx)(Pj.c, {
-         ref: QU,
-         className: en()(Lj, "StoreDetailView"),
-         clearFoot: !0,
-         children: (0, pe.jsx)(zA, {
-           state: Fj.superRank.state,
-           daysLeft: Fj.superRankDaysLeft,
-           wearer: tj,
-           mode: nj,
-           giftName: zj,
-           busy: fj,
-           highlight: "superRank" === hU,
-           purchaseError: ZU,
-           onBack: () => {
-             tU(pl)
- ... (408 more removed lines; see GitHub link above)
+       _unregister() {}
```

#### 184. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L11882-L11911` → after: `L5091-L5161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5091-L5161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5091-L5161) · [Before (L11882-L11911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L11882-L11911)

```diff
-     var Gl = eU(5263),
-       hl = eU(3306),
-       Vl = eU(5400),
-       yl = eU(2113);
-     let il = null,
-       gl = 0;
-     var Ql = eU(39538),
-       Cl = eU(1215),
-       ml = eU(5232);
- 
-     function kl(UU) {
-       let {
-         count: jU,
-         claiming: eU
-       } = UU;
-       const {
- ... (14 more removed lines; see GitHub link above)
+     SP("stream", {
+       constructor: tM
+     });
+     class lM {
+       [Se] = !0;
+       _type;
+       _default = void 0;
+       _hasDefault = !1;
+       _view = void 0;
+       _unreliable = !1;
+       _patchOnly = !1;
+       _deprecated = !1;
+       _deprecatedThrows = !0;
+       _fullStateOnly = !1;
+       _stream = !1;
+       _optional = !1;
+ ... (55 more added lines; see GitHub link above)
```

#### 185. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L11915-L12030` → after: `L5165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5165) · [Before (L11915-L12030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L11915-L12030)

```diff
-       let {
-         view: jU,
-         claiming: eU
-       } = UU;
-       const {
-         t: nU
-       } = (0, wU.P)(), {
-         userContext: FU
-       } = (0, OU.b)(), {
-         config: pU,
-         state: KU,
-         tier: TU,
-         xpIntoTier: qU,
-         xpForNextTier: uU,
-         placeholder: AU
-       } = jU, lU = Date.now(), JU = (0, Vl.p)(jU, lU), WU = TU >= pU.tierCount, aU = !AU && JU && !WU && uU > 0, zU = uU > 0 && !WU ? Math.min(100, qU / uU * 100) : 100, fU = (0, Vl.h)(jU, lU);
- ... (100 more removed lines; see GitHub link above)
+       return null != ee && !0 === ee[Se]
```

#### 186. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L12039-L12090` → after: `L5169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5169) · [Before (L12039-L12090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L12039-L12090)

```diff
-       let {
-         view: jU
-       } = UU;
-       const {
-         t: eU,
-         selectedLanguage: FU
-       } = (0, wU.P)(), {
-         config: OU,
-         state: pU
-       } = jU, KU = OU.tierCount, TU = (0, Vl.p)(jU) ? (0, Gl.j)(OU, pU.xp, KU) : null, [qU, uU] = (0, nU.useState)(null), AU = (0, nU.useRef)(!0);
-       if ((0, nU.useEffect)((() => (AU.current = !0, () => {
-           AU.current = !1
-         })), []), null === TU && null === qU) return null;
-       return (0, pe.jsx)("div", {
-         className: "SeasonPassTrackUnlockAll",
-         children: (0, pe.jsx)(ll.f, {
- ... (36 more removed lines; see GitHub link above)
+       return () => new lM(ee)
```

#### 187. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L12100-L12128` → after: `L5173-L5175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5173-L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5173-L5175) · [Before (L12100-L12128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L12100-L12128)

```diff
-       const [jU, eU] = (0, nU.useState)({
-         show: UU,
-         key: 0,
-         hiddenKeys: []
-       });
-       jU.show !== UU && eU(UU ? {
-         ...jU,
-         show: UU
-       } : {
-         show: UU,
-         key: jU.key + 1,
-         hiddenKeys: [...jU.hiddenKeys, jU.key]
-       });
-       const FU = jU.hiddenKeys.length > 0;
-       return (0, nU.useEffect)((() => {
-         if (FU) return (0, Ku.c)((() => {
- ... (13 more removed lines; see GitHub link above)
+       if (sM(ee)) {
+         const Pe = ee._type;
+         throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof Pe?`use the type name instead: t.array("${Pe}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
```

#### 188. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L12141-L12200` → after: `L5181-L5203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5181-L5203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5181-L5203) · [Before (L12141-L12200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L12141-L12200)

```diff
-       var jU, eU;
-       let {
-         view: FU,
-         claimingKeys: pU,
-         hyperWaitingCount: KU,
-         onClaim: TU,
-         hidden: qU = !1
-       } = UU;
-       const {
-         t: uU
-       } = (0, wU.P)(), AU = (0, nU.useRef)(null), lU = (0, nU.useRef)(null);
-       (0, Iu.d)(lU);
-       const {
-         config: JU,
-         tier: WU,
-         xpIntoTier: aU,
- ... (44 more removed lines; see GitHub link above)
+       return new lM({
+         quantized: nP(ee)
+       })
+     }
+     const LM = Object.freeze({
+         string: QM("string"),
+         number: QM("number"),
+         boolean: QM("boolean"),
+         int8: QM("int8"),
+         uint8: QM("uint8"),
+         int16: QM("int16"),
+         uint16: QM("uint16"),
+         int32: QM("int32"),
+         uint32: QM("uint32"),
+         int64: QM("int64"),
+         uint64: QM("uint64"),
+ ... (7 more added lines; see GitHub link above)
```

#### 189. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L12202-L12328` → after: `L5205-L5206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5205-L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5205-L5206) · [Before (L12202-L12328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L12202-L12328)

```diff
-         style: qU ? nJ : void 0,
-         children: [(0, pe.jsxs)("div", {
-           className: "SeasonPassTrackLabels",
-           children: [(0, pe.jsxs)("div", {
-             className: en()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
-               SeasonPassTrackLabelWithUpsell: !fU.hasHyperRank || DU
-             }),
-             ref: lU,
-             children: [(0, pe.jsx)(Ml.b, {
-               track: "hyper",
-               name: uU("seasonPass:hyperTrack"),
-               locked: !fU.hasHyperRank
-             }), (0, pe.jsx)(vl.e, {
-               waitingCount: KU,
-               hasHyperRank: fU.hasHyperRank,
-               accruing: HU
- ... (111 more removed lines; see GitHub link above)
+         map: ee => new lM({
+           map: xM(ee)
```

#### 190. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L12330-L12377` → after: `L5208-L5209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5208-L5209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5208-L5209) · [Before (L12330-L12377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L12330-L12377)

```diff
-         "data-tier": aU,
-         children: [(0, pe.jsx)(AJ, {
-           tier: aU,
-           track: "hyper",
-           reward: nU ? jU.hyper : null,
-           tileState: wU,
-           claiming: uU,
-           ownedSuperGems: lU,
-           hyperMark: uJ(JU, wU),
-           final: eU,
-           onClaim: WU
-         }), (0, pe.jsxs)("div", {
-           className: "SeasonPassTrackRoad",
-           children: [(0, pe.jsx)(qJ, {
-             side: "left",
-             fill: OU
- ... (32 more removed lines; see GitHub link above)
+         set: ee => new lM({
+           set: xM(ee)
```

#### 191. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L12379-L12432` → after: `L5211-L5225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5211-L5225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5211-L5225) · [Before (L12379-L12432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L12379-L12432)

```diff
-         children: eU > 0 && eU < 1 && (0, pe.jsx)("span", {
-           className: "SeasonPassTrackRoadProgress",
-           style: {
-             "--seasonPassRoadFill": eU
-           }
-         })
-       })
-     }
- 
-     function uJ(UU, jU) {
-       return UU ? null : "claimed" === jU ? "bolt" : "padlock"
-     }
- 
-     function AJ(UU) {
-       let {
-         tier: jU,
- ... (38 more removed lines; see GitHub link above)
+         collection: ee => new lM({
+           collection: xM(ee)
+         }),
+         stream: ee => {
+           const Pe = new lM({
+             stream: xM(ee)
+           });
+           return Pe._stream = !0, Pe
+         },
+         quantized: RM,
+         angle: ee => RM({
+           min: 0,
+           max: 2 * Math.PI,
+           mode: "wrap",
+           bits: ee?.bits ?? 16
```

#### 192. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L12434-L12455` → after: `L5227-L5228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5227-L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5227-L5228) · [Before (L12434-L12455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L12434-L12455)

```diff
-       }) : (0, pe.jsx)("div", {
-         className: `SeasonPassTrackSlot SeasonPassTrackSlot-${eU}`
-       })
-     }
-     var lJ = eU(5417),
-       JJ = (eU(39565), eU(7286)),
-       WJ = eU(5088);
- 
-     function aJ(UU, jU) {
-       return null === UU ? {
-         name: jU("seasonPass:giftingUltraCharacter"),
-         previewUrl: null
-       } : zJ(UU)
-     }
- 
-     function zJ(UU) {
- ... (6 more removed lines; see GitHub link above)
+       }),
+       mM = -1;
```

#### 193. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L12458-L12476` → after: `L5231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5231) · [Before (L12458-L12476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L12458-L12476)

```diff
-       let {
-         className: jU,
-         onBeforeOpen: eU
-       } = UU;
-       const {
-         t: nU
-       } = (0, wU.P)();
-       return (0, me.usePurchasesAllowed)() ? (0, pe.jsxs)(dj.o, {
-         className: jU,
-         onClick: () => {
-           null === eU || void 0 === eU || eU(), (0, Qe.s)({
-             mode: "gift",
-             source: "seasonPass"
-           })
-         },
-         children: [(0, pe.jsx)(Ue.c, {
- ... (3 more removed lines; see GitHub link above)
+       return oP.register(ee), ee
```

#### 194. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L12479-L12486` → after: `L5234-L5238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5234-L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5234-L5238) · [Before (L12479-L12486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L12479-L12486)

```diff
-     function tJ(UU, jU, eU) {
-       let nU = null;
-       return null !== eU && (nU = eU.unlocked[jU] ? 0 : UU.superGems - eU.superGems), {
-         pack: UU.pack,
-         earnedBy: (0, pe.jsx)(zn.f, {
-           amount: UU.superGems
-         }),
-         toGo: nU
+     function uM() {
+       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mM;
+       return function(Pe, Ne) {
+         const Me = IP.initialize(Pe.constructor);
+         IP.setTag(Me, Ne, ee)
```

#### 195. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L12491-L12650` → after: `L5243-L5244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5243-L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5243-L5244) · [Before (L12491-L12650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L12491-L12650)

```diff
-       (0, xl.i)((0, pe.jsx)(DJ, {
-         prize: UU,
-         accruing: jU
-       }))
-     }
- 
-     function DJ(UU) {
-       let {
-         prize: {
-           pack: jU,
-           earnedBy: eU,
-           toGo: FU,
-           topPlaces: OU
-         },
-         accruing: pU
-       } = UU;
- ... (144 more removed lines; see GitHub link above)
+       const Ne = IP.initialize(ee.constructor);
+       IP.setUnreliable(Ne, Pe)
```

#### 196. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L12653-L12685` → after: `L5247-L5249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5247-L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5247-L5249) · [Before (L12653-L12685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L12653-L12685)

```diff
-     function SJ(UU) {
-       let {
-         prize: jU,
-         accruing: eU
-       } = UU;
-       const {
-         t: nU
-       } = (0, wU.P)(), FU = aJ(jU.pack, nU);
-       return (0, pe.jsxs)("button", {
-         type: "button",
-         className: en()("SeasonGiftingExplainerPrize", {
-           SeasonGiftingExplainerPrizeUltra: null === jU.pack
-         }),
-         onClick: () => {
-           HJ(jU, eU)
-         },
- ... (17 more removed lines; see GitHub link above)
+     function XM(ee, Pe) {
+       const Ne = IP.initialize(ee.constructor);
+       IP.setPatchOnly(Ne, Pe)
```

#### 197. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L12692-L12775` → after: `L5252-L5254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5252-L5254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5252-L5254) · [Before (L12692-L12775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L12692-L12775)

```diff
-     function oJ(UU) {
-       var jU, eU;
-       let {
-         leaderboard: nU,
-         config: FU,
-         accruing: pU
-       } = UU;
-       const {
-         t: KU
-       } = (0, wU.P)(), TU = (0, JJ.h)(nU), qU = (0, WJ.d)((0, cJ.f)(FU).pack), {
-         userContext: uU
-       } = (0, OU.b)(), AU = (0, cJ.g)(FU.tiers, nU.own.superGems, uU.playerHasRank("developer"), !0 === nU.totalsForAll) ? nU.own.superGems : null, lU = FU.tiers.length, JU = void 0 !== nU.around && nU.around.length > 0 ? nU.around : null, WU = null !== JU && JU[0].rank > (null ! … [truncated]
-       return (0, pe.jsxs)(Fn.c, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
- ... (68 more removed lines; see GitHub link above)
+     function dM(ee, Pe) {
+       const Ne = IP.initialize(ee.constructor);
+       IP.setFullStateOnly(Ne, Pe)
```

#### 198. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L12778-L12833` → after: `L5257-L5290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5257-L5290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5257-L5290) · [Before (L12778-L12833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L12778-L12833)

```diff
-     function EJ(UU) {
-       let {
-         entry: jU,
-         totalsForAll: eU,
-         config: nU,
-         accruing: FU,
-         topPackUrl: OU,
-         lastTier: pU
-       } = UU;
-       const {
-         t: KU
-       } = (0, wU.P)();
-       return (0, pe.jsxs)("li", {
-         className: en()("SeasonGiftingRow", {
-           SeasonGiftingRowOwn: jU.isOwn,
-           SeasonGiftingRowTop: null !== jU.topPlace
- ... (40 more removed lines; see GitHub link above)
+     function VM(ee, Pe) {
+       return function(Ne, Me) {
+         const qe = Ne.constructor;
+         if (!ee) throw new Error(`${qe.name}: @type() reference provided for "${Me}" is undefined. Make sure you don't have any circular dependencies.`);
+         ee = GP(ee, `${qe.name}.${Me}`), oP.register(qe);
+         const ye = Object.getPrototypeOf(qe)[Symbol.metadata],
+           Ye = IP.initialize(qe);
+         let te = Ye[Me];
+         if (void 0 !== Ye[te]) {
+           if (Ye[te].deprecated) return;
+           if (void 0 !== Ye[te].type) {
+             const ee = new Error(`@colyseus/schema: Duplicate '${Me}' definition on '${qe.name}'.\nCheck @type() annotation`);
+             throw new Error(`${ee.message} ${ee.stack.split("\n")[4].trim()}`)
+           }
+         } else te = Ye[ze] ?? (ye && ye[ze]) ?? -1, te++;
+         if (Pe && Pe.manual) IP.addField(Ye, te, Me, ee, {
+ ... (18 more added lines; see GitHub link above)
```

#### 199. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L12836` → after: `L5293-L5307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5293-L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5293-L5307) · [Before (L12836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L12836)

```diff
-       seasonGifting1GiftBot: "robot"
+       number: "number",
+       int8: "number",
+       uint8: "number",
+       int16: "number",
+       uint16: "number",
+       int32: "number",
+       uint32: "number",
+       int64: "number",
+       uint64: "number",
+       float32: "number",
+       float64: "number",
+       bigint64: "bigint",
+       biguint64: "bigint",
+       string: "string",
+       boolean: "boolean"
```

#### 200. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L12839-L12864` → after: `L5310-L5338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5310-L5338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5310-L5338) · [Before (L12839-L12864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L12839-L12864)

```diff
-     function ZJ(UU) {
-       let {
-         topPlace: jU,
-         config: eU,
-         accruing: nU
-       } = UU;
-       const {
-         t: FU
-       } = (0, wU.P)(), pU = (0, OU.b)().userContext.getOwnedCosmeticPacks();
-       if (null === jU) return null;
-       const KU = [];
-       1 === jU && KU.push({
-         key: "ultra",
-         name: FU("seasonPass:giftingUltraCharacter"),
-         previewUrl: null,
-         icon: "crown",
- ... (10 more removed lines; see GitHub link above)
+     function SM(ee, Pe, Ne, Me) {
+       let ye;
+       return ye = Me ? function(ee, Pe, Ne, Me) {
+         const ye = Me.constructor === NM,
+           Ye = Me.constructor === qM;
+         return function(ee) {
+           const Me = this[Fe],
+             te = Me[Pe];
+           if (ee !== te) {
+             if (void 0 !== ee && null !== ee) {
+               if (!ye || ee instanceof NM)
+                 if (!Ye || ee instanceof qM) ee[ue] = Ne;
+                 else {
+                   const Pe = new qM;
+                   if (Pe[ue] = Ne, ee instanceof Map) ee.forEach(((ee, Ne) => Pe.set(Ne, ee)));
+                   else
+ ... (13 more added lines; see GitHub link above)
```

#### 201. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L12866-L13175` → after: `L5340-L5355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5340-L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5340-L5355) · [Before (L12866-L13175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L12866-L13175)

```diff
-         of TU)
-         if (jU <= wU) {
-           var qU;
-           const UU = zJ(OU);
-           KU.push({
-             key: OU,
-             name: UU.name,
-             previewUrl: UU.previewUrl,
-             icon: null !== (qU = BJ[OU]) && void 0 !== qU ? qU : null,
-             prize: {
-               pack: OU,
-               earnedBy: FU("seasonPass:giftingTopPlaces", {
-                 places: wU
-               }),
-               toGo: pU.includes(OU) ? 0 : null,
-               topPlaces: wU
- ... (294 more removed lines; see GitHub link above)
+       }(0, Pe, Ne, Me) : "string" === typeof Ne ? function(ee, Pe, Ne) {
+         const Me = FM[Ne],
+           ye = "string" === Ne,
+           Ye = "boolean" === Ne;
+         return function(Ne) {
+           const te = this[Fe],
+             se = te[Pe];
+           if (Ne !== se) {
+             if (void 0 !== Ne && null !== Ne) {
+               if (!Ye && void 0 !== Me && typeof Ne !== Me && (!ye || null !== Ne)) {
+                 const Pe = Ne && Ne.constructor ? ` (${Ne.constructor.name})` : "";
+                 throw new aN(`a '${Me}' was expected, but '${JSON.stringify(Ne)}'${Pe} was provided in ${this.constructor.name}#${ee}`)
+               }
+               this.constructor[le](this[he], Pe, qe.ADD)
+             } else void 0 !== se && null !== se && this[he].delete(Pe);
+             te[Pe] = Ne
```

#### 202. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13178-L13198` → after: `L5358-L5393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5358-L5393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5358-L5393) · [Before (L13178-L13198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13178-L13198)

```diff
-         return il
-       }(TU.getPlayerRanks().includes("hyper"));
-       return (0, pe.jsxs)(Pj.c, {
-         className: "SeasonPassScreen",
-         style: jU ? void 0 : nJ,
-         bleed: !0,
-         children: [null === qU && "loading" === FU.status && (0, pe.jsx)(je.e, {}), null === qU && "error" === FU.status && (0, pe.jsx)(gJ, {}), "noSeason" === FU.status && (0, pe.jsx)("div", {
-           className: "SeasonPassScreenNotice",
-           children: (0, pe.jsx)("p", {
-             className: "SeasonPassScreenMessage",
-             children: (0, qq.d)(eU)
-           })
-         }), null !== qU && (0, pe.jsx)(CJ, {
-           show: jU,
-           view: qU,
-           claimingKeys: "loaded" === FU.status ? FU.claimingKeys : QJ,
- ... (5 more removed lines; see GitHub link above)
+       }(ee, Pe, Ne) : UP(Ne) ? function(ee, Pe, Ne) {
+         return function(Me) {
+           const ye = this[Fe],
+             Ye = ye[Pe];
+           if (void 0 !== Me && null !== Me) {
+             if ("number" !== typeof Me) throw new aN(`a 'number' was expected, but '${JSON.stringify(Me)}' was provided in ${this.constructor.name}#${ee}`);
+             if ((Me = EP(Ne, wP(Ne, Me))) === Ye) return;
+             this.constructor[le](this[he], Pe, qe.ADD)
+           } else {
+             if (Me === Ye) return;
+             void 0 !== Ye && null !== Ye && this[he].delete(Pe)
+           }
+           ye[Pe] = Me
+         }
+       }(ee, Pe, Ne.quantized) : function(ee, Pe, Ne) {
+         return function(Me) {
+ ... (20 more added lines; see GitHub link above)
```

#### 203. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13202-L13210` → after: `L5397-L5408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5397-L5408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5397-L5408) · [Before (L13202-L13210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13202-L13210)

```diff
-       const {
-         t: UU
-       } = (0, wU.P)();
-       return (0, pe.jsx)(IJ, {
-         message: UU("seasonPass:errorLoad"),
-         onRetry: () => {
-           Qp.e.retry()
-         }
-       })
+       let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       return function(Pe, Ne) {
+         const Me = IP.initialize(Pe.constructor);
+         IP.setDeprecated(Me, Ne), ee && (Me[Ze] ??= {}, Me[Ze][Ne] = {
+           get: function() {
+             throw new Error(`${Ne} is deprecated.`)
+           },
+           set: function(ee) {},
+           enumerable: !1,
+           configurable: !0
+         }, Object.defineProperty(Pe, Ne, Me[Ze][Ne]))
+       }
```

#### 204. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13212` → after: `L5410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5410) · [Before (L13212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13212)

```diff
-     const QJ = new Set;
+     let jM = !1;
```

#### 205. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13214-L13307` → after: `L5412-L5415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5412-L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5412-L5415) · [Before (L13214-L13307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13214-L13307)

```diff
-     function CJ(UU) {
-       let {
-         show: jU,
-         view: eU,
-         claimingKeys: FU,
-         loadFailed: OU,
-         tab: pU,
-         onTabChange: KU
-       } = UU;
-       const {
-         t: TU
-       } = (0, wU.P)(), qU = eU.config.gifting, uU = null !== qU && "gifting" === pU, AU = eU.config.tiers.filter((UU => "needsHyper" === eU.tileState({
-         tier: UU.tier,
-         track: "hyper"
-       }))).length, lU = FU.size > 0, JU = (0, lJ.z)(), WU = (0, nU.useRef)({
-         view: eU,
- ... (78 more removed lines; see GitHub link above)
+     function KM(ee, Pe, Ne) {
+       jM || (jM = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
+       for (let Me in Pe) VM(Pe[Me], Ne)(ee.prototype, Me);
+       return ee
```

#### 206. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13311-L13315` → after: `L5418-L5508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5418-L5508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5418-L5508) · [Before (L13311-L13315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13311-L13315)

```diff
-     function kJ() {
-       return (0, pe.jsx)(mJ.c, {
-         source: "menuWallet",
-         className: "MenuBarWallet"
-       })
+     function zM(ee, Pe) {
+       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kM;
+       if (null == ee || "object" !== typeof ee) throw new Error(`schema(): first argument must be a fields object (got ${typeof ee}).`);
+       const Me = {},
+         qe = {},
+         ye = {},
+         Ye = {},
+         te = (ee, Pe) => {
+           if (Pe.hasDefault)((ee, Pe) => {
+             "function" === typeof Pe ? Ye[ee] = Pe : Pe && "function" === typeof Pe.clone ? Ye[ee] = () => Pe.clone() : ye[ee] = Pe
+           })(ee, Pe.default);
+           else if (!Pe.optional) {
+             const Ne = function(ee) {
+               if (ee && "object" === typeof ee) {
+                 if (void 0 !== ee.array) return () => new NM;
+                 if (void 0 !== ee.map) return () => new qM;
+ ... (75 more added lines; see GitHub link above)
```

#### 207. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13320-L13326` → after: `L5512-L5526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5512-L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5512-L5526) · [Before (L13320-L13326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13320-L13326)

```diff
-       let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       return eU => (0, pe.jsxs)(pe.Fragment, {
-         children: [(0, pe.jsx)("span", {
-           className: eU,
-           children: UU
-         }), jU]
-       })
+       const Pe = ee[he].root,
+         Ne = {
+           ops: {},
+           refs: []
+         };
+       let Me = Pe.changes.next;
+       for (; Me;) {
+         const ee = Me.changeTree;
+         void 0 !== ee ? (Ne.refs.push(`refId#${ee.ref[te]}`), ee.forEach(((ee, Pe) => {
+           if (ee < 0 || !Pe) return;
+           const Me = qe[Pe];
+           Ne.ops[Me] || (Ne.ops[Me] = 0), Ne.ops[Me]++
+         })), Me = Me.next) : Me = Me.next
+       }
+       return Ne
```

#### 208. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13328-L13330` → after: `L5528-L5720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5528-L5720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5528-L5720) · [Before (L13328-L13330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13328-L13330)

```diff
- 
-     function MJ(UU) {
-       return (0, WU.l)((0, WU.t)(UU))
+     class kM {
+       static[se] = AN;
+       static[Qe] = iN;
+       [te];
+       [Fe];
+       static initialize(ee) {
+         Object.defineProperty(ee, he, {
+           value: new DN(ee),
+           enumerable: !1,
+           writable: !0
+         }), ee[Fe] = []
+       }
+       static initializeForDecoder() {
+         const ee = Object.create(this.prototype);
+         return vN(ee), ee[Fe] = [], ee
+       }
+ ... (177 more added lines; see GitHub link above)
```

#### 209. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13332-L13397` → after: `L5722-L5735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5722-L5735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5722-L5735) · [Before (L13332-L13397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13332-L13397)

```diff
- 
-     function xJ() {
-       const {
-         t: UU
-       } = (0, wU.P)(), {
-         gameState: jU
-       } = (0, lU.p)(["gameState"]), eU = (0, Qp.l)(), nU = Vq(), FU = !!(0, KU.h)("canCustomiseChar"), OU = Qq(), pU = "inGame" === jU, qU = UU => () => {
-         JU.d.openPage(UU)
-       }, uU = [{
-         key: MJ(zU.q.SETTINGS),
-         page: zU.q.SETTINGS,
-         seasonPassTab: null,
-         icon: "gear",
-         title: UU("general:settings"),
-         name: bJ(UU("general:settings")),
-         open: qU(zU.q.SETTINGS),
- ... (50 more removed lines; see GitHub link above)
+     ye(kM);
+     const DM = {
+       value: 0,
+       enumerable: !1,
+       writable: !0
+     };
+     class JM {
+       types;
+       nextUniqueId = 0;
+       changeTrees = {};
+       get refCount() {
+         const ee = {};
+         for (const Pe in this.changeTrees) ee[Pe] = this.changeTrees[Pe].refCount;
+         return ee
```

#### 210. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13399-L13415` → after: `L5737-L5850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5737-L5850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5737-L5850) · [Before (L13399-L13415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13399-L13415)

```diff
-       if (lq) {
-         const {
-           Label: UU,
-           Shown: jU
-         } = lq;
-         uU.push({
-           key: MJ(zU.z),
-           page: zU.z,
-           seasonPassTab: null,
-           icon: "trophy",
-           title: null,
-           name: jU => (0, pe.jsx)(UU, {
-             nameClassName: jU
-           }),
-           open: qU(zU.z),
-           Shown: jU
- ... (1 more removed lines; see GitHub link above)
+       changes = {
+         next: void 0,
+         tail: void 0,
+         nextPosition: 0
+       };
+       unreliableChanges = {
+         next: void 0,
+         tail: void 0,
+         nextPosition: 0
+       };
+       pendingFilterRefresh = [];
+       enqueueFilterRefresh(ee) {
+         this.types.hasFilters && (ee.flags & WN || (ee.flags |= WN, this.pendingFilterRefresh.push(ee)))
+       }
+       _nodePool = [];
+       _nextViewId = 0;
+ ... (98 more added lines; see GitHub link above)
```

#### 211. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13440-L13452` → after: `L5854-L5858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5854-L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5854-L5858) · [Before (L13440-L13452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13440-L13452)

```diff
-     function vJ(UU) {
-       let {
-         entry: jU,
-         children: eU
-       } = UU;
-       const {
-         Shown: nU
-       } = jU;
-       return null === nU ? (0, pe.jsx)(pe.Fragment, {
-         children: eU
-       }) : (0, pe.jsx)(nU, {
-         children: eU
-       })
+     function vM(ee, Pe) {
+       if (-1 === Pe || Pe >= ee.length) return !1;
+       const Ne = ee.length - 1;
+       for (let Me = Pe; Me < Ne; Me++) ee[Me] = ee[Me + 1];
+       return ee.length = Ne, !0
```

#### 212. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13456` → after: `L5862-L5874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5862-L5874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5862-L5874) · [Before (L13456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13456)

```diff
-       return UU.page === jU && (null === UU.seasonPassTab || UU.seasonPassTab === eU)
+       const Me = ~Ne,
+         qe = ee.changeTrees;
+       for (const ye in qe) {
+         const ee = qe[ye],
+           Ne = ee.visibleViews;
+         void 0 !== Ne && Pe < Ne.length && (Ne[Pe] &= Me);
+         const Ye = ee.subscribedViews;
+         void 0 !== Ye && Pe < Ye.length && (Ye[Pe] &= Me);
+         const te = ee.tagViews;
+         void 0 !== te && te.forEach((ee => {
+           Pe < ee.length && (ee[Pe] &= Me)
+         }))
+       }
```

#### 213. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13458-L13462` → after: `L5876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5876) · [Before (L13458-L13462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13458-L13462)

```diff
-     var dJ = eU(1466);
-     const UW = ["full", "named", "compact", "icons"];
- 
-     function jW(UU) {
-       var jU;
+     const AM = new FinalizationRegistry((ee => {
```

#### 214. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13464-L13467` → after: `L5878-L5881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5878-L5881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5878-L5881) · [Before (L13464-L13467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13464-L13467)

```diff
-         entry: eU,
-         open: nU,
-         joined: FU,
-         inGame: OU
+         root: Pe,
+         id: Ne,
+         slot: Me,
+         bit: qe
```

#### 215. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13469-L13506` → after: `L5883-L5886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5883-L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5883-L5886) · [Before (L13469-L13506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13469-L13506)

```diff
-       const pU = {
-           ...OU ? {
-             role: "button"
-           } : (0, dj.jb)({
-             focusOnClick: !1
-           }),
-           ...sJ.e
-         },
-         KU = (0, lw.h)((UU => {
-           (0, dj.eb)(UU.currentTarget), nU || eU.open()
-         }), "pointerup");
-       return (0, pe.jsxs)("div", {
-         ...pU,
-         ...(0, IU.getAnalyticsClickAttributes)({
-           id: "menu.page_tab",
-           value: eU.key
- ... (22 more removed lines; see GitHub link above)
+       pM(Pe, Me, qe), Pe.activeViews.delete(Ne);
+       for (const ye of Pe.streamTrees) ye._dropView(Ne);
+       Pe.releaseViewId(Ne)
+     }));
```

#### 216. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13509-L13541` → after: `L5889-L6049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR5889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L5889-L6049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L5889-L6049) · [Before (L13509-L13541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13509-L13541)

```diff
-       let {
-         page: jU
-       } = UU;
-       const {
-         t: eU
-       } = (0, wU.P)(), {
-         gameState: FU
-       } = (0, lU.p)(["gameState"]), OU = xJ(), pU = (0, hl.g)(), [KU, TU] = (0, nU.useState)(null), [qU, uU] = (0, nU.useState)(null);
-       ! function(UU, jU) {
-         (0, nU.useLayoutEffect)((() => {
-           if (!UU || !jU) return;
-           const eU = UU.parentElement,
-             nU = () => jU.offsetWidth <= UU.clientWidth + 1,
-             FU = new ResizeObserver((() => {
-               var UU;
-               if ((0, dJ.s)(window.innerWidth, window.innerHeight)) return void(eU.dataset.pageTabs = "dropdown");
- ... (17 more removed lines; see GitHub link above)
+       if (void 0 === ee) return "undefined";
+       if (null === ee) return "null";
+       const Pe = typeof ee;
+       return "string" === Pe ? JSON.stringify(ee.length > 30 ? `${ee.slice(0,30)}\u2026` : ee) : "object" !== Pe && "function" !== Pe ? `${Pe} ${String(ee)}` : Array.isArray(ee) ? `Array(${ee.length})` : ee.constructor?.name ?? "Object"
+     }
+     class UM {
+       iterable;
+       items;
+       id = -1;
+       _root;
+       _slot = 0;
+       _bit = 0;
+       changes = new Map;
+       constructor() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         this.iterable = ee, ee && (this.items = [])
+ ... (145 more added lines; see GitHub link above)
```

#### 217. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13543-L13565` → after: `L6051-L6232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6051-L6232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6051-L6232) · [Before (L13543-L13565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13543-L13565)

```diff
-         }), [UU, jU])
-       }(KU, qU);
-       const AU = "inGame" === FU;
-       return (0, pe.jsx)("div", {
-         ref: TU,
-         className: "MenuPageTabs",
-         children: (0, pe.jsx)("div", {
-           ref: uU,
-           className: "MenuPageTabsRow",
-           role: "group",
-           "aria-label": eU("settingsMenu:menuPages"),
-           "data-pad-tabs": "1",
-           children: OU.map(((UU, eU) => (0, pe.jsx)(vJ, {
-             entry: UU,
-             children: (0, pe.jsx)(jW, {
-               entry: UU,
- ... (7 more removed lines; see GitHub link above)
+           ee.isNew ? (this.markVisible(ee), this._markSubtreeVisible(ee, Pe)) : this._add(ee.ref, Pe, !1, !1)
+         }))
+       }
+       addParentOf(ee, Pe) {
+         const Ne = ee.parent[he],
+           Me = ee.parentIndex;
+         this.isVisible(Ne) || this.markVisible(Ne);
+         const ye = Ne.parent?.[he];
+         if (ye && this.addParentOf(Ne, Pe), Ne.hasFilteredFields && Ne.getChange(Me) !== qe.DELETE) {
+           let ye = this.changes.get(Ne.ref[te]);
+           void 0 === ye && (ye = new Map, this.changes.set(Ne.ref[te], ye));
+           const Ye = Ne.encDescriptor.tags[Me];
+           void 0 !== Ye && Ye !== mM && 0 !== (Ye & Pe) && this.addTag(Ne, Pe), ye.set(Ne.isArray ? ee : Me, qe.ADD)
+         }
+       }
+       _touchAncestorsOf(ee) {
+ ... (166 more added lines; see GitHub link above)
```

#### 218. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13570-L13576` → after: `L6236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6236) · [Before (L13570-L13576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13570-L13576)

```diff
-       let {
-         entryKey: jU,
-         onCount: eU
-       } = UU;
-       return (0, nU.useEffect)((() => (eU(jU, 1), () => {
-         eU(jU, -1)
-       })), [jU, eU]), null
+       ee.structSwitchEmitted || (ee.shouldEmitSwitch && (ee.buffer[ee.it.offset++] = 255, PP.number(ee.buffer, ee.ref[te], ee.it)), ee.structSwitchEmitted = !0)
```

#### 219. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13579-L13600` → after: `L6239-L6240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6239-L6240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6239-L6240) · [Before (L13579-L13600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13579-L13600)

```diff
-     function OW(UU) {
-       let {
-         entry: jU,
-         onTouchPick: eU
-       } = UU;
-       const nU = (0, lw.h)((() => {
-         eU(jU)
-       }), "pointerup");
-       return (0, pe.jsxs)("div", {
-         ...sJ.e,
-         onPointerDown: UU => {
-           sJ.e.onPointerDown(UU), nU.onPointerDown(UU)
-         },
-         onPointerUp: UU => {
-           sJ.e.onPointerUp(UU), nU.onPointerUp(UU)
-         },
- ... (6 more removed lines; see GitHub link above)
+     function EM(ee, Pe) {
+       gM(ee, Pe, qe.ADD)
```

#### 220. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13603-L13687` → after: `L6243-L6250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6243-L6250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6243-L6250) · [Before (L13603-L13687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13603-L13687)

```diff
-     function pW(UU) {
-       var jU, eU;
-       let {
-         page: FU
-       } = UU;
-       const {
-         t: OU
-       } = (0, wU.P)(), {
-         gameState: pU
-       } = (0, lU.p)(["gameState"]), KU = xJ(), TU = (0, hl.g)(), qU = (0, nU.useRef)(null), [uU, AU] = (0, nU.useState)((() => new Map)), JU = (0, nU.useCallback)(((UU, jU) => {
-         AU((eU => {
-           var nU;
-           return new Map(eU).set(UU, (null !== (nU = eU.get(UU)) && void 0 !== nU ? nU : 0) + jU)
-         }))
-       }), []);
-       (0, nU.useEffect)((() => {
- ... (69 more removed lines; see GitHub link above)
+     function TM(ee, Pe) {
+       if (Pe._fullSyncGen === ee.gen) return;
+       Pe._fullSyncGen = ee.gen;
+       if (!ee.hasView || ee.view.isChangeTreeVisible(Pe)) {
+         const Ne = Pe.encDescriptor;
+         ee.changeTree = Pe, ee.ref = Pe.ref, ee.encoder = Ne.encoder, ee.filter = Ne.filter, ee.metadata = Ne.metadata, ee.treeIsFiltered = Pe.isFiltered, ee.isSchema = Ne.isSchema, ee.filterBitmask = Ne.filterBitmask, ee.tags = Ne.tags, ee.structSwitchEmitted = !1, ee.shouldEmit … [truncated]
+       }
+       HN(Pe, ee, oM)
```

#### 221. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13699-L13700` → after: `L6253-L6254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6253-L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6253-L6254) · [Before (L13699-L13700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13699-L13700)

```diff
-     function JW() {
-       JU.d.openPage(zU.q.WORLD_CODE)
+     function oM(ee, Pe, Ne) {
+       TM(ee, Pe)
```

#### 222. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13703-L13704` → after: `L6257-L6264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6257-L6264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6257-L6264) · [Before (L13703-L13704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13703-L13704)

```diff
-     function WW() {
-       null === JU.d.topDialog() ? JU.d.close() : JU.d.closePage(zU.q.WORLD_CODE)
+     function gM(ee, Pe, Ne) {
+       if (Pe < 0) {
+         if (ee.treeIsFiltered !== ee.emitFiltered) return;
+         return wM(ee), void(ee.buffer[ee.it.offset++] = 255 & Math.abs(Pe))
+       }
+       if ((ee.isSchema ? ee.treeIsFiltered || (Pe < 32 ? 0 !== (ee.filterBitmask & 1 << Pe) : void 0 !== ee.tags[Pe]) : ee.treeIsFiltered) !== ee.emitFiltered) return;
+       const Me = ee.isEncodeAll ? qe.ADD : Ne;
+       void 0 !== Me && (void 0 === ee.filter || ee.filter(ee.ref, Pe, ee.view)) && (wM(ee), ee.encoder(ee.self, ee.buffer, ee.changeTree, Pe, Me, ee.it, ee.isEncodeAll, ee.hasView, ee.metadata))
```

#### 223. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13726-L13729` → after: `L6267-L6269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6267-L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6267-L6269) · [Before (L13726-L13729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13726-L13729)

```diff
-     function tW() {
-       return (0, uq.d)() ? Promise.all([eU.e(275), eU.e(320), eU.e(273), eU.e(324), eU.e(358), eU.e(357)]).then((() => eU(44955))).then((UU => {
-         fW = UU.default
-       })) : Promise.resolve()
+     function GM(ee, Pe) {
+       const Ne = new Uint8Array(ee.length + Pe.length);
+       return Ne.set(ee, 0), Ne.set(Pe, ee.length), Ne
```

#### 224. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13731-L13775` → after: `L6271-L6339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6271-L6339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6271-L6339) · [Before (L13731-L13775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13731-L13775)

```diff
-     const HW = (0, nU.memo)((function() {
-       var UU, jU, eU;
-       const {
-         t: pU
-       } = (0, wU.P)(), {
-         gameState: KU,
-         crosshairGameView: qU,
-         everythingMenuOverLoadingScreen: uU,
-         worldPanelHud: AU
-       } = (0, lU.p)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), fU = function() {
-         const [UU, jU] = (0, nU.useState)((() => lU.e.get("clientEscMenuOptions").legacyNavigationBar));
-         return (0, aU.f)("appManagerUpdated|clientEscMenuOptions", (UU => {
-           jU(UU.legacyNavigationBar)
-         })), UU
-       }(), HU = (0, JU.i)(), DU = (0, AW.b)(HU), RU = (0, WU.r)(DU), LU = (0, WU.k)(DU), SU = (0, WU.e)(HU), cU = "inGame" === KU, {
-         userContext: NU
- ... (29 more removed lines; see GitHub link above)
+     class rM {
+       static BUFFER_SIZE = 16384;
+       sharedBuffer = new Uint8Array(rM.BUFFER_SIZE);
+       context;
+       state;
+       root;
+       constructor(ee, Pe) {
+         this.context = oP.cache(ee.constructor), this.root = Pe ?? new JM(this.context), this.setState(ee)
+       }
+       setState(ee) {
+         this.state = ee, this.state[he].setRoot(this.root)
+       }
+       _encodeCtx = {
+         self: void 0,
+         buffer: void 0,
+         it: void 0,
+ ... (53 more added lines; see GitHub link above)
```

#### 225. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13777-L13805` → after: `L6341-L6536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6341-L6536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6341-L6536) · [Before (L13777-L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13777-L13805)

```diff
-       }), [gU]), (0, wW.b)("EverythingMenuShown", hU), (0, wW.b)("EverythingMenuCoversPage", gU);
-       const CU = (0, nU.useRef)(null),
-         mU = hU && cU;
-       (0, TW.d)(CU, mU && LU, ".PauseMenuLeave", "leave"), (0, TW.d)(CU, mU, ".EverythingMenuBody", "menu");
-       const kU = null !== RU && !ZU,
-         sU = kU && RU !== zU.q.WORLD_CODE && fU,
-         [bU, MU] = (0, nU.useState)(null),
-         [xU, vU] = (0, nU.useState)(null),
-         PU = (0, nU.useMemo)((() => ({
-           page: bU,
-           tabs: xU,
-           body: YU,
-           pageTabs: sU
-         })), [bU, xU, sU]),
-         [dU, Uj] = (0, nU.useState)(0),
-         jj = dU > 0;
- ... (13 more removed lines; see GitHub link above)
+         return qe || ye || !this._isStreamBroadcastMode || this._emitStreamBroadcast(Ne, ee), ee.offset > Ne.byteLength ? (Ne = this._resizeBuffer(Ne, ee.offset), ee.offset = Me, this._encodeChannel(ee, Pe, Ne, Me, qe)) : Ne.subarray(0, ee.offset)
+       }
+       encodeFullSync(ee, Pe, Ne, Me) {
+         let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ee.offset;
+         this.root.pendingFilterRefresh.length > 0 && YN(this.root);
+         const ye = void 0 !== Me,
+           Ye = this.state[he],
+           te = this._encodeCtx;
+         return te.self = this, te.buffer = Pe, te.it = ee, te.view = Me, te.isEncodeAll = !0, te.hasView = ye, te.emitFiltered = Ne, te.gen = ++this._fullSyncGen, te.initialOffset = qe, te.rootChangeTree = Ye, TM(te, Ye), ee.offset > Pe.byteLength ? (Pe = this._resizeBuffer(Pe, e … [truncated]
+       }
+       _resizeBuffer(ee, Pe) {
+         const Ne = Math.ceil(Pe / rM.BUFFER_SIZE) * rM.BUFFER_SIZE,
+           Me = new Uint8Array(Ne);
+         return Me.set(ee), ee === this.sharedBuffer && (this.sharedBuffer = Me), Me
+       }
+       encodeAll() {
+ ... (180 more added lines; see GitHub link above)
```

#### 226. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13807-L13810` → after: `L6538-L6644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6538-L6644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6538-L6644) · [Before (L13807-L13810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13807-L13810)

```diff
-               if (RU === zU.q.SETTINGS) {
-                 JU.d.back();
-                 const UU = JU.d.stack();
-                 if (UU.length > 0 && !(0, WU.k)(UU)) return
+               const Pe = ye[te];
+               let Ne = ee.changes.get(Pe);
+               void 0 === Ne && (Ne = new Map, ee.changes.set(Pe, Ne));
+               const Me = le.metadata;
+               le.forEachLive((ee => {
+                 IP.hasUnreliableAtIndex(Me, ee) || Ne.set(ee, qe.ADD)
+               }))
+             }
+             Ye.delete(Me), He.add(Me)
+           }
+         }
+       }
+       discardChanges() {
+         const ee = this.root.changes;
+         let Pe = ee.next;
+         const Ne = this.root;
+ ... (91 more added lines; see GitHub link above)
```

#### 227. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13812-L13969` → after: `L6646-L6663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6646-L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6646-L6663) · [Before (L13812-L13969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13812-L13969)

```diff
-               jU()
-             } else JU.d.back()
-           },
-           children: (0, pe.jsx)(dj.l, {
-             className: "EverythingMenuCloseButton",
-             padBack: null === oU
-           })
-         });
-       return (0, pe.jsx)(bp.c, {
-         showing: SU,
-         globallyUniqueKey: wq.d,
-         alwaysMountChildren: !0,
-         keepsMovement: ZU,
-         doGameplayStartStopOnShow: cU && RU !== zU.q.WORLD_CODE,
-         children: (0, pe.jsx)(xp.e, {
-           className: en()("EverythingMenuContainer", {
- ... (142 more removed lines; see GitHub link above)
+             } else "function" === typeof Pe[ue] && Array.from(Pe.values()).forEach((ee => {
+               const Pe = ee[te];
+               void 0 === Pe || this.deletedRefs.has(Pe) || this.removeRef(Pe)
+             }));
+           this.refs.delete(ee), delete this.refCount[ee], delete this.callbacks[ee]
+         })), this.deletedRefs.clear()
+       }
+       addCallback(ee, Pe, Ne) {
+         if (void 0 === ee) {
+           const ee = "number" === typeof Pe ? qe[Pe] : Pe;
+           throw new Error(`Can't addCallback on '${ee}' (refId is undefined)`)
+         }
+         return this.callbacks[ee] || (this.callbacks[ee] = {}), this.callbacks[ee][Pe] || (this.callbacks[ee][Pe] = []), this.callbacks[ee][Pe].push(Ne), () => this.removeCallback(ee, Pe, Ne)
+       }
+       removeCallback(ee, Pe, Ne) {
+         const Me = this.callbacks?.[ee]?.[Pe]?.indexOf(Ne);
+ ... (2 more added lines; see GitHub link above)
```

#### 228. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13971-L14007` → after: `L6665-L6747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6665-L6747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6665-L6747) · [Before (L13971-L14007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L13971-L14007)

```diff
-     const qU = FU
-   },
-   39523: (UU, jU, eU) => {
-     eU.d(jU, {
-       d: () => WU,
-       f: () => zU
-     });
-     eU(39530);
-     var nU = eU(70),
-       FU = eU(1406),
-       OU = eU.n(FU),
-       pU = eU(1527),
-       KU = eU(1621),
-       TU = eU(1979),
-       wU = eU(4691),
-       qU = eU(1899),
- ... (21 more removed lines; see GitHub link above)
+     class IM {
+       context;
+       state;
+       root;
+       currentRefId = 0;
+       Bp;
+       resyncVisited = null;
+       resyncDamaged = !1;
+       constructor(ee, Pe) {
+         this.setState(ee), this.context = Pe || new oP(ee.constructor)
+       }
+       setState(ee) {
+         this.state = ee, this.root = new fM, this.root.addRef(0, ee)
+       }
+       decode(ee) {
+         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
+ ... (67 more added lines; see GitHub link above)
```

#### 229. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14010-L14079` → after: `L6778-L6829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6778-L6829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6778-L6829) · [Before (L14010-L14079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14010-L14079)

```diff
-     function aU(UU) {
-       let {
-         offered: jU,
-         needsLogin: eU,
-         busy: nU,
-         highlight: FU,
-         lit: wU,
-         onBuy: qU
-       } = UU;
-       const {
-         t: WU
-       } = (0, pU.P)(), {
-         pack: aU
-       } = jU, zU = (0, AU.f)(jU.package), fU = WU("newPlayerDeal:split", {
-         usual: aU.usualGems.toLocaleString(),
-         bonus: (aU.gems - aU.usualGems).toLocaleString()
- ... (54 more removed lines; see GitHub link above)
+       function Ye(ee, Ne) {
+         let se = Ne.instance?.constructor[Symbol.metadata] || ee,
+           Qe = Ne.instance && "function" === typeof Ne.instance.forEach || ee && !kM.is(ee);
+         if (se && !Qe) {
+           const ee = function(ee, qe, Ye, le) {
+             return le && void 0 !== Ne.instance[qe] && !Me.has(ye) && Ye(Ne.instance[qe], void 0), Pe.addCallback(ee[te], qe, Ye)
+           };
+           return new Proxy({
+             listen: function(Pe, qe) {
+               let Ye = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+               if (Ne.instance) return ee(Ne.instance, Pe, qe, Ye);
+               {
+                 let te = () => {};
+                 return Ne.onInstanceAvailable(((Ne, le) => {
+                   te = ee(Ne, Pe, qe, Ye && le && !Me.has(ye))
+                 })), () => te()
+ ... (36 more added lines; see GitHub link above)
```

#### 230. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14081-L14112` → after: `L6831-L6882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6831-L6882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6831-L6882) · [Before (L14081-L14112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14081-L14112)

```diff
-         })]
-       })
-     }
- 
-     function zU(UU) {
-       let {
-         view: jU,
-         needsLogin: eU,
-         busy: FU,
-         highlight: TU,
-         lit: wU = !1,
-         limitBelow: qU = !0,
-         onBuy: uU
-       } = UU;
-       const {
-         t: AU
- ... (16 more removed lines; see GitHub link above)
+         } {
+           const ee = function(ee, Ne, Ye) {
+               return Ye && ee.forEach(((ee, Pe) => Ne(ee, Pe))), Pe.addCallback(ee[te], qe.ADD, ((ee, Pe) => {
+                 Me.set(Ne, !0), ye = Ne, Ne(ee, Pe), Me.delete(Ne), ye = void 0
+               }))
+             },
+             Ye = function(ee, Ne) {
+               return Pe.addCallback(ee[te], qe.DELETE, Ne)
+             },
+             le = function(ee, Ne) {
+               return Pe.addCallback(ee[te], qe.REPLACE, Ne)
+             };
+           return new Proxy({
+             dW: function(Pe) {
+               let qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+               if (Ne.instance) return ee(Ne.instance, Pe, qe && !Me.has(ye));
+ ... (36 more added lines; see GitHub link above)
```

#### 231. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14123-L14196` → after: `L6885-L6886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6885-L6886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6885-L6886) · [Before (L14123-L14196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14123-L14196)

```diff
-         })]
-       })
-     }
-   },
-   39535: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => LU,
-       c: () => cU
-     });
-     eU(39530);
-     var nU = eU(4763),
-       FU = eU(2004),
-       OU = eU(4750),
-       pU = eU(4814),
-       KU = eU(4885),
-       TU = eU(4791),
- ... (58 more removed lines; see GitHub link above)
+         }
+       }
```

#### 232. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14198-L14204` → after: `L6888-L6890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6888-L6890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6888-L6890) · [Before (L14198-L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14198-L14204)

```diff
-     function cU(UU) {
-       let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
-       const {
-         userContext: eU
-       } = (0, uU.b)(), FU = (UU, eU) => {
-         jU(), (0, OU.b)(UU, eU, {
-           newPlayerDeal: !0
+       function le(ee) {
+         return Ye(void 0, {
+           instance: ee
```

#### 233. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14206-L14222` → after: `L6892-L6903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6892-L6903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6892-L6903) · [Before (L14206-L14222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14206-L14222)

```diff
-       }, {
-         purchaseUnderWay: KU,
-         notice: wU,
-         buy: qU
-       } = (0, pU.b)(FU), AU = (0, TU.usePageBillingEligible)(eU), lU = (0, fU.f)(), JU = null === lU ? !AU : lU.guest && !eU.isLoggedIn();
-       return {
-         purchaseUnderWay: KU,
-         notice: wU,
-         needsLogin: JU,
-         buyPack: function(jU, OU) {
-           (0, zU.y)("new_player_deal.buy", (0, tU.d)(jU.arm, UU, OU.pack.packageId)), null === lU ? qU(function(UU) {
-             return {
-               sku: UU.pack.packageId,
-               tier: UU.tier,
-               amount: UU.pack.gems,
-               bonusPercent: 0,
- ... (1 more removed lines; see GitHub link above)
+       }
+       return ee.Bp = function(ee) {
+         const Pe = new Set;
+         for (let Me = 0, ye = ee.length; Me < ye; Me++) {
+           const ye = ee[Me],
+             Ye = ye.refId,
+             le = ye.ref,
+             se = Ne[Ye];
+           if (se) {
+             if ((ye.op & qe.DELETE) === qe.DELETE && kM.isSchema(ye.previousValue)) {
+               const ee = Ne[ye.previousValue[te]]?.[qe.DELETE];
+               for (let Pe = ee?.length - 1; Pe >= 0; Pe--) ee[Pe]()
```

#### 234. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14224-L14243` → after: `L6905-L6908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6905-L6908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6905-L6908) · [Before (L14224-L14243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14224-L14243)

```diff
-           }(OU), null, "newPlayerDeal", {
-             followPending: !1
-           }).then((UU => {
-             ! function(UU, jU, eU) {
-               const FU = (0, zU.e)(jU);
-               switch (UU.kind) {
-                 case "completed":
-                   RU(FU, eU);
-                   break;
-                 case "pending":
-                 case "blocked":
-                   DU.followForPage(UU.intentId, (() => {
-                     WU.premiumCurrencyWalletStore.refresh(), RU(FU, eU)
-                   }));
-                   break;
-                 case "unknownPackage":
- ... (4 more removed lines; see GitHub link above)
+             if (kM.isSchema(le)) {
+               if (!Pe.has(Ye)) {
+                 const ee = se?.[qe.REPLACE];
+                 for (let Pe = ee?.length - 1; Pe >= 0; Pe--) ee[Pe]()
```

#### 235. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14245-L14253` → after: `L6910-L6934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6910-L6934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6910-L6934) · [Before (L14245-L14253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14245-L14253)

```diff
-             }(UU, eU, OU)
-           })) : JU ? FU(OU.pack.packageId, null) : RU((0, zU.e)(eU), OU) && (0, aU.s)() && (0, aU.y)({
-             amount: OU.pack.gems,
-             bonus: 0,
-             bonusTrack: null,
-             tier: OU.tier,
-             key: null,
-             heldInWallet: 0
-           })
+               if (se.hasOwnProperty(ye.field)) {
+                 const ee = se[ye.field];
+                 for (let Pe = ee?.length - 1; Pe >= 0; Pe--) ee[Pe](ye.value, ye.previousValue)
+               }
+             } else {
+               if ((ye.op & qe.DELETE) === qe.DELETE) {
+                 if (void 0 !== ye.previousValue) {
+                   const ee = se[qe.DELETE];
+                   for (let Pe = ee?.length - 1; Pe >= 0; Pe--) ee[Pe](ye.previousValue, ye.dynamicIndex ?? ye.field)
+                 }
+                 if ((ye.op & qe.ADD) === qe.ADD) {
+                   const ee = se[qe.ADD];
+                   for (let Pe = ee?.length - 1; Pe >= 0; Pe--) ee[Pe](ye.value, ye.dynamicIndex ?? ye.field)
+                 }
+               } else if ((ye.op & qe.ADD) === qe.ADD && ye.previousValue !== ye.value) {
+                 const ee = se[qe.ADD];
+ ... (9 more added lines; see GitHub link above)
```

#### 236. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14255` → after: `L6936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6936) · [Before (L14255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14255)

```diff
-       }
+       }, le
```

#### 237. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14279-L14290` → after: `L6940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6940) · [Before (L14279-L14290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14279-L14290)

```diff
-       const eU = 0 === UU.kills ? null : jU(1 === UU.kills && UU.finalKill ? "postMatch:potgFinalKill" : WU[Math.min(UU.kills, WU.length - 1)]);
-       if (0 === UU.beds) return null !== eU && void 0 !== eU ? eU : "";
-       if (null === eU) return 1 === UU.beds ? jU("postMatch:potgBedBreak") : jU("postMatch:potgBedBreaks", {
-         count: String(UU.beds)
-       });
-       const nU = 1 === UU.beds ? jU("postMatch:potgBedBreakJoined") : jU("postMatch:potgBedBreaks", {
-         count: String(UU.beds)
-       });
-       return jU("postMatch:potgKillsAndBeds", {
-         kills: eU,
-         beds: nU
-       })
+       ee.Bp = Pe
```

#### 238. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14292-L14306` → after: `L6942-L6983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6942-L6983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6942-L6983) · [Before (L14292-L14306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14292-L14306)

```diff
-     var zU = eU(39640),
-       fU = eU(1435);
-     let tU = null;
-     const HU = new Set;
- 
-     function DU() {
-       const UU = LU(),
-         jU = function() {
-           const [UU, jU] = (0, nU.useState)(tU);
-           return (0, nU.useEffect)((() => {
-             const UU = () => {
-               jU(tU)
-             };
-             return HU.add(UU), UU(), () => {
-               HU.delete(UU)
+     aM.encode = function(ee) {
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
+         offset: 0
+       };
+       const Ne = ee.context,
+         Me = new aM,
+         qe = new rM(Me),
+         ye = Ne.schemas.get(ee.state.constructor);
+       ye > 0 && (Me.rootType = ye);
+       const Ye = new Set,
+         te = {},
+         le = ee => {
+           if (void 0 === ee.extendsId || Ye.has(ee.extendsId)) {
+             Ye.add(ee.id), Me.types.push(ee);
+             const Pe = te[ee.id];
+             void 0 !== Pe && (delete te[ee.id], Pe.forEach((ee => le(ee))))
+ ... (26 more added lines; see GitHub link above)
```

#### 239. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14308-L14326` → after: `L6985-L7071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6985-L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L6985-L7071) · [Before (L14308-L14326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14308-L14326)

```diff
-           }), []), UU
-         }(),
-         eU = (0, zU.g)(),
-         FU = (0, AU.b)(),
-         {
-           isUiHidden: OU
-         } = (0, qU.p)(["isUiHidden"]);
-       return null === UU || jU === UU.key || eU || FU || OU ? null : UU
-     }
- 
-     function RU() {
-       const UU = DU(),
-         jU = function() {
-           const {
-             isTouchScreen: UU,
-             menuStack: jU
- ... (3 more removed lines; see GitHub link above)
+             Ye.type = te, Me.fields.push(Ye)
+           }
+         }
+         le(Me)
+       }));
+       for (const se in te) te[se].forEach((ee => Me.types.push(ee)));
+       return qe.encodeAll(Pe).slice(0, Pe.offset)
+     }, aM.decode = function(ee, Pe) {
+       const Ne = new aM;
+       new IM(Ne).decode(ee, Pe);
+       const Me = new oP;
+       Ne.types.forEach((ee => {
+         const Pe = Me.get(ee.extendsId) ?? kM,
+           Ne = class extends Pe {};
+         oP.register(Ne), Me.add(Ne, ee.id)
+       }), {});
+ ... (71 more added lines; see GitHub link above)
```

#### 240. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14328-L14338` → after: `L7073-L7109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7073-L7109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7073-L7109) · [Before (L14328-L14338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14328-L14338)

```diff
-           crosshairGameView: eU
-         } = (0, qU.p)(["crosshairGameView"]);
-       return null === UU || !jU || eU ? null : (0, fU.jsx)("div", {
-         className: "MatchReplayMenuRow",
-         children: (0, fU.jsx)(SU, {
-           offer: UU,
-           close: () => {
-             ! function(UU) {
-               tU = UU;
-               for (const jU of HU) jU()
-             }(UU.key)
+           let qe;
+           return qe = this.addCallback(ee[te], Pe, ((ee, Pe) => {
+             null !== ee && void 0 !== ee && (qe(), Ye = this.addCallback(ee[te], Ne, Me))
+           })), Ye = qe, le
+         }
+       }
+       listen() {
+         return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(a … [truncated]
+       }
+       listenInstance(ee, Pe, Ne) {
+         let Me = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         Me = Me && !1 === this.isTriggering;
+         const qe = ee[Pe];
+         return Me && null !== qe && void 0 !== qe && Ne(qe, void 0), this.addCallback(ee[te], Pe, Ne)
+       }
+       onChange() {
+ ... (21 more added lines; see GitHub link above)
```

#### 241. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14340-L14341` → after: `L7111-L7193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7111-L7193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7111-L7193) · [Before (L14340-L14341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14340-L14341)

```diff
-         })
-       })
+         };
+         return Me && Ye(), this.addCallback(ee[te], qe.REPLACE, Ye)
+       }
+       Bp(ee) {
+         this.uniqueRefIds.clear(), this.isTriggering = !0;
+         for (let Pe = 0, Ne = ee.length; Pe < Ne; Pe++) {
+           const Ne = ee[Pe],
+             Me = Ne.refId,
+             ye = Ne.ref,
+             Ye = this.callbacks[Me];
+           if (Ye) {
+             if ((Ne.op & qe.DELETE) === qe.DELETE && kM.isSchema(Ne.previousValue)) {
+               const ee = Ne.previousValue[te],
+                 Pe = this.callbacks[ee]?.[qe.DELETE];
+               if (Pe)
+                 for (let Ne = Pe.length - 1; Ne >= 0; Ne--) try {
+ ... (67 more added lines; see GitHub link above)
```

#### 242. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14343-L14346` → after: `L7195-L7226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7195-L7226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7195-L7226) · [Before (L14343-L14346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14343-L14346)

```diff
- 
-     function LU() {
-       const UU = (0, OU.h)("matchReplay");
-       return null !== UU && (0, lU.b)(UU.key) ? null : UU
+     const Nq = {
+       get(ee) {
+         if (ee instanceof IM) return new Pq(ee);
+         if ("ox" in ee.UH) return new Pq(ee.UH.ox);
+         throw new Error("Invalid room or decoder")
+       },
+       getLegacy(ee) {
+         if (ee instanceof IM) return bM(ee);
+         if ("ox" in ee.UH) return bM(ee.UH.ox);
+         throw new Error("Invalid room or decoder")
+       },
+       getRawChanges: (ee, Pe) => eq(ee, Pe)
+     };
+     class Mq {
+       _free = [];
+       _factory;
+ ... (16 more added lines; see GitHub link above)
```

#### 243. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14350-L14390` → after: `L7230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7230) · [Before (L14350-L14390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14350-L14390)

```diff
-       let {
-         offer: jU,
-         close: eU
-       } = UU;
-       const {
-         t: nU
-       } = (0, wU.P)();
-       return (0, fU.jsxs)(pU.c, {
-         level: 2,
-         surface: "hud",
-         className: "MatchReplayCard",
-         children: [null !== jU.play && (0, fU.jsxs)("div", {
-           className: "MatchReplayCardText",
-           children: [(0, fU.jsx)("div", {
-             className: "MatchReplayCardTitle SmallTextBold",
-             children: nU("postMatch:playOfTheGame", {
- ... (25 more removed lines; see GitHub link above)
+       return new Mq((() => new ee), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
```

#### 244. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14393-L14395` → after: `L7242-L7276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7242-L7276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7242-L7276) · [Before (L14393-L14395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14393-L14395)

```diff
-   39207: (UU, jU, eU) => {
-     eU.d(jU, {
-       d: () => lU
+   13237: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       __addDisposableResource: () => Ue,
+       __assign: () => ye,
+       __asyncDelegator: () => Ke,
+       __asyncGenerator: () => je,
+       __asyncValues: () => ze,
+       __await: () => Ze,
+       __awaiter: () => me,
+       __classPrivateFieldGet: () => pe,
+       __classPrivateFieldIn: () => ne,
+       __classPrivateFieldSet: () => Ae,
+       __createBinding: () => ue,
+       __decorate: () => te,
+       __disposeResources: () => Ee,
+       __esDecorate: () => se,
+ ... (19 more added lines; see GitHub link above)
```

#### 245. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14397-L14406` → after: `L7278-L7287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7278-L7287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7278-L7287) · [Before (L14397-L14406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14397-L14406)

```diff
-     var nU = eU(70),
-       FU = eU(1609),
-       OU = eU(1527),
-       pU = eU(113),
-       KU = eU(39211),
-       TU = eU(1468),
-       wU = eU(1979),
-       qU = eU(2351),
-       uU = eU(1899),
-       AU = eU(1435);
+     var Me = function(ee, Pe) {
+       return Me = Object.setPrototypeOf || {
+         __proto__: []
+       }
+       instanceof Array && function(ee, Pe) {
+         ee.__proto__ = Pe
+       } || function(ee, Pe) {
+         for (var Ne in Pe) Object.prototype.hasOwnProperty.call(Pe, Ne) && (ee[Ne] = Pe[Ne])
+       }, Me(ee, Pe)
+     };
```

#### 246. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14408-L14421` → after: `L7289-L7290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7289-L7290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7289-L7290) · [Before (L14408-L14421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14408-L14421)

```diff
-     function lU(UU) {
-       var jU;
-       let {
-         onRenamed: eU,
-         passEscape: lU = !1,
-         autoFocus: JU = !1
-       } = UU;
-       const {
-         t: WU
-       } = (0, OU.P)(), {
-         userContext: aU
-       } = (0, TU.b)(), [zU, fU] = (0, nU.useState)(null !== (jU = aU.getPlayerName()) && void 0 !== jU ? jU : ""), [tU, HU] = (0, nU.useState)(null), [DU, RU] = (0, nU.useState)(!1), LU = (0, nU.useRef)(null), SU = (0, nU.useRef)(eU);
-       SU.current = eU;
-       const cU = (0, nU.useRef)(!0);
+     function qe(ee, Pe) {
+       if ("function" !== typeof Pe && null !== Pe) throw new TypeError("Class extends value " + String(Pe) + " is not a constructor or null");
```

#### 247. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14423-L14424` → after: `L7292-L7293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7292-L7293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7292-L7293) · [Before (L14423-L14424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14423-L14424)

```diff
-       function NU(UU) {
-         UU !== zU && ((0, FU.o)(UU) ? (UU = (0, FU.r)(UU), HU(WU("homePage:nameCharacters"))) : HU(null), LU.current && (LU.current.value = UU), fU(UU))
+       function Ne() {
+         this.constructor = ee
```

#### 248. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14426-L14509` → after: `L7295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7295) · [Before (L14426-L14509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14426-L14509)

```diff
-       return (0, nU.useEffect)((() => (cU.current = !0, () => {
-         cU.current = !1
-       })), []), (0, nU.useEffect)((() => {
-         var UU;
-         fU(null !== (UU = aU.getPlayerName()) && void 0 !== UU ? UU : "")
-       }), [aU]), (0, nU.useEffect)((() => {
-         var UU;
-         JU && (null === (UU = LU.current) || void 0 === UU || UU.focus())
-       }), []), (0, AU.jsxs)(AU.Fragment, {
-         children: [(0, AU.jsxs)("div", {
-           className: "EnterAccNameDivWrapper",
-           "data-pad-initial-area": !0,
-           children: [(0, AU.jsxs)("div", {
-             className: "EnterAccNameInputRow",
-             children: [pU.featureFlags.canChangeName && (0, AU.jsx)(qU.c, {
-               className: "EnterName",
- ... (68 more removed lines; see GitHub link above)
+       Me(ee, Pe), ee.prototype = null === Pe ? Object.create(Pe) : (Ne.prototype = Pe.prototype, new Ne)
```

#### 249. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14512-L14545` → after: `L7305-L7312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7305-L7312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7305-L7312) · [Before (L14512-L14545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14512-L14545)

```diff
-     function AU(UU) {
-       var jU, eU;
-       let {
-         title: FU,
-         buttonText: AU,
-         onClick: lU,
-         analyticsClick: JU,
-         touchPressOn: WU,
-         compact: aU = !1
-       } = UU;
-       return (0, qU.jsxs)(nU.c, {
-         level: 2,
-         className: OU()("ShopHyperOffer", {
-           Compact: aU
-         }),
-         "data-pad-focusable": !0,
- ... (18 more removed lines; see GitHub link above)
+     function Ye(ee, Pe) {
+       var Ne = {};
+       for (var Me in ee) Object.prototype.hasOwnProperty.call(ee, Me) && Pe.indexOf(Me) < 0 && (Ne[Me] = ee[Me]);
+       if (null != ee && "function" === typeof Object.getOwnPropertySymbols) {
+         var qe = 0;
+         for (Me = Object.getOwnPropertySymbols(ee); qe < Me.length; qe++) Pe.indexOf(Me[qe]) < 0 && Object.prototype.propertyIsEnumerable.call(ee, Me[qe]) && (Ne[Me[qe]] = ee[Me[qe]])
+       }
+       return Ne
```

#### 250. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14561-L14562` → after: `L7315-L7321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7315-L7321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7315-L7321) · [Before (L14561-L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14561-L14562)

```diff
-     function qU(UU) {
-       return FU.featureFlags.useLogin && (null !== UU.loggedInInfo || UU.isLoggedIn())
+     function te(ee, Pe, Ne, Me) {
+       var qe, ye = arguments.length,
+         Ye = ye < 3 ? Pe : null === Me ? Me = Object.getOwnPropertyDescriptor(Pe, Ne) : Me;
+       if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) Ye = Reflect.decorate(ee, Pe, Ne, Me);
+       else
+         for (var te = ee.length - 1; te >= 0; te--)(qe = ee[te]) && (Ye = (ye < 3 ? qe(Ye) : ye > 3 ? qe(Pe, Ne, Ye) : qe(Pe, Ne)) || Ye);
+       return ye > 3 && Ye && Object.defineProperty(Pe, Ne, Ye), Ye
```

#### 251. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14565-L14628` → after: `L7324-L7326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7324-L7326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7324-L7326) · [Before (L14565-L14628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14565-L14628)

```diff
-     function uU(UU) {
-       let {
-         className: jU
-       } = UU;
-       const {
-         t: eU
-       } = (0, nU.P)(), {
-         userContext: FU
-       } = (0, pU.b)();
-       return qU(FU) ? (0, wU.jsxs)(KU.T, {
-         onClick: () => {
-           (0, OU.f)(FU.whamm)
-         },
-         analyticsClick: {
-           id: "auth.sign_out",
-           value: FU.type
- ... (48 more removed lines; see GitHub link above)
+     function le(ee, Pe) {
+       return function(Ne, Me) {
+         Pe(Ne, Me, ee)
```

#### 252. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14650-L14688` → after: `L7330-L7333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7330-L7333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7330-L7333) · [Before (L14650-L14688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14650-L14688)

```diff
-     function aU(UU) {
-       let {
-         platform: jU,
-         link: eU,
-         editable: nU,
-         userContext: FU,
-         onLinksUpdated: uU
-       } = UU;
-       const {
-         t: aU
-       } = (0, pU.P)(), zU = JU[jU];
-       if (!eU && !nU) return null;
- 
-       function fU() {
-         var UU;
-         if (!FU || !uU) return;
- ... (23 more removed lines; see GitHub link above)
+     function se(ee, Pe, Ne, Me, qe, ye) {
+       function Ye(ee) {
+         if (void 0 !== ee && "function" !== typeof ee) throw new TypeError("Function expected");
+         return ee
```

#### 253. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14690-L14734` → after: `L7335-L7351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7335-L7351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7335-L7351) · [Before (L14690-L14734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14690-L14734)

```diff
-       if (eU) {
-         const UU = `@${eU.handle}`;
-         return (0, lU.jsxs)(AU.c, {
-           as: "a",
-           level: 3,
-           interactive: !0,
-           className: "PlayerProfileSocialLink",
-           style: {
-             "--boxBackground": zU.color
-           },
-           href: eU.profileUrl,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           children: [(0, lU.jsxs)("div", {
-             className: "PlayerProfileSocialLinkMain",
-             children: [(0, lU.jsx)(WU, {
- ... (29 more removed lines; see GitHub link above)
+       for (var te, le = Me.kind, se = "getter" === le ? "get" : "setter" === le ? "set" : "value", Qe = !Pe && ee ? Me.static ? ee : ee.prototype : null, xe = Pe || (Qe ? Object.getOwnPropertyDescriptor(Qe, Me.name) : {}), Re = !1, Le = Ne.length - 1; Le >= 0; Le--) {
+         var me = {};
+         for (var he in Me) me[he] = "access" === he ? {} : Me[he];
+         for (var he in Me.access) me.access[he] = Me.access[he];
+         me.addInitializer = function(ee) {
+           if (Re) throw new TypeError("Cannot add initializers after decoration has completed");
+           ye.push(Ye(ee || null))
+         };
+         var ue = (0, Ne[Le])("accessor" === le ? {
+           get: xe.get,
+           set: xe.set
+         } : xe[se], me);
+         if ("accessor" === le) {
+           if (void 0 === ue) continue;
+           if (null === ue || "object" !== typeof ue) throw new TypeError("Object expected");
+           (te = Ye(ue.get)) && (xe.get = te), (te = Ye(ue.set)) && (xe.set = te), (te = Ye(ue.init)) && qe.unshift(te)
+ ... (1 more added lines; see GitHub link above)
```

#### 254. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14736-L14768` → after: `L7353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7353) · [Before (L14736-L14768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14736-L14768)

```diff
-       return (0, lU.jsxs)(AU.c, {
-         as: "button",
-         level: 3,
-         interactive: !0,
-         type: "button",
-         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
-         style: {
-           "--boxBackground": zU.color
-         },
-         ...(0, TU.jb)(),
-         onClick: () => {
-           fU()
-         },
-         children: [(0, lU.jsx)(WU, {
-           platform: jU
-         }), (0, lU.jsxs)("span", {
- ... (17 more removed lines; see GitHub link above)
+       Qe && Object.defineProperty(Qe, Me.name, xe), Re = !0
```

#### 255. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14771-L14793` → after: `L7356-L7358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7356-L7358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7356-L7358) · [Before (L14771-L14793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14771-L14793)

```diff
-     function zU(UU) {
-       let {
-         socialLinks: jU,
-         editable: eU = !1,
-         userContext: nU,
-         onLinksUpdated: FU
-       } = UU;
-       if (!eU && 0 === jU.length) return null;
-       const pU = new Map(jU.map((UU => [UU.platform, UU]))),
-         KU = eU ? OU.r : jU.map((UU => UU.platform));
-       return (0, lU.jsx)("div", {
-         className: "PlayerProfileSocialLinks",
-         children: (0, lU.jsx)("div", {
-           className: "PlayerProfileSocialLinksList",
-           children: KU.map((UU => (0, lU.jsx)(aU, {
-             platform: UU,
- ... (7 more removed lines; see GitHub link above)
+     function Qe(ee, Pe, Ne) {
+       for (var Me = arguments.length > 2, qe = 0; qe < Pe.length; qe++) Ne = Me ? Pe[qe].call(ee, Ne) : Pe[qe].call(ee);
+       return Me ? Ne : void 0
```

#### 256. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14803-L14812` → after: `L7362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7362) · [Before (L14803-L14812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14803-L14812)

```diff
-       let {
-         title: jU
-       } = UU;
-       return (0, nU.jsx)("h2", {
-         className: "StoreSectionDivider",
-         children: (0, nU.jsx)("span", {
-           className: "StoreSectionDividerTitle",
-           children: jU
-         })
-       })
+       return "symbol" === typeof ee ? ee : "".concat(ee)
```

#### 257. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14823-L14825` → after: `L7365-L7369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7365-L7369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7365-L7369) · [Before (L14823-L14825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14823-L14825)

```diff
-     function pU() {
-       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "landingPage" === nU.e.get("gameState");
-       (0, FU.i)(), UU && (0, OU.c)()
+     function Re(ee, Pe, Ne) {
+       return "symbol" === typeof Pe && (Pe = Pe.description ? "[".concat(Pe.description, "]") : ""), Object.defineProperty(ee, "name", {
+         configurable: !0,
+         value: Ne ? "".concat(Ne, " ", Pe) : Pe
+       })
```

#### 258. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14836-L14850` → after: `L7372-L7373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7372-L7373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7372-L7373) · [Before (L14836-L14850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14836-L14850)

```diff
-     function pU(UU) {
-       let {
-         owned: jU,
-         total: eU
-       } = UU;
-       return eU <= 1 ? null : (0, OU.jsx)("span", {
-         className: "TierPips",
-         children: Array.from({
-           length: eU
-         }, ((UU, eU) => (0, OU.jsx)("span", {
-           className: FU()("TierPip", {
-             Filled: eU < jU
-           })
-         }, eU)))
-       })
+     function Le(ee, Pe) {
+       if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(ee, Pe)
```

#### 259. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14860-L14867` → after: `L7376-L7383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7376-L7383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7376-L7383) · [Before (L14860-L14867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14860-L14867)

```diff
-     function OU() {
-       const [UU, jU] = (0, nU.useState)(!1);
-       return (0, nU.useLayoutEffect)((() => {
-         let UU = !0;
-         return (0, FU.h)().then((() => {
-           UU && jU(!0)
-         })), () => {
-           UU = !1
+     function me(ee, Pe, Ne, Me) {
+       return new(Ne || (Ne = Promise))((function(qe, ye) {
+         function Ye(ee) {
+           try {
+             le(Me.next(ee))
+           } catch (Pe) {
+             ye(Pe)
+           }
```

#### 260. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14878-L14883` → after: `L7386-L7391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7386-L7391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7386-L7391) · [Before (L14878-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14878-L14883)

```diff
-     function FU(UU, jU) {
-       (0, nU.useLayoutEffect)((() => {
-         if (!jU) return;
-         const eU = document.documentElement.classList;
-         return eU.add(UU), () => {
-           eU.remove(UU)
+         function te(ee) {
+           try {
+             le(Me.throw(ee))
+           } catch (Pe) {
+             ye(Pe)
+           }
```

#### 261. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14915-L14918` → after: `L7394-L7473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7394-L7473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7394-L7473) · [Before (L14915-L14918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14915-L14918)

```diff
-     function pU(UU) {
-       if ("" !== UU) return {
-         "--team": (0, nU.V)(UU),
-         "--teamText": (0, nU.W)(UU)
+         function le(ee) {
+           var Pe;
+           ee.done ? qe(ee.value) : (Pe = ee.value, Pe instanceof Ne ? Pe : new Ne((function(ee) {
+             ee(Pe)
+           }))).then(Ye, te)
+         }
+         le((Me = Me.apply(ee, Pe || [])).next())
+       }))
+     }
+ 
+     function he(ee, Pe) {
+       var Ne, Me, qe, ye = {
+           label: 0,
+           sent: function() {
+             if (1 & qe[0]) throw qe[1];
+             return qe[1]
+ ... (64 more added lines; see GitHub link above)
```

#### 262. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14922-L14923` → after: `L7489-L7490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7489-L7490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7489-L7490) · [Before (L14922-L14923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14922-L14923)

```diff
-     function KU(UU) {
-       return `${(0,nU.U)(UU)} Bed`
+     function He(ee, Pe) {
+       for (var Ne in ee) "default" === Ne || Object.prototype.hasOwnProperty.call(Pe, Ne) || ue(Pe, ee, Ne)
```

#### 263. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14927-L14928` → after: `L7494-L7506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7494-L7506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7494-L7506) · [Before (L14927-L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14927-L14928)

```diff
-       const jU = /^_?(\w+) Bed$/.exec(UU);
-       return jU ? (0, nU.K)(jU[1]) : null
+       var Pe = "function" === typeof Symbol && Symbol.iterator,
+         Ne = Pe && ee[Pe],
+         Me = 0;
+       if (Ne) return Ne.call(ee);
+       if (ee && "number" === typeof ee.length) return {
+         next: function() {
+           return ee && Me >= ee.length && (ee = void 0), {
+             value: ee && ee[Me++],
+             done: !ee
+           }
+         }
+       };
+       throw new TypeError(Pe ? "Object is not iterable." : "Symbol.iterator is not defined.")
```

#### 264. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14932` → after: `L7510-L7528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7510-L7528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7510-L7528) · [Before (L14932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14932)

```diff
-       return UU(`${FU}team_${jU}`)
+       var Ne = "function" === typeof Symbol && ee[Symbol.iterator];
+       if (!Ne) return ee;
+       var Me, qe, ye = Ne.call(ee),
+         Ye = [];
+       try {
+         for (;
+           (void 0 === Pe || Pe-- > 0) && !(Me = ye.next()).done;) Ye.push(Me.value)
+       } catch (te) {
+         qe = {
+           error: te
+         }
+       } finally {
+         try {
+           Me && !Me.done && (Ne = ye.return) && Ne.call(ye)
+         } finally {
+           if (qe) throw qe.error
+ ... (3 more added lines; see GitHub link above)
```

#### 265. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14935-L14942` → after: `L7531-L7533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7531-L7533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7531-L7533) · [Before (L14935-L14942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14935-L14942)

```diff
-     function qU(UU, jU) {
-       return [...UU.filter((UU => {
-         let [eU] = UU;
-         return eU === jU
-       })), ...UU.filter((UU => {
-         let [eU] = UU;
-         return eU !== jU
-       }))]
+     function Ve() {
+       for (var ee = [], Pe = 0; Pe < arguments.length; Pe++) ee = ee.concat(de(arguments[Pe]));
+       return ee
```

#### 266. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14945-L14946` → after: `L7536-L7542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7536-L7542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7536-L7542) · [Before (L14945-L14946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14945-L14946)

```diff
-     function uU(UU, jU) {
-       return UU(`${FU}phase_${jU}`)
+     function Fe() {
+       for (var ee = 0, Pe = 0, Ne = arguments.length; Pe < Ne; Pe++) ee += arguments[Pe].length;
+       var Me = Array(ee),
+         qe = 0;
+       for (Pe = 0; Pe < Ne; Pe++)
+         for (var ye = arguments[Pe], Ye = 0, te = ye.length; Ye < te; Ye++, qe++) Me[qe] = ye[Ye];
+       return Me
```

#### 267. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14949-L14966` → after: `L7545-L7548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7545-L7548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7545-L7548) · [Before (L14949-L14966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14949-L14966)

```diff
-     function AU(UU) {
-       switch (UU) {
-         case "moonstone2":
-         case "moonstone3":
-           return "Moonstone";
-         case "diamond2":
-         case "diamond3":
-           return "Diamond";
-         case "centreGensRare":
-           return "Rare Lucky Block";
-         case "outerGensSuper":
-           return "Super Lucky Block";
-         case "bedsGone":
-           return "Red Bed";
-         case "unfortifyBeds":
-         case "slowerRespawns":
- ... (2 more removed lines; see GitHub link above)
+     function Se(ee, Pe, Ne) {
+       if (Ne || 2 === arguments.length)
+         for (var Me, qe = 0, ye = Pe.length; qe < ye; qe++) !Me && qe in Pe || (Me || (Me = Array.prototype.slice.call(Pe, 0, qe)), Me[qe] = Pe[qe]);
+       return ee.concat(Me || Array.prototype.slice.call(Pe))
```

#### 268. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14970` → after: `L7552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7552) · [Before (L14970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14970)

```diff
-       return "slowerRespawns" === UU ? "hourglass" : "shield-halved"
+       return this instanceof Ze ? (this.v = ee, this) : new Ze(ee)
```

#### 269. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14975-L14985` → after: `L7556-L7561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7556-L7561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7556-L7561) · [Before (L14975-L14985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14975-L14985)

```diff
-       return JU.has(jU) ? UU(`${FU}upgrade_${jU}`, {
-         level: (0, nU.N)(eU)
-       }) : UU("alarm" === jU && eU >= 2 ? `${FU}upgrade_recallAlarm` : `${FU}upgrade_${jU}`)
-     }
- 
-     function aU(UU) {
-       return UU.chest ? null : OU.map((jU => {
-         let eU = 0;
-         for (const FU of UU.player) {
-           var nU;
-           if ((null === FU || void 0 === FU ? void 0 : FU.name) === jU) eU += null !== (nU = FU.amount) && void 0 !== nU ? nU : 1
+       if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
+       var Me, qe = Ne.apply(ee, Pe || []),
+         ye = [];
+       return Me = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), Ye("next"), Ye("throw"), Ye("return", (function(ee) {
+         return function(Pe) {
+           return Promise.resolve(Pe).then(ee, se)
```

#### 270. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14987-L14989` → after: `L7563-L7565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7563-L7565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7563-L7565) · [Before (L14987-L14989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14987-L14989)

```diff
-         return eU
-       })).join(",")
-     }
+       })), Me[Symbol.asyncIterator] = function() {
+         return this
+       }, Me;
```

#### 271. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14991-L14993` → after: `L7567-L7573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7567-L7573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7567-L7573) · [Before (L14991-L14993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14991-L14993)

```diff
-     function zU(UU) {
-       return UU.split(",").map(Number)
-     }
+       function Ye(ee, Pe) {
+         qe[ee] && (Me[ee] = function(Pe) {
+           return new Promise((function(Ne, Me) {
+             ye.push([ee, Pe, Ne, Me]) > 1 || te(ee, Pe)
+           }))
+         }, Pe && (Me[ee] = Pe(Me[ee])))
+       }
```

#### 272. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L14995-L15004` → after: `L7575-L7582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7575-L7582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7575-L7582) · [Before (L14995-L15004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L14995-L15004)

```diff
-     function fU(UU, jU) {
-       const eU = null === jU ? void 0 : zU(jU);
-       return Object.fromEntries(OU.map(((jU, nU) => {
-         var FU;
-         const OU = UU[jU],
-           pU = null !== (FU = null === OU || void 0 === OU ? void 0 : OU.amount) && void 0 !== FU ? FU : 0,
-           KU = null === OU || void 0 === OU ? void 0 : OU.inventoryAmount;
-         return [jU, eU && void 0 !== KU ? Math.max(0, pU + eU[nU] - KU) : pU]
-       })))
-     }
+       function te(ee, Pe) {
+         try {
+           (Ne = qe[ee](Pe)).value instanceof Ze ? Promise.resolve(Ne.value.v).then(le, se) : Qe(ye[0][2], Ne)
+         } catch (Me) {
+           Qe(ye[0][3], Me)
+         }
+         var Ne
+       }
```

#### 273. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L15006-L15039` → after: `L7584-L7586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7584-L7586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7584-L7586) · [Before (L15006-L15039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L15006-L15039)

```diff
-     function tU(UU, jU) {
-       const eU = zU(jU);
-       return OU.every(((jU, nU) => {
-         var FU;
-         return (null === (FU = UU[jU]) || void 0 === FU ? void 0 : FU.inventoryAmount) === eU[nU]
-       }))
-     }
-   },
-   39282: (UU, jU, eU) => {
-     function nU(UU, jU) {
-       return UU && !jU
-     }
-     eU.d(jU, {
-       e: () => nU
-     })
-   },
- ... (18 more removed lines; see GitHub link above)
+       function le(ee) {
+         te("next", ee)
+       }
```

#### 274. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L15041-L15042` → after: `L7588-L7594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7588-L7594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7588-L7594) · [Before (L15041-L15042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L15041-L15042)

```diff
-     function wU(UU) {
-       return TU[UU]
+       function se(ee) {
+         te("throw", ee)
+       }
+ 
+       function Qe(ee, Pe) {
+         ee(Pe), ye.shift(), ye.length && te(ye[0][0], ye[0][1])
+       }
```

#### 275. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L15046-L15047` → after: `L7598-L7603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7598-L7603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7598-L7603) · [Before (L15046-L15047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L15046-L15047)

```diff
-       return (0, KU.c)(UU) ? "outdated" : UU instanceof nU.e ? 429 === UU.httpCode ? "busy" : "server" : "offline"
-     }
+       var Pe, Ne;
+       return Pe = {}, Me("next"), Me("throw", (function(ee) {
+         throw ee
+       })), Me("return"), Pe[Symbol.iterator] = function() {
+         return this
+       }, Pe;
```

#### 276. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L15049-L15055` → after: `L7605-L7612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7605-L7612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7605-L7612) · [Before (L15049-L15055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L15049-L15055)

```diff
-     function uU(UU, jU, eU) {
-       return (0, pU.postJsonWithMetricsCookiesAndJsonResponse)(`${OU.clientSideServerUrls.indexUrl}${jU}`, eU, {
-         retries: 3
-       }, UU.getMetricsCookies()).catch((UU => (console.error("Bad response from the server when trying to change name:", jU, UU), {
-         outcome: "failed",
-         failure: qU(UU)
-       })))
+       function Me(Me, qe) {
+         Pe[Me] = ee[Me] ? function(Pe) {
+           return (Ne = !Ne) ? {
+             value: Ze(ee[Me](Pe)),
+             done: !1
+           } : qe ? qe(Pe) : Pe
+         } : qe
+       }
```

#### 277. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L15059-L15060` → after: `L7616-L7620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7616-L7620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7616-L7620) · [Before (L15059-L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L15059-L15060)

```diff
-       return "outcome" in UU && "failed" === UU.outcome
-     }
+       if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
+       var Pe, Ne = ee[Symbol.asyncIterator];
+       return Ne ? Ne.call(ee) : (ee = Xe(ee), Pe = {}, Me("next"), Me("throw"), Me("return"), Pe[Symbol.asyncIterator] = function() {
+         return this
+       }, Pe);
```

#### 278. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L15062-L15065` → after: `L7622-L7634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7622-L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7622-L7634) · [Before (L15062-L15065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L15062-L15065)

```diff
-     function lU(UU) {
-       return console.error("Error when trying to get with new name from DB", UU), {
-         outcome: "refused",
-         message: UU
+       function Me(Ne) {
+         Pe[Ne] = ee[Ne] && function(Pe) {
+           return new Promise((function(Me, qe) {
+             (function(ee, Pe, Ne, Me) {
+               Promise.resolve(Me).then((function(Pe) {
+                 ee({
+                   value: Pe,
+                   done: Ne
+                 })
+               }), Pe)
+             })(Me, qe, (Pe = ee[Ne](Pe)).done, Pe.value)
+           }))
+         }
```

#### 279. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L15088-L15104` → after: `L7639-L7641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7639-L7641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7639-L7641) · [Before (L15088-L15104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L15088-L15104)

```diff
-       let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-       const nU = 1 === jU ? 1 : 10 ** (jU - 1),
-         OU = String(nU + Math.floor(eU() * (10 ** jU - nU)));
-       return `${UU.slice(0,FU.i-jU)}${OU}`
-     }
-     const zU = [1, 2, 3, 4];
-     async function fU(UU, jU) {
-       const eU = await WU(UU, jU);
-       if ("taken" !== eU.outcome) return eU;
-       for (const nU of zU) {
-         const eU = aU(jU, nU),
-           FU = await WU(UU, eU);
-         if ("taken" !== FU.outcome) return FU
-       }
-       return {
-         outcome: "taken"
- ... (1 more removed lines; see GitHub link above)
+       return Object.defineProperty ? Object.defineProperty(ee, "raw", {
+         value: Pe
+       }) : ee.raw = Pe, ee
```

#### 280. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L15106-L15114` → after: `L7643-L7657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7643-L7657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7643-L7657) · [Before (L15106-L15114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L15106-L15114)

```diff
-   },
-   39306: (UU, jU, eU) => {
-     eU.d(jU, {
-       c: () => KU,
-       g: () => OU,
-       k: () => pU
-     });
-     var nU = eU(39137);
-     let FU = null;
+     var ke = Object.create ? function(ee, Pe) {
+         Object.defineProperty(ee, "default", {
+           enumerable: !0,
+           value: Pe
+         })
+       } : function(ee, Pe) {
+         ee.default = Pe
+       },
+       De = function(ee) {
+         return De = Object.getOwnPropertyNames || function(ee) {
+           var Pe = [];
+           for (var Ne in ee) Object.prototype.hasOwnProperty.call(ee, Ne) && (Pe[Pe.length] = Ne);
+           return Pe
+         }, De(ee)
+       };
```

#### 281. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L15117-L15119` → after: `L7660-L7664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7660-L7664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7660-L7664) · [Before (L15117-L15119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L15117-L15119)

```diff
-       FU = null === UU ? null : {
-         ...UU
-       }
+       if (ee && ee.__esModule) return ee;
+       var Pe = {};
+       if (null != ee)
+         for (var Ne = De(ee), Me = 0; Me < Ne.length; Me++) "default" !== Ne[Me] && ue(Pe, ee, Ne[Me]);
+       return ke(Pe, ee), Pe
```

#### 282. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L15123-L15125` → after: `L7668-L7669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7668-L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7668-L7669) · [Before (L15123-L15125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L15123-L15125)

```diff
-       return null === FU ? UU : {
-         horizontal: Math.min(UU.horizontal, FU.horizontal),
-         vertical: Math.min(UU.vertical, FU.vertical)
+       return ee && ee.__esModule ? ee : {
+         default: ee
```

#### 283. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L15129-L15155` → after: `L7673-L7676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7673-L7676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7673-L7676) · [Before (L15129-L15155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L15129-L15155)

```diff
-     function KU(UU) {
-       const [jU, eU] = (0, nU.e)(UU);
-       return null === FU ? [jU, eU] : [Math.max(UU[0], Math.min(jU, FU.horizontal)), Math.max(UU[1], Math.min(eU, FU.vertical))]
-     }
-   },
-   39300: (UU, jU, eU) => {
-     eU.d(jU, {
-       e: () => KU,
-       g: () => TU
-     });
-     var nU = eU(15);
-     const FU = 24,
-       OU = "farNametags",
-       pU = 1e5;
- 
-     function KU() {
- ... (11 more removed lines; see GitHub link above)
+     function pe(ee, Pe, Ne, Me) {
+       if ("a" === Ne && !Me) throw new TypeError("Private accessor was defined without a getter");
+       if ("function" === typeof Pe ? ee !== Pe || !Me : !Pe.has(ee)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
+       return "m" === Ne ? Me : "a" === Ne ? Me.call(ee) : Me ? Me.value : Pe.get(ee)
```

#### 284. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L15170-L15180` → after: `L7679-L7683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7679-L7683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7679-L7683) · [Before (L15170-L15180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L15170-L15180)

```diff
-     function TU() {
-       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KU;
-       if (pU.e) return;
-       const jU = (0, FU.pageOperatingSystem)();
-       if ("android" !== jU && "windows" !== jU) return;
-       if ("windows" === jU) {
-         if ((0, pU.b)("webgl_default")) return;
-         return UU => "qualcomm" === (0, FU.normaliseGpuVendor)((0, OU.b)(UU).vendor)
-       }
-       const eU = (0, nU.u)();
-       return null !== eU && UU.has(eU) ? UU => (0, nU.q)((0, OU.b)(UU).vendor, eU) : void 0
+     function Ae(ee, Pe, Ne, Me, qe) {
+       if ("m" === Me) throw new TypeError("Private method is not writable");
+       if ("a" === Me && !qe) throw new TypeError("Private accessor was defined without a setter");
+       if ("function" === typeof Pe ? ee !== Pe || !qe : !Pe.has(ee)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
+       return "a" === Me ? qe.call(ee, Ne) : qe ? qe.value = Ne : Pe.set(ee, Ne), Ne
```

#### 285. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L15184-L15198` → after: `L7687-L7688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7687-L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7687-L7688) · [Before (L15184-L15198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L15184-L15198)

```diff
-       return "override" === UU ? () => !0 : jU()
-     }
-     async function qU() {
-       try {
-         const UU = TU(),
-           jU = navigator.gpu;
-         if (void 0 === UU || void 0 === jU) return !1;
-         const eU = await (0, OU.n)(jU, {
-           seed: !1,
-           compatibility: UU
-         });
-         return "string" !== typeof eU && eU.compatibility && !(0, OU.g)(eU.adapter)
-       } catch (UU) {
-         return console.error("WebGPU compatibility-mode adapter request failed.", UU), !1
-       }
+       if (null === Pe || "object" !== typeof Pe && "function" !== typeof Pe) throw new TypeError("Cannot use 'in' operator on non-object");
+       return "function" === typeof ee ? Pe === ee : ee.has(Pe)
```

#### 286. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L15388-L15395` → after: `L7691-L7697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7691-L7697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7691-L7697) · [Before (L15388-L15395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L15388-L15395)

```diff
-     function FU(UU) {
-       let jU, eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
-       if ("number" === typeof UU) {
-         if (!Number.isFinite(UU)) return "0";
-         if (Math.abs(UU) < 100) {
-           const jU = UU < 0 ? "-" : "",
-             eU = Math.abs(UU);
-           return eU >= 10 ? `${jU}${eU.toFixed(1).replace(/\.0$/,"")}` : `${jU}${eU.toFixed(2).replace(/\.?0+$/,"")}`
+     function Ue(ee, Pe, Ne) {
+       if (null !== Pe && void 0 !== Pe) {
+         if ("object" !== typeof Pe && "function" !== typeof Pe) throw new TypeError("Object expected.");
+         var Me, qe;
+         if (Ne) {
+           if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
+           Me = Pe[Symbol.asyncDispose]
```

#### 287. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L15397-L15438` → after: `L7699-L7701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7699-L7701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7699-L7701) · [Before (L15397-L15438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L15397-L15438)

```diff
-         jU = BigInt(Math.floor(UU))
-       } else jU = UU;
-       const FU = jU < 0n ? -jU : jU,
-         OU = jU < 0n ? "-" : "",
-         pU = FU.toString();
-       if (pU.length <= eU) return `${OU}${pU}`;
-       const KU = 3 * Math.floor((pU.length - 1) / 3);
-       if (KU < 3) return `${OU}${pU}`;
-       if (KU > 3 * nU.length) {
-         const UU = pU[0],
-           jU = pU.slice(1, 3).replace(/0+$/, "");
-         return `${OU}${jU?`${UU}.${jU}`:UU}e${pU.length-1}`
-       }
-       const {
-         threshold: TU,
-         suffix: wU
- ... (26 more removed lines; see GitHub link above)
+         if (void 0 === Me) {
+           if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
+           Me = Pe[Symbol.dispose], Ne && (qe = Me)
```

#### 288. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L15440-L15446` → after: `L7703-L7718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7703-L7718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7703-L7718) · [Before (L15440-L15446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L15440-L15446)

```diff
-         of OU)
-         if (jU >= nU) {
-           const UU = jU / nU;
-           if (UU >= 1e3) return `${eU}${jU.toExponential(2).replace("e+","e")}`;
-           let OU;
-           return OU = UU >= 100 ? Math.floor(UU).toString() : UU >= 10 ? UU.toFixed(1).replace(/\.0$/, "") : UU.toFixed(2).replace(/\.?0+$/, ""), `${eU}${OU}${FU}`
-         } return `${eU}${jU}`
+         if ("function" !== typeof Me) throw new TypeError("Object not disposable.");
+         qe && (Me = function() {
+           try {
+             qe.call(this)
+           } catch (ee) {
+             return Promise.reject(ee)
+           }
+         }), ee.stack.push({
+           value: Pe,
+           dispose: Me,
+           async: Ne
+         })
+       } else Ne && ee.stack.push({
+         async: !0
+       });
+       return Pe
```

#### 289. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L15448-L15453` → after: `L7720-L7723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7720-L7723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7720-L7723) · [Before (L15448-L15453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L15448-L15453)

```diff
-   },
-   39137: (UU, jU, eU) => {
-     eU.d(jU, {
-       e: () => FU
-     });
-     var nU = eU(938);
+     var we = "function" === typeof SuppressedError ? SuppressedError : function(ee, Pe, Ne) {
+       var Me = new Error(Ne);
+       return Me.name = "SuppressedError", Me.error = ee, Me.suppressed = Pe, Me
+     };
```

#### 290. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L15456` → after: `L7726-L7744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7726-L7744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7726-L7744) · [Before (L15456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L15456)

```diff
-       return [Math.max(nU.g.maxChunkHorizAddDistance, UU[0]), Math.max(nU.g.maxChunkVertAddDistance, UU[1])]
+       function Pe(Pe) {
+         ee.error = ee.hasError ? new we(Pe, ee.error, "An error was suppressed during disposal.") : Pe, ee.hasError = !0
+       }
+       var Ne, Me = 0;
+       return function qe() {
+         for (; Ne = ee.stack.pop();) try {
+           if (!Ne.async && 1 === Me) return Me = 0, ee.stack.push(Ne), Promise.resolve().then(qe);
+           if (Ne.dispose) {
+             var ye = Ne.dispose.call(Ne.value);
+             if (Ne.async) return Me |= 2, Promise.resolve(ye).then(qe, (function(ee) {
+               return Pe(ee), qe()
+             }))
+           } else Me |= 1
+         } catch (Ye) {
+           Pe(Ye)
+         }
+ ... (3 more added lines; see GitHub link above)
```

#### 291. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L15499-L15500` → after: `L7747-L7750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7747-L7750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7747-L7750) · [Before (L15499-L15500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L15499-L15500)

```diff
-     function uU(UU) {
-       return Math.ceil(UU / 16384 * 1e3)
+     function Te(ee, Pe) {
+       return "string" === typeof ee && /^\.\.?\//.test(ee) ? ee.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(ee, Ne, Me, qe, ye) {
+         return Ne ? Pe ? ".jsx" : ".js" : !Me || qe && ye ? Me + qe + "." + ye.toLowerCase() + "js" : ee
+       })) : ee
```

#### 292. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L15502-L15503` → after: `L7752-L7786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR7752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L7752-L7786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/258.js#L7752-L7786) · [Before (L15502-L15503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/258.js#L15502-L15503)

```diff
-   },
-   39530: () => {}
+     const oe = {
+       __extends: qe,
+       __assign: ye,
+       __rest: Ye,
+       __decorate: te,
+       __param: le,
+       __esDecorate: se,
+       __runInitializers: Qe,
+       __propKey: xe,
+       __setFunctionName: Re,
+       __metadata: Le,
+       __awaiter: me,
+       __generator: he,
+       __createBinding: ue,
+       __exportStar: He,
+       __values: Xe,
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/259.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/259.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b)

#### 1. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L4-L783` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/259.js#L4-L13) · [Before (L4-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/259.js#L4-L783)

```diff
-   44066: (UU, jU, eU) => {
-     eU.r(jU), eU.d(jU, {
-       default: () => lj
-     });
-     eU(8101), eU(9894), eU(9872);
-     var nU = eU(70),
-       FU = eU(1527),
-       OU = eU(7990),
-       pU = eU(1899),
-       KU = eU(1985),
-       TU = eU(2037),
-       wU = eU(1979),
-       qU = eU(2069),
-       uU = eU(9891),
-       AU = eU(8093),
-       lU = eU(9913),
- ... (764 more removed lines; see GitHub link above)
+   13342: (ee, Pe, Ne) => {
+     Ne.r(Pe);
+     var Me = Ne(7918),
+       qe = Ne(13347),
+       ye = Ne(13351),
+       Ye = Ne(2320);
+     let te = null;
+     (0, Ye.c)((ee => {
+       te ??= new Me.Howl({
+         src: [...(0, ye.q)("uiClick").src]
```

#### 2. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L785-L908` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/259.js#L15-L17) · [Before (L785-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/259.js#L785-L908)

```diff
-       if ("error" === AU.status) return (0, oU.jsx)("div", {
-         className: "StudioPageMessage",
-         children: uU("creatorMonetise:productsFailed")
-       });
-       const zU = WU.some((UU => "approved" === UU.status)),
-         fU = qU && !wU && WU.some((UU => (0, dU.h)(UU, !0)));
-       return (0, oU.jsxs)(oU.Fragment, {
-         children: [fU && (0, oU.jsx)("div", {
-           className: "StudioMonetiseDevNote SmallTextLight",
-           children: uU("creatorMonetise:devOnly")
-         }), zU && !TU && (0, oU.jsxs)("div", {
-           className: "StudioMonetiseNotice",
-           children: [(0, oU.jsx)(pU.c, {
-             name: "lock"
-           }), uU("creatorMonetise:gameUnpublished")]
-         }), (0, oU.jsx)(Kj, {
- ... (108 more removed lines; see GitHub link above)
+       const Pe = te.play(qe.d);
+       (0, qe.f)(te, .5 * ee, Pe)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/260.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/260.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073)

#### 1. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L4-L6628` → after: `L4-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L4-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/260.js#L4-L140) · [Before (L4-L6628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/260.js#L4-L6628)

```diff
-   13532: (UU, jU) => {
-     jU.discordURLBuilder = function(UU) {
-       var jU;
-       const eU = (null === (jU = null === window || void 0 === window ? void 0 : window.location) || void 0 === jU ? void 0 : jU.hostname) || "localhost",
-         nU = UU.hostname.split("."),
-         FU = !UU.hostname.includes("trycloudflare.com") && !UU.hostname.includes("discordsays.com") && nU.length > 2 ? `/${nU[0]}` : "";
-       return UU.pathname.startsWith("/.proxy") ? `${UU.protocol}//${eU}${FU}${UU.pathname}${UU.search}` : `${UU.protocol}//${eU}/.proxy/colyseus${FU}${UU.pathname}${UU.search}`
-     }
-   },
-   13523: (UU, jU, eU) => {
-     var nU, FU, OU, pU, KU = eU(13432),
-       TU = eU(13526),
-       wU = eU(13490);
-     nU = new WeakMap, FU = new WeakMap, OU = new WeakMap, pU = new WeakMap, jU.Auth = class {
-       constructor(UU) {
-         this.http = UU, this.settings = {
- ... (6609 more removed lines; see GitHub link above)
+   13351: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => sP,
+       e: () => VP,
+       h: () => mP,
+       i: () => xP,
+       j: () => hP,
+       k: () => LP,
+       n: () => FP,
+       q: () => RP,
+       s: () => HP
+     });
+     const Me = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
+       qe = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
+       ye = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
+       Ye = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+ ... (121 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L6893-L7227` → after: `L144-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L144-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/260.js#L144-L147) · [Before (L6893-L7227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/260.js#L6893-L7227)

```diff
-       return UU.JG = function(UU) {
-         const jU = new Set;
-         for (let nU = 0, OU = UU.length; nU < OU; nU++) {
-           const OU = UU[nU],
-             pU = OU.refId,
-             TU = OU.ref,
-             wU = eU[pU];
-           if (wU) {
-             if ((OU.op & FU.DELETE) === FU.DELETE && Bn.isSchema(OU.previousValue)) {
-               const UU = eU[OU.previousValue[KU]]?.[FU.DELETE];
-               for (let jU = UU?.length - 1; jU >= 0; jU--) UU[jU]()
-             }
-             if (Bn.isSchema(TU)) {
-               if (!jU.has(pU)) {
-                 const UU = wU?.[FU.REPLACE];
-                 for (let jU = UU?.length - 1; jU >= 0; jU--) UU[jU]()
- ... (319 more removed lines; see GitHub link above)
+     const sP = new Map([...YP].map((ee => {
+       const Pe = Object.keys(tP).filter((Pe => Pe.startsWith(ee) && /^[A-Z]/.test(Pe.slice(ee.length))));
+       return [ee, Pe]
+     })));
```

#### 3. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L7230-L7311` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/260.js#L150-L151) · [Before (L7230-L7311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/260.js#L7230-L7311)

```diff
-       return new pF((() => new UU), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
-     }
-     Rj("map", {
-       constructor: Fn
-     }), Rj("array", {
-       constructor: en
-     }), Rj("set", {
-       constructor: pn
-     }), Rj("collection", {
-       constructor: On
-     })
-   },
-   13432: (UU, jU, eU) => {
-     eU.r(jU), eU.d(jU, {
-       __addDisposableResource: () => GU,
-       __assign: () => OU,
- ... (66 more removed lines; see GitHub link above)
+       const Pe = lP.get(ee);
+       if (void 0 === Pe) throw new Error(`Invalid sound name ${ee} (not in any sound group)`);
```

#### 4. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L7362-L7401` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/260.js#L156) · [Before (L7362-L7401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/260.js#L7362-L7401)

```diff
-       return "symbol" === typeof UU ? UU : "".concat(UU)
-     }
- 
-     function AU(UU, jU, eU) {
-       return "symbol" === typeof jU && (jU = jU.description ? "[".concat(jU.description, "]") : ""), Object.defineProperty(UU, "name", {
-         configurable: !0,
-         value: eU ? "".concat(eU, " ", jU) : jU
-       })
-     }
- 
-     function lU(UU, jU) {
-       if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(UU, jU)
-     }
- 
-     function JU(UU, jU, eU, nU) {
-       return new(eU || (eU = Promise))((function(FU, OU) {
- ... (24 more removed lines; see GitHub link above)
+       return QP(ee).group
```

#### 5. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L7404-L7490` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/260.js#L159-L160) · [Before (L7404-L7490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/260.js#L7404-L7490)

```diff
-     function WU(UU, jU) {
-       var eU, nU, FU, OU = {
-           label: 0,
-           sent: function() {
-             if (1 & FU[0]) throw FU[1];
-             return FU[1]
-           },
-           trys: [],
-           ops: []
-         },
-         pU = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
-       return pU.next = KU(0), pU.throw = KU(1), pU.return = KU(2), "function" === typeof Symbol && (pU[Symbol.iterator] = function() {
-         return this
-       }), pU;
- 
-       function KU(KU) {
- ... (71 more removed lines; see GitHub link above)
+     function RP(ee) {
+       return QP(ee).file
```

#### 6. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L7494-L7506` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/260.js#L164) · [Before (L7494-L7506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/260.js#L7494-L7506)

```diff
-       var jU = "function" === typeof Symbol && Symbol.iterator,
-         eU = jU && UU[jU],
-         nU = 0;
-       if (eU) return eU.call(UU);
-       if (UU && "number" === typeof UU.length) return {
-         next: function() {
-           return UU && nU >= UU.length && (UU = void 0), {
-             value: UU && UU[nU++],
-             done: !UU
-           }
-         }
-       };
-       throw new TypeError(jU ? "Object is not iterable." : "Symbol.iterator is not defined.")
+       return lP.has(ee)
```

#### 7. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L7510-L7548` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/260.js#L168) · [Before (L7510-L7548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/260.js#L7510-L7548)

```diff
-       var eU = "function" === typeof Symbol && UU[Symbol.iterator];
-       if (!eU) return UU;
-       var nU, FU, OU = eU.call(UU),
-         pU = [];
-       try {
-         for (;
-           (void 0 === jU || jU-- > 0) && !(nU = OU.next()).done;) pU.push(nU.value)
-       } catch (KU) {
-         FU = {
-           error: KU
-         }
-       } finally {
-         try {
-           nU && !nU.done && (eU = OU.return) && eU.call(OU)
-         } finally {
-           if (FU) throw FU.error
- ... (23 more removed lines; see GitHub link above)
+       return hP(ee).includes(Pe)
```

#### 8. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L7552-L7594` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/260.js#L172-L173) · [Before (L7552-L7594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/260.js#L7552-L7594)

```diff
-       return this instanceof LU ? (this.v = UU, this) : new LU(UU)
-     }
- 
-     function SU(UU, jU, eU) {
-       if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
-       var nU, FU = eU.apply(UU, jU || []),
-         OU = [];
-       return nU = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), pU("next"), pU("throw"), pU("return", (function(UU) {
-         return function(jU) {
-           return Promise.resolve(jU).then(UU, wU)
-         }
-       })), nU[Symbol.asyncIterator] = function() {
-         return this
-       }, nU;
- 
-       function pU(UU, jU) {
- ... (27 more removed lines; see GitHub link above)
+       if (!(ee in tP)) throw new Error(`Invalid sound group ${ee}`);
+       return Object.keys(tP[ee].sounds)
```

#### 9. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L7598-L7612` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/260.js#L178-L179) · [Before (L7598-L7612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/260.js#L7598-L7612)

```diff
-       var jU, eU;
-       return jU = {}, nU("next"), nU("throw", (function(UU) {
-         throw UU
-       })), nU("return"), jU[Symbol.iterator] = function() {
-         return this
-       }, jU;
- 
-       function nU(nU, FU) {
-         jU[nU] = UU[nU] ? function(jU) {
-           return (eU = !eU) ? {
-             value: LU(UU[nU](jU)),
-             done: !1
-           } : FU ? FU(jU) : jU
-         } : FU
-       }
+       let Pe = uP.get(ee);
+       return void 0 === Pe && (Pe = [...lP.keys()].filter((Pe => Pe.startsWith(ee))), uP.set(ee, Pe)), Pe
```

#### 10. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L7616-L7634` → after: `L185-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L185-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/260.js#L185-L193) · [Before (L7616-L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/260.js#L7616-L7634)

```diff
-       if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
-       var jU, eU = UU[Symbol.asyncIterator];
-       return eU ? eU.call(UU) : (UU = fU(UU), jU = {}, nU("next"), nU("throw"), nU("return"), jU[Symbol.asyncIterator] = function() {
-         return this
-       }, jU);
- 
-       function nU(eU) {
-         jU[eU] = UU[eU] && function(jU) {
-           return new Promise((function(nU, FU) {
-             (function(UU, jU, eU, nU) {
-               Promise.resolve(nU).then((function(jU) {
-                 UU({
-                   value: jU,
-                   done: eU
-                 })
-               }), jU)
- ... (3 more removed lines; see GitHub link above)
+       const Pe = HP(ee),
+         Ne = Pe[Math.floor(Math.random() * Pe.length)];
+       if (Pe.length > 1) {
+         const Pe = function(ee, Pe) {
+           const Ne = `${Pe}\n${ee}`;
+           let Me = dP.get(Ne);
+           return void 0 === Me && (Me = HP(ee).filter((ee => lP.get(ee).group === Pe)), dP.set(Ne, Me)), Me
+         }(ee, lP.get(Ne).group);
+         Pe.length > 1 ? XP.set(Ne, Pe) : XP.delete(Ne)
```

#### 11. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L7636-L7664` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/260.js#L195) · [Before (L7636-L7664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/260.js#L7636-L7664)

```diff
-     }
- 
-     function XU(UU, jU) {
-       return Object.defineProperty ? Object.defineProperty(UU, "raw", {
-         value: jU
-       }) : UU.raw = jU, UU
-     }
-     var oU = Object.create ? function(UU, jU) {
-         Object.defineProperty(UU, "default", {
-           enumerable: !0,
-           value: jU
-         })
-       } : function(UU, jU) {
-         UU.default = jU
-       },
-       EU = function(UU) {
- ... (13 more removed lines; see GitHub link above)
+       return Ne
```

#### 12. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L7668-L7688` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/260.js#L199) · [Before (L7668-L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/260.js#L7668-L7688)

```diff
-       return UU && UU.__esModule ? UU : {
-         default: UU
-       }
-     }
- 
-     function rU(UU, jU, eU, nU) {
-       if ("a" === eU && !nU) throw new TypeError("Private accessor was defined without a getter");
-       if ("function" === typeof jU ? UU !== jU || !nU : !jU.has(UU)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
-       return "m" === eU ? nU : "a" === eU ? nU.call(UU) : nU ? nU.value : jU.get(UU)
-     }
- 
-     function YU(UU, jU, eU, nU, FU) {
-       if ("m" === nU) throw new TypeError("Private method is not writable");
-       if ("a" === nU && !FU) throw new TypeError("Private accessor was defined without a setter");
-       if ("function" === typeof jU ? UU !== jU || !FU : !jU.has(UU)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return "a" === nU ? FU.call(UU, eU) : FU ? FU.value = eU : jU.set(UU, eU), eU
- ... (5 more removed lines; see GitHub link above)
+       return XP.get(ee)
```

#### 13. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L7692-L7744` → after: `L211-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L211-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/260.js#L211-L215) · [Before (L7692-L7744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/260.js#L7692-L7744)

```diff
-       if (null !== jU && void 0 !== jU) {
-         if ("object" !== typeof jU && "function" !== typeof jU) throw new TypeError("Object expected.");
-         var nU, FU;
-         if (eU) {
-           if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
-           nU = jU[Symbol.asyncDispose]
-         }
-         if (void 0 === nU) {
-           if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
-           nU = jU[Symbol.dispose], eU && (FU = nU)
-         }
-         if ("function" !== typeof nU) throw new TypeError("Object not disposable.");
-         FU && (nU = function() {
-           try {
-             FU.call(this)
-           } catch (UU) {
- ... (37 more removed lines; see GitHub link above)
+       ee.volume(Pe, Ne);
+       if (!(Pe >= 0 && Pe <= 1)) return;
+       if (!("loaded" !== ee.state() || ee._playLock)) return;
+       const Me = ee._soundById(Ne);
+       Me && (Me._volume = Pe)
```

#### 14. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L7748-L7784` → after: `L220-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L220-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/260.js#L220-L229) · [Before (L7748-L7784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/260.js#L7748-L7784)

```diff
-       return "string" === typeof UU && /^\.\.?\//.test(UU) ? UU.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(UU, eU, nU, FU, OU) {
-         return eU ? jU ? ".jsx" : ".js" : !nU || FU && OU ? nU + FU + "." + OU.toLowerCase() + "js" : UU
-       })) : UU
-     }
-     const iU = {
-       __extends: FU,
-       __assign: OU,
-       __rest: pU,
-       __decorate: KU,
-       __param: TU,
-       __esDecorate: wU,
-       __runInitializers: qU,
-       __propKey: uU,
-       __setFunctionName: AU,
-       __metadata: lU,
-       __awaiter: JU,
- ... (21 more removed lines; see GitHub link above)
+       const Ne = () => {
+         if (function(ee) {
+             return "loaded" === ee.state() && !ee.playing() && !ee._playLock
+           }(ee)) {
+           for (const Pe of ye) ee.off(Pe, Ne);
+           ee.unload(), null === Pe || void 0 === Pe || Pe()
+         }
+       };
+       for (const Me of ye) ee.on(Me, Ne);
+       Ne()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/261.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/261.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9)

#### 1. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/261.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/261.js#L2)

```diff
- export const ids = [261];
+ export const ids = [261, 262];
```

#### 2. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4-L9` → after: `L4-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/261.js#L4-L33) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/261.js#L4-L9)

```diff
-   13536: (UU, jU, eU) => {
-     eU.r(jU);
-     var nU = eU(8051),
-       FU = eU(13538),
-       OU = eU(13544),
-       pU = eU(2344);
+   13354: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       openRankBenefitPopup: () => ne
+     });
+     var Me = Ne(1373),
+       qe = Ne.n(Me),
+       ye = Ne(64),
+       Ye = Ne(722),
+       te = Ne(2086),
+       le = Ne(4157),
+       se = Ne(4697),
+       Qe = Ne(1993),
+       xe = Ne(2742),
+       Re = Ne(4866),
+       Le = Ne(1535),
+       me = Ne(1834),
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L11-L13` → after: `L35-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L35-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/261.js#L35-L192) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/261.js#L11-L13)

```diff
-     (0, pU.c)((UU => {
-       KU ??= new nU.Howl({
-         src: [...(0, OU.r)("uiClick").src]
+     var Je = Ne(1411);
+     let ve = null;
+     const pe = 4;
+ 
+     function Ae(ee) {
+       var Pe, Ne;
+       let {
+         popup: Me,
+         placement: Qe,
+         closePopup: me
+       } = ee;
+       const {
+         t: ze
+       } = (0, Le.D)(), {
+         userContext: We
+       } = (0, Xe.d)(), ke = (0, Fe.e)(), De = We.getPlayerRanks().includes(Ye.g.rank), ve = (0, ye.useRef)(De), [Ae, ne] = (0, ye.useState)(xe.subscriptionsSold), Ue = ke && (0, xe.subscriptionsSold)() && Ae, we = null !== (Pe = Me.noteKey) && void 0 !== Pe ? Pe : ke ? function(e … [truncated]
+ ... (142 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L15-L17` → after: `L194-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L194-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/261.js#L194-L305) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/261.js#L15-L17)

```diff
-       const jU = KU.play(FU.b);
-       (0, FU.c)(KU, .5 * UU, jU)
-     }))
+       me.NotificationProvider.showCustomPopup({
+         body: Ne => (0, Je.jsx)(Ae, {
+           popup: ee,
+           placement: Pe,
+           closePopup: Ne
+         }),
+         middleScreenPopupClassName: "RankBenefitPopupPanel",
+         disableExitButton: !0,
+         unlockPointerKey: "rankBenefitPopup"
+       }).getResult().finally((() => {
+         ve = null
+       }))
+     }
+   },
+   13363: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+ ... (96 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/262.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/262.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e)

#### 1. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L4-L14` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/262.js#L4-L6) · [Before (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/262.js#L4-L14)

```diff
-   13544: (UU, jU, eU) => {
-     eU.d(jU, {
-       d: () => wj,
-       f: () => Hj,
-       g: () => Jj,
-       j: () => uj,
-       l: () => Wj,
-       m: () => lj,
-       q: () => Dj,
-       r: () => Aj,
-       t: () => zj
+   13354: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       openRankBenefitPopup: () => ne
```

#### 2. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L16-L169` → after: `L8-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/262.js#L8-L37) · [Before (L16-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/262.js#L16-L169)

```diff
-     const nU = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       FU = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       OU = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       pU = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       KU = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       TU = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       wU = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       qU = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       uU = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       AU = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       lU = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       JU = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       WU = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       aU = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       zU = JSON.parse('{"sounds":{"lavaEnter":{"src":["/sounds/generatedSounds/liquid/lavaEnter.4c0623ee7e.ogg","/sounds/generatedSounds/liquid/lavaEnter.0890be4f63.m4a"],"ms":1200},"lavaExit":{"src":["/sounds/generatedSounds/liquid/lavaExit.51ddfe025d.ogg","/sounds/generatedSoun … [truncated]
-       fU = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
- ... (138 more removed lines; see GitHub link above)
+     var Me = Ne(1373),
+       qe = Ne.n(Me),
+       ye = Ne(64),
+       Ye = Ne(722),
+       te = Ne(2086),
+       le = Ne(4157),
+       se = Ne(4697),
+       Qe = Ne(1993),
+       xe = Ne(2742),
+       Re = Ne(4866),
+       Le = Ne(1535),
+       me = Ne(1834),
+       he = Ne(1838),
+       ue = Ne(4217),
+       He = Ne(1974),
+       Xe = Ne(1458),
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L172-L182` → after: `L40-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L40-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/262.js#L40-L54) · [Before (L172-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/262.js#L172-L182)

```diff
-       if (!(UU in Kj)) throw new Error(`Invalid sound group ${UU}`);
-       return Object.keys(Kj[UU].sounds)
-     }
-     const aj = new Map;
- 
-     function zj(UU) {
-       let jU = aj.get(UU);
-       return void 0 === jU && (jU = [...Tj.keys()].filter((jU => jU.startsWith(UU))), aj.set(UU, jU)), jU
-     }
-     const fj = new Map,
-       tj = new Map;
+       var Pe, Ne;
+       let {
+         popup: Me,
+         placement: Qe,
+         closePopup: me
+       } = ee;
+       const {
+         t: ze
+       } = (0, Le.D)(), {
+         userContext: We
+       } = (0, Xe.d)(), ke = (0, Fe.e)(), De = We.getPlayerRanks().includes(Ye.g.rank), ve = (0, ye.useRef)(De), [Ae, ne] = (0, ye.useState)(xe.subscriptionsSold), Ue = ke && (0, xe.subscriptionsSold)() && Ae, we = null !== (Pe = Me.noteKey) && void 0 !== Pe ? Pe : ke ? function(e … [truncated]
+         return "homes" !== ee.benefit ? null : "rankBenefit:homeLockedTitle" === ee.titleKey ? "rankBenefit:homeLockedHint" : ee.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
+       }(Me) : null, Ee = ke && (0, te.g)(Ye.g.id, Date.now()), Te = (0, Ve.f)(Ee && Ue), oe = (0, Ve.e)(ke), ge = function(ee, Pe) {
+         return null === Pe ? `rankBenefitPopup:${ee}` : `rankBenefitPopup:${ee}:${Pe}`
+       }(Me.benefit, Qe), Ge = ke ? Ue || !Ee ? "cancel" : "content" : "confirm";
```

#### 4. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L184-L193` → after: `L56-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L56-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/262.js#L56-L70) · [Before (L184-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/262.js#L184-L193)

```diff
-     function Hj(UU) {
-       const jU = zj(UU),
-         eU = jU[Math.floor(Math.random() * jU.length)];
-       if (jU.length > 1) {
-         const jU = function(UU, jU) {
-           const eU = `${jU}\n${UU}`;
-           let nU = tj.get(eU);
-           return void 0 === nU && (nU = zj(UU).filter((UU => Tj.get(UU).group === jU)), tj.set(eU, nU)), nU
-         }(UU, Tj.get(eU).group);
-         jU.length > 1 ? fj.set(eU, jU) : fj.delete(eU)
+       function re() {
+         const ee = le.m.id;
+         (0, Ke.c)(me, {
+           productId: ee,
+           logIn: (ee, Pe) => {
+             (0, Ze.q)(Me.benefit, ge), (0, Re.g)(ee, Pe)
+           },
+           source: ge,
+           doneValue: "self:superRank",
+           pointerKey: "rankBenefitBuy",
+           failedPointerKey: "rankBenefitBuyFailed",
+           onRefused: Pe => {
+             Pe === se.f.rankTierNotSold && (0, je.b)(ee)
+           }
+         })
```

#### 5. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L195` → after: `L72-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L72-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/262.js#L72-L154) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/262.js#L195)

```diff
-       return eU
+       return (0, ye.useEffect)((() => {
+         De && !ve.current && me(), ve.current = De
+       }), [De, me]), (0, Je.jsxs)(he.m, {
+         className: "RankBenefitPopup",
+         title: Me.titleKey,
+         subtitle: ke ? Me.textKey : null !== (Ne = Me.textKeyNoPurchase) && void 0 !== Ne ? Ne : Me.textKey,
+         textOpts: {
+           title: Me.params,
+           subtitle: Me.params
+         },
+         confirm: ke ? void 0 : {
+           text: "general:ok",
+           onClick: me
+         },
+         padStartsOn: Ge,
+         cancel: ke ? {
+ ... (67 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L199` → after: `L158-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L158-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/262.js#L158-L205) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/262.js#L199)

```diff
-       return fj.get(UU)
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const Ne = function(ee, Pe, Ne) {
+         return null !== Pe || ee.onlyWhereSold && !Ne() ? void 0 !== ee.limitLine && Pe !== ee.benefit ? {
+           kind: "line",
+           line: ee.limitLine
+         } : {
+           kind: "drop"
+         } : {
+           kind: "open"
+         }
+       }(ee, ve, Fe.c);
+       if ("open" !== Ne.kind) return void("line" === Ne.kind && function(ee) {
+         var Pe;
+         ke.d.addMessage({
+           content: [ee]
+         });
+ ... (32 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L202` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/262.js#L208) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/262.js#L202)

```diff
-   13538: (UU, jU, eU) => {
+   13363: (ee, Pe, Ne) => {
```

#### 8. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L204-L206` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/262.js#L210) · [Before (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/262.js#L204-L206)

```diff
-       b: () => nU,
-       c: () => FU,
-       f: () => pU
+       c: () => Qe
```

#### 9. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L208-L217` → after: `L212-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L212-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/262.js#L212-L218) · [Before (L208-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/262.js#L208-L217)

```diff
-     const nU = "__default";
- 
-     function FU(UU, jU, eU) {
-       UU.volume(jU, eU);
-       if (!(jU >= 0 && jU <= 1)) return;
-       if (!("loaded" !== UU.state() || UU._playLock)) return;
-       const nU = UU._soundById(eU);
-       nU && (nU._volume = jU)
-     }
-     const OU = ["end", "stop", "playerror"];
+     var Me = Ne(1993),
+       qe = Ne(1663),
+       ye = Ne(1834),
+       Ye = Ne(4620),
+       te = Ne(4706),
+       le = Ne(4864);
+     let se = !1;
```

#### 10. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L220-L225` → after: `L221-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L221-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/262.js#L221-L246) · [Before (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/262.js#L220-L225)

```diff
-       const eU = () => {
-         if (function(UU) {
-             return "loaded" === UU.state() && !UU.playing() && !UU._playLock
-           }(UU)) {
-           for (const jU of OU) UU.off(jU, eU);
-           UU.unload(), null === jU || void 0 === jU || jU()
+       se ? ee() : ((0, qe.A)(Pe.pointerKey), ee(), async function(ee) {
+         let {
+           productId: Pe,
+           logIn: Ne,
+           source: Qe,
+           doneValue: xe,
+           pointerKey: Re,
+           failedPointerKey: Le,
+           onRefused: me
+         } = ee;
+         se = !0;
+         try {
+           const ee = await (0, te.g)(Pe, null, Ne, Qe);
+           if (!ee) return;
+           const qe = await Ye.premiumCurrencyWalletStore.purchase(Pe, null, ee, Qe);
+           if (null !== qe) return null === me || void 0 === me || me(qe), void ye.NotificationProvider.showAlertPopup({
+ ... (10 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L227-L229` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/262.js#L248) · [Before (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/262.js#L227-L229)

```diff
-       };
-       for (const nU of OU) UU.on(nU, eU);
-       eU()
+       }(Pe))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/263.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/263.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2)

#### 1. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/263.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/263.js#L2)

```diff
- export const ids = [263, 264];
+ export const ids = [263];
```

#### 2. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/263.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/263.js#L4)

```diff
-   13548: (UU, jU, eU) => {
+   66615: (ee, Pe, Ne) => {
```

#### 3. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/263.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/263.js#L6)

```diff
-       openRankBenefitPopup: () => iU
+       closeLobbyPromoPopup: () => Ke,
+       openLobbyPromoPopup: () => je
```

#### 4. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L8` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/263.js#L9) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/263.js#L8)

```diff
-     var nU = eU(1406),
+     var Me = Ne(1373),
```

#### 5. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L10-L36` → after: `L11-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/263.js#L11-L27) · [Before (L10-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/263.js#L10-L36)

```diff
-       OU = eU(70),
-       pU = eU(4242),
-       KU = eU(4763),
-       TU = eU(752),
-       wU = eU(2105),
-       qU = eU(2004),
-       uU = eU(2776),
-       AU = eU(4945),
-       lU = eU(1666),
-       JU = eU(1527),
-       WU = eU(1853),
-       aU = eU(4702),
-       zU = eU(1858),
-       fU = eU(4772),
-       tU = eU(4297),
-       HU = eU(1979),
- ... (11 more removed lines; see GitHub link above)
+       ye = Ne(2077),
+       Ye = Ne(4157),
+       te = Ne(3300),
+       le = Ne(1993),
+       se = Ne(4866),
+       Qe = Ne(1535),
+       xe = Ne(1834),
+       Re = Ne(1874),
+       Le = Ne(4217),
+       me = Ne(1974),
+       he = Ne(1458),
+       ue = Ne(4982),
+       He = Ne(3237),
+       Xe = Ne(13363),
+       de = Ne(3235),
+       Ve = Ne(4976),
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L47-L49` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/263.js#L33-L34) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/263.js#L47-L49)

```diff
-         popup: nU,
-         placement: EU,
-         closePopup: BU
+         pack: Me,
+         close: xe
```

#### 7. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L53` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/263.js#L38) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/263.js#L53)

```diff
-       } = (0, JU.P)(), {
+       } = (0, Qe.D)(), {
```

#### 8. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L55-L96` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/263.js#L40-L44) · [Before (L55-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/263.js#L55-L96)

```diff
-       } = (0, DU.b)(), IU = (0, SU.c)(), yU = rU.getPlayerRanks().includes(TU.h.rank), iU = (0, OU.useRef)(yU), [gU, QU] = (0, OU.useState)(uU.subscriptionsSold), CU = IU && (0, uU.subscriptionsSold)() && gU, mU = null !== (jU = nU.noteKey) && void 0 !== jU ? jU : IU ? function(U … [truncated]
-         return "homes" !== UU.benefit ? null : "rankBenefit:homeLockedTitle" === UU.titleKey ? "rankBenefit:homeLockedHint" : UU.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
-       }(nU) : null, kU = IU && (0, wU.d)(TU.h.id, Date.now()), sU = (0, LU.g)(kU && CU), bU = (0, LU.c)(IU), MU = function(UU, jU) {
-         return null === jU ? `rankBenefitPopup:${UU}` : `rankBenefitPopup:${UU}:${jU}`
-       }(nU.benefit, EU), xU = IU ? CU || !kU ? "cancel" : "content" : "confirm";
- 
-       function vU() {
-         VU ? BU() : ((0, lU.B)(hU), BU(), async function(UU, jU) {
-           VU = !0;
-           try {
-             const eU = pU.j.id,
-               nU = await (0, fU.l)(eU, null, UU, jU);
-             if (!nU) return;
-             const FU = await aU.premiumCurrencyWalletStore.purchase(eU, null, nU, jU);
-             if (null !== FU) return FU === KU.g.rankTierNotSold && (0, XU.e)(eU), void WU.NotificationProvider.showAlertPopup({
-               title: FU,
- ... (26 more removed lines; see GitHub link above)
+       } = (0, he.d)(), je = ye.d[Me], Ke = null !== (Pe = null === (Ne = (0, Ye.j)((0, Ye.d)(Me))) || void 0 === Ne ? void 0 : Ne.price) && void 0 !== Pe ? Pe : null, ze = (0, te.x)(Me, Ze.getOwnedCosmeticPacks()), We = (0, He.k)(Me);
+       return (0, Fe.jsxs)("div", {
+         className: qe()("LobbyPromo", `LobbyPromo-${je.tier}`),
+         children: [(0, Fe.jsx)(me.l, {
+           className: "LobbyPromoExit",
```

#### 9. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L98-L125` → after: `L46-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L46-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/263.js#L46-L57) · [Before (L98-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/263.js#L98-L125)

```diff
-         },
-         padStartsOn: xU,
-         cancel: IU ? {
-           text: "rankBenefit:notNow",
-           onClick: BU
-         } : void 0,
-         footer: IU && (0, YU.jsx)("button", {
-           type: "button",
-           className: "RankBenefitPopupAllBenefits",
-           onClick: () => {
-             BU(), (0, NU.u)(nU.benefit, MU)
-           },
-           children: ZU("rankBenefit:seeAllBenefits")
-         }),
-         children: [(0, YU.jsx)(cU.d, {
-           className: "RankBenefitPopupLogo"
- ... (12 more removed lines; see GitHub link above)
+         }), (0, Fe.jsxs)("div", {
+           className: "LobbyPromoArt",
+           children: [(0, Fe.jsx)("div", {
+             className: "LobbyPromoGlow"
+           }), We && (0, Fe.jsx)("img", {
+             className: "LobbyPromoFigure",
+             src: We,
+             alt: je.displayName,
+             draggable: !1
+           })]
+         }), (0, Fe.jsxs)("div", {
+           className: "LobbyPromoInfo",
```

#### 10. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L127-L145` → after: `L59-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L59-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/263.js#L59-L76) · [Before (L127-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/263.js#L127-L145)

```diff
-             onOfferedChange: QU,
-             gold: !0,
-             source: MU,
-             inPopup: !0,
-             lapsed: nU.lapsed
-           }), sU && (0, YU.jsx)("div", {
-             className: "RankBenefitPopupOneOff",
-             children: (0, YU.jsx)(LU.b, {
-               days: pU.j.product.days,
-               price: pU.j.price,
-               onClick: vU
-             })
-           }), kU && !sU && (0, YU.jsx)("div", {
-             className: "StoreCta RankBenefitPopupBuy",
-             children: (0, YU.jsxs)(HU.i, {
-               className: FU()({
- ... (3 more removed lines; see GitHub link above)
+             tier: je.tier,
+             className: "LobbyPromoTier"
+           }), (0, Fe.jsx)("h2", {
+             className: "LobbyPromoName",
+             children: je.displayName
+           }), (0, Fe.jsx)(ue.e, {
+             pack: Me,
+             className: "LobbyPromoPerks",
+             withAura: !0
+           }), ze ? (0, Fe.jsxs)("div", {
+             className: "LobbyPromoOwned",
+             children: [(0, Fe.jsx)(Re.b, {
+               name: "check"
+             }), " ", Se("general:owned")]
+           }) : null !== Ke && (0, Fe.jsx)("div", {
+             className: "LobbyPromoBuy",
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L147-L149` → after: `L78-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L78-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/263.js#L78-L96) · [Before (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/263.js#L147-L149)

```diff
-               analyticsClick: {
-                 id: "store.buy",
-                 value: "superRank"
+               onClick: function() {
+                 (0, le.reportAnalyticsClick)({
+                   id: "lobby_promo.buy",
+                   value: Me
+                 }), (0, Xe.c)(xe, {
+                   productId: (0, Ye.d)(Me),
+                   logIn: (ee, Pe) => {
+                     (0, de.o)({
+                       mode: "self",
+                       source: "lobbyPromo",
+                       openItem: Me,
+                       highlight: Me
+                     }), (0, se.g)(ee, Pe)
+                   },
+                   source: "lobbyPromo",
+                   doneValue: `self:${Me}`,
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L151-L161` → after: `L98-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L98-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/263.js#L98-L102) · [Before (L151-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/263.js#L151-L161)

```diff
-               onClick: vU,
-               children: [(0, YU.jsx)("span", {
-                 className: "StoreCtaLabel",
-                 children: ZU("store:buyDays", {
-                   days: pU.j.product.days
-                 })
-               }), (0, YU.jsxs)("span", {
-                 className: "StoreCtaPrice",
-                 children: ["\xb7", (0, YU.jsx)(tU.f, {
-                   amount: pU.j.price
-                 })]
+               children: [(0, Fe.jsxs)("span", {
+                 className: "LobbyPromoBuyLabel",
+                 children: [Se("general:buy"), " \xb7"]
+               }), (0, Fe.jsx)(Le.d, {
+                 amount: Ke
```

#### 13. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L170-L204` → after: `L111-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L111-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/263.js#L111-L114) · [Before (L170-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/263.js#L170-L204)

```diff
-       let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const eU = function(UU, jU, eU) {
-         return null !== jU || UU.onlyWhereSold && !eU() ? void 0 !== UU.limitLine && jU !== UU.benefit ? {
-           kind: "line",
-           line: UU.limitLine
-         } : {
-           kind: "drop"
-         } : {
-           kind: "open"
-         }
-       }(UU, IU, SU.b);
-       if ("open" !== eU.kind) return void("line" === eU.kind && function(UU) {
-         var jU;
-         ZU.b.addMessage({
-           content: [UU]
-         });
- ... (19 more removed lines; see GitHub link above)
+       if (null !== Se) return;
+       (0, le.reportAnalyticsClick)({
+         id: "lobby_promo.shown",
+         value: ee
```

#### 14. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L206` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/263.js#L116) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/263.js#L206)

```diff
-       WU.NotificationProvider.showCustomPopup({
+       const Pe = xe.NotificationProvider.showCustomPopup({
```

#### 15. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L208-L210` → after: `L118-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/263.js#L118-L119) · [Before (L208-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/263.js#L208-L210)

```diff
-           popup: UU,
-           placement: jU,
-           closePopup: eU
+           pack: ee,
+           close: Pe
```

#### 16. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L212` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/263.js#L121) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/263.js#L212)

```diff
-         middleScreenPopupClassName: "RankBenefitPopupPanel",
+         middleScreenPopupClassName: "LobbyPromoPanel",
```

#### 17. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L214-L216` → after: `L123-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L123-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/263.js#L123-L126) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/263.js#L214-L216)

```diff
-         unlockPointerKey: "rankBenefitPopup"
-       }).getResult().finally((() => {
-         IU = null
+         unlockPointerKey: "lobbyPromo"
+       });
+       Se = Pe, Pe.getResult().finally((() => {
+         Se === Pe && (Se = null)
```

#### 18. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L220` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/263.js#L135) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/263.js#L220)

```diff
-   13552: (UU, jU, eU) => {
+   13363: (ee, Pe, Ne) => {
```

#### 19. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L222-L224` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/263.js#L137) · [Before (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/263.js#L222-L224)

```diff
-       e: () => TU,
-       h: () => pU,
-       k: () => nU
+       c: () => Qe
```

#### 20. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L226-L230` → after: `L139-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L139-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/263.js#L139-L145) · [Before (L226-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/263.js#L226-L230)

```diff
-     const nU = "Plugin|RankBenefits|Popup",
-       FU = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
-       OU = 32,
-       pU = 4e3,
-       KU = 200;
+     var Me = Ne(1993),
+       qe = Ne(1663),
+       ye = Ne(1834),
+       Ye = Ne(4620),
+       te = Ne(4706),
+       le = Ne(4864);
+     let se = !1;
```

#### 21. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L232-L273` → after: `L147-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L147-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/263.js#L147-L175) · [Before (L232-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/263.js#L232-L273)

```diff
-     function TU(UU) {
-       if ("object" !== typeof UU || null === UU) return null;
-       const {
-         benefit: jU,
-         titleKey: eU,
-         textKey: nU,
-         params: pU,
-         lapsed: TU,
-         textKeyNoPurchase: wU,
-         details: qU,
-         noteKey: uU,
-         onlyWhereSold: AU,
-         limitLine: lU
-       } = UU;
-       if (JU = jU, !FU.includes(JU) || "string" !== typeof eU || "string" !== typeof nU || "boolean" !== typeof TU) return null;
-       var JU;
- ... (26 more removed lines; see GitHub link above)
+     function Qe(ee, Pe) {
+       se ? ee() : ((0, qe.A)(Pe.pointerKey), ee(), async function(ee) {
+         let {
+           productId: Pe,
+           logIn: Ne,
+           source: Qe,
+           doneValue: xe,
+           pointerKey: Re,
+           failedPointerKey: Le,
+           onRefused: me
+         } = ee;
+         se = !0;
+         try {
+           const ee = await (0, te.g)(Pe, null, Ne, Qe);
+           if (!ee) return;
+           const qe = await Ye.premiumCurrencyWalletStore.purchase(Pe, null, ee, Qe);
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/264.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/264.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6)

#### 1. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L4-L36` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/264.js#L4-L22) · [Before (L4-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/264.js#L4-L36)

```diff
-   13548: (UU, jU, eU) => {
-     eU.r(jU), eU.d(jU, {
-       openRankBenefitPopup: () => iU
-     });
-     var nU = eU(1406),
-       FU = eU.n(nU),
-       OU = eU(70),
-       pU = eU(4242),
-       KU = eU(4763),
-       TU = eU(752),
-       wU = eU(2105),
-       qU = eU(2004),
-       uU = eU(2776),
-       AU = eU(4945),
-       lU = eU(1666),
-       JU = eU(1527),
- ... (17 more removed lines; see GitHub link above)
+   42160: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => de,
+       e: () => Xe,
+       g: () => ue,
+       h: () => He
+     });
+     var Me = Ne(42166),
+       qe = Ne(42172);
+     const ye = "Plugin|SeasonPass|RewardsCredited",
+       Ye = 40;
+     const te = "Plugin|CreatorPurchases";
+     var le = Ne(13368),
+       se = Ne(42179),
+       Qe = Ne(4464),
+       xe = Ne(2640),
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L38-L49` → after: `L24-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L24-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/264.js#L24-L199) · [Before (L38-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/264.js#L38-L49)

```diff
-     var YU = eU(1435);
-     let IU = null;
-     const GU = 4,
-       hU = "rankBenefitBuy";
-     let VU = !1;
- 
-     function yU(UU) {
-       var jU, eU;
-       let {
-         popup: nU,
-         placement: EU,
-         closePopup: BU
+ 
+     function ue(ee) {
+       he = ee
+     }
+ 
+     function He() {
+       const ee = he;
+       return he = null, ee
+     }
+ 
+     function Xe(ee) {
+       return "refetchCode" === ee || ee === Me.e || ee === Me.c || "devDownloadJson" === ee || ee.startsWith("Plugin")
+     }
+ 
+     function de(ee, Pe) {
+       if ("refetchCode" !== ee)
+ ... (160 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L51-L83` → after: `L201-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L201-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/264.js#L201-L227) · [Before (L51-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/264.js#L51-L83)

```diff
-       const {
-         t: ZU
-       } = (0, JU.P)(), {
-         userContext: rU
-       } = (0, DU.b)(), IU = (0, SU.c)(), yU = rU.getPlayerRanks().includes(TU.h.rank), iU = (0, OU.useRef)(yU), [gU, QU] = (0, OU.useState)(uU.subscriptionsSold), CU = IU && (0, uU.subscriptionsSold)() && gU, mU = null !== (jU = nU.noteKey) && void 0 !== jU ? jU : IU ? function(U … [truncated]
-         return "homes" !== UU.benefit ? null : "rankBenefit:homeLockedTitle" === UU.titleKey ? "rankBenefit:homeLockedHint" : UU.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
-       }(nU) : null, kU = IU && (0, wU.d)(TU.h.id, Date.now()), sU = (0, LU.g)(kU && CU), bU = (0, LU.c)(IU), MU = function(UU, jU) {
-         return null === jU ? `rankBenefitPopup:${UU}` : `rankBenefitPopup:${UU}:${jU}`
-       }(nU.benefit, EU), xU = IU ? CU || !kU ? "cancel" : "content" : "confirm";
- 
-       function vU() {
-         VU ? BU() : ((0, lU.B)(hU), BU(), async function(UU, jU) {
-           VU = !0;
-           try {
-             const eU = pU.j.id,
-               nU = await (0, fU.l)(eU, null, UU, jU);
- ... (17 more removed lines; see GitHub link above)
+       if (me = Pe, !qe.includes(me) || "string" !== typeof Ne || "string" !== typeof Me || "boolean" !== typeof le) return null;
+       var me;
+       const he = {};
+       if ("object" === typeof Ye && null !== Ye)
+         for (const [qe, ye] of Object.entries(Ye)) "string" !== typeof ye && "number" !== typeof ye || (he[qe] = ye);
+       const ue = Array.isArray(Qe) ? Qe.filter((ee => "string" === typeof ee)).slice(0, ye) : [];
+       return {
+         benefit: Pe,
+         titleKey: Ne,
+         textKey: Me,
+         params: he,
+         lapsed: le,
+         ..."string" === typeof se ? {
+           textKeyNoPurchase: se
+         } : {},
+         ...ue.length > 0 ? {
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L85-L218` → after: `L229-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L229-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/264.js#L229-L250) · [Before (L85-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/264.js#L85-L218)

```diff
-       return (0, OU.useEffect)((() => {
-         yU && !iU.current && BU(), iU.current = yU
-       }), [yU, BU]), (0, YU.jsxs)(zU.n, {
-         className: "RankBenefitPopup",
-         title: nU.titleKey,
-         subtitle: IU ? nU.textKey : null !== (eU = nU.textKeyNoPurchase) && void 0 !== eU ? eU : nU.textKey,
-         textOpts: {
-           title: nU.params,
-           subtitle: nU.params
-         },
-         confirm: IU ? void 0 : {
-           text: "general:ok",
-           onClick: BU
-         },
-         padStartsOn: xU,
-         cancel: IU ? {
- ... (118 more removed lines; see GitHub link above)
+     }
+   },
+   42166: (ee, Pe, Ne) => {
+     function Me(ee) {
+       return "error" === ee || "notStarted" === ee
+     }
+     Ne.d(Pe, {
+       c: () => le,
+       e: () => te,
+       f: () => ye,
+       i: () => Ye,
+       m: () => Me,
+       p: () => qe
+     });
+     const qe = {
+         logs: "worldCodeLogsInChat",
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/265.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/265.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89)

#### 1. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/265.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/265.js#L4)

```diff
-   42583: (UU, jU, eU) => {
+   41825: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L8-L21` → after: `L5434-L5454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R5434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L5434-L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/265.js#L5434-L5454) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/265.js#L8-L21)

```diff
-       l: () => WU,
-       n: () => aU
-     });
-     var nU = eU(42588);
-     const FU = "Plugin|SeasonPass|RewardsCredited",
-       OU = 40;
-     const pU = "Plugin|CreatorPurchases";
-     var KU = eU(13552),
-       TU = eU(42592),
-       wU = eU(4542),
-       qU = eU(2690),
-       uU = eU(1827),
-       AU = eU(3502),
-       lU = eU(22);
+       l: () => qe
+     });
+     const Me = "code block",
+       qe = "World Code/";
+ 
+     function ye(ee) {
+       return ee.trim().toLowerCase().startsWith(qe.toLowerCase())
+     }
+ 
+     function Ye(ee) {
+       return ee.trim().slice(qe.length).replace(/^\.?\//, "")
+     }
+   },
+   42235: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       d: () => le,
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L25` → after: `L6679-L6739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6679-L6739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/265.js#L6679-L6739) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/265.js#L25)

```diff
-       JU = UU
+       const Pe = ee.can.roles.filter((Pe => "none" !== Pe || "none" !== ee.role));
+       return Pe.some((Pe => Pe !== ee.role)) ? Pe : []
+     }
+ 
+     function Qe(ee, Pe) {
+       if ("banned" === ee.section) return {
+         ...le,
+         unban: !0
+       };
+       if ("gone" === ee.section) return le;
+       const {
+         player: Ne
+       } = ee, Me = "here" === ee.section, qe = se(Ne), ye = Me && Pe && null !== Ne.gamemode && Ne.can.gamemode;
+       return {
+         gamemode: ye,
+         roles: qe,
+ ... (45 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L29-L30` → after: `L6743-L6754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6743-L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/265.js#L6743-L6754) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/265.js#L29-L30)

```diff
-       const UU = JU;
-       return JU = null, UU
+       const [ee, Pe] = (0, Me.useState)(new Map);
+       return {
+         get: Pe => ee.get(Pe),
+         hold: (0, Me.useCallback)(((ee, Ne, Me) => {
+           Pe((Pe => new Map(Pe).set(ee, Ne))), Me.then((() => {
+             Pe((Pe => {
+               const Ne = new Map(Pe);
+               return Ne.delete(ee), Ne
+             }))
+           }))
+         }), [])
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L34` → after: `L6773-L6806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6773-L6806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/265.js#L6773-L6806) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/265.js#L34)

```diff
-       return "refetchCode" === UU || UU === nU.g || UU === nU.c || "devDownloadJson" === UU || UU.startsWith("Plugin")
+       let {
+         loading: Pe,
+         schematics: Ne,
+         onSchematicPicked: Me,
+         selectedSchematicIdList: qe = [],
+         disableAutoExport: le
+       } = ee;
+       const {
+         t: se
+       } = (0, ye.D)();
+       return (0, xe.jsxs)("div", {
+         className: "SchematicList",
+         children: [Pe && (0, xe.jsx)(Ye.b, {}), !Pe && 0 === Ne.length && (0, xe.jsx)("div", {
+           className: "NoSchematicsText",
+           children: se("worldBuilder:noSavedSchematic")
+         }), !Pe && Ne.map((ee => (0, xe.jsx)(te.h, {
+ ... (18 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L37-L122` → after: `L6809-L6871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6809-L6871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/265.js#L6809-L6871) · [Before (L37-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/265.js#L37-L122)

```diff
-     function fU(UU, jU) {
-       if ("refetchCode" !== UU)
-         if (UU !== nU.g)
-           if (UU !== nU.c)
-             if ("Plugin|WorldBuilder|WorldLinked" !== UU)
-               if ("Plugin|MobAiPlugin|ShowPetUi" !== UU)
-                 if (UU !== TU.e)
-                   if (UU !== FU) {
-                     if (UU === pU) {
-                       if (null === (0, uU.d)().websocketUrl) return;
-                       let nU = !1;
-                       return (0, AU.d)((() => {
-                         nU = !0
-                       })), void Promise.all([eU.e(104), eU.e(105), eU.e(107), eU.e(106), eU.e(108), eU.e(103), eU.e(176)]).then((() => eU(56113))).then((UU => {
-                         let {
-                           onCreatorPurchaseGameMessage: eU
- ... (70 more removed lines; see GitHub link above)
+     function Le(ee) {
+       let {
+         ownedSchematics: Pe,
+         currentWorldSchematicId: Ne,
+         onClose: qe
+       } = ee;
+       const {
+         t: Ye
+       } = (0, ye.D)(), [te, Le] = (0, Me.useState)(null);
+       return (0, xe.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === te && (0, xe.jsxs)(xe.Fragment, {
+           children: [(0, xe.jsx)(Qe.b, {
+             role: "heading",
+             "aria-level": 1,
+             children: Ye("worldBuilder:schematicList")
+ ... (47 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L125` → after: `L6874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/265.js#L6874) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/265.js#L125)

```diff
-   42592: (UU, jU, eU) => {
+   38633: (ee, Pe, Ne) => {
```

#### 8. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L129` → after: `L6879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/265.js#L6879) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/265.js#L129)

```diff
-       h: () => KU
+       i: () => me
```

#### 9. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L131-L133` → after: `L6881-L6936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6881-L6936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/265.js#L6881-L6936) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/265.js#L131-L133)

```diff
-     const nU = "Plugin|Achievements",
-       FU = 8,
-       OU = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
+     var Me = Ne(1373),
+       qe = Ne.n(Me),
+       ye = Ne(64),
+       Ye = Ne(80),
+       te = Ne(1856),
+       le = Ne(1974),
+       se = Ne(1847),
+       Qe = Ne(1639),
+       xe = Ne(1535),
+       Re = Ne(38635),
+       Le = Ne(1411);
+ 
+     function me(ee) {
+       const [Pe, Ne] = (0, ye.useState)((() => (0, Re.k)(ee)));
+       return (0, ye.useEffect)((() => (Ne((0, Re.k)(ee)), (0, Re.I)((() => {
+         Ne((0, Re.k)(ee))
+ ... (40 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L136` → after: `L6939-L7102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6939-L7102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/265.js#L6939-L7102) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/265.js#L136)

```diff
-       return "object" === typeof UU && null !== UU && !Array.isArray(UU)
+       let {
+         tutorial: Pe,
+         step: Ne,
+         text: Me,
+         waitForClick: qe = !1,
+         onPrevious: ye
+       } = ee;
+       const {
+         t: Ye
+       } = (0, xe.D)(), te = He(Pe, Ne);
+       return (0, Le.jsxs)(Le.Fragment, {
+         children: [(0, Le.jsx)("div", {
+           className: "TutorialStepText",
+           children: Me
+         }), (0, Le.jsxs)("div", {
+           className: "TutorialStepButtons",
+ ... (148 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L140` → after: `L7132-L7164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7132-L7164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/265.js#L7132-L7164) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/265.js#L140)

```diff
-       return pU(UU) && OU.includes(UU.achKind) ? UU : (console.warn("Ignored a malformed achievements message"), null)
+       const Pe = ue(ee),
+         Ne = (0, ye.useRef)(null);
+       return Xe(ee, Pe, Ne, null), Pe ? (0, Ye.createPortal)((0, Le.jsx)("div", {
+         className: "TutorialCentreBackdrop",
+         children: (0, Le.jsx)("div", {
+           ref: Ne,
+           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
+           children: (0, Le.jsx)(de, {
+             ...ee
+           })
+         })
+       }), (0, se.n)()) : null
+     }
+   },
+   42185: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+ ... (17 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L143` → after: `L7167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/265.js#L7167) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/265.js#L143)

```diff
-   13552: (UU, jU, eU) => {
+   38635: (ee, Pe, Ne) => {
```

#### 13. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L147` → after: `L7177-L7182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7177-L7182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/265.js#L7177-L7182) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/265.js#L147)

```diff
-       k: () => nU
+       j: () => pe,
+       k: () => ze,
+       n: () => Se,
+       r: () => ve,
+       v: () => Je,
+       x: () => Ke
```

#### 14. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L149-L153` → after: `L7184-L7246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7184-L7246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/265.js#L7184-L7246) · [Before (L149-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/265.js#L149-L153)

```diff
-     const nU = "Plugin|RankBenefits|Popup",
-       FU = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
-       OU = 32,
-       pU = 4e3,
-       KU = 200;
+     var Me = Ne(37);
+     const qe = {
+         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
+         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
+       },
+       ye = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
+       Ye = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
+       te = ye.filter((ee => "docsButton" !== ee)),
+       le = Ye.filter((ee => "aiHelperButton" !== ee)),
+       se = "codeEditorTutorials",
+       Qe = {
+         codeBlockIntro: "codeBlockIntroShown",
+         worldCodeIntro: "worldCodeIntroShown"
+       },
+       xe = {
+         welcome: "welcomeComplete",
+ ... (47 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L171-L201` → after: `L7250-L7317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7250-L7317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/265.js#L7250-L7317) · [Before (L171-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/265.js#L171-L201)

```diff
-       const WU = {};
-       if ("object" === typeof pU && null !== pU)
-         for (const [FU, OU] of Object.entries(pU)) "string" !== typeof OU && "number" !== typeof OU || (WU[FU] = OU);
-       const aU = Array.isArray(qU) ? qU.filter((UU => "string" === typeof UU)).slice(0, OU) : [];
-       return {
-         benefit: jU,
-         titleKey: eU,
-         textKey: nU,
-         params: WU,
-         lapsed: TU,
-         ..."string" === typeof wU ? {
-           textKeyNoPurchase: wU
-         } : {},
-         ...aU.length > 0 ? {
-           details: aU
-         } : {},
- ... (15 more removed lines; see GitHub link above)
+       return (null === (Pe = ue) || void 0 === Pe ? void 0 : Pe.name) === ee ? ue.stepsDone : me
+     }
+ 
+     function Ke(ee, Pe) {
+       if (! function(ee) {
+           return ue ? ue.name === ee : "welcome" === ee
+         }(ee) || !Ze(Pe) || je(ee).has(Pe)) return !1;
+       if (ue) return !0;
+       const Ne = Qe[Pe];
+       return Ne ? !Ve()[Ne] || he.has(Pe) : !Ve()[xe[ee]]
+     }
+ 
+     function ze(ee) {
+       var Pe;
+       return null !== (Pe = Se(ee).find((Pe => Ke(ee, Pe)))) && void 0 !== Pe ? Pe : null
+     }
+ ... (52 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L206` → after: `L7339-L7340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7339-L7340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/265.js#L7339-L7340) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/265.js#L206)

```diff
-       j: () => OU,
+       i: () => Ye,
+       l: () => he,
```

#### 17. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L208-L209` → after: `L7342-L7483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7342-L7483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/265.js#L7342-L7483) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/265.js#L208-L209)

```diff
-       n: () => nU,
-       q: () => FU
+       p: () => Re,
+       s: () => Se,
+       w: () => ye,
+       z: () => Qe
+     });
+     var Me = Ne(2608);
+     const qe = [{
+       numLines: 7,
+       charsPerLine: 16,
+       uiFontSize: 3.3,
+       ingameFontSize: 25
+     }, {
+       numLines: 5,
+       charsPerLine: 11,
+       uiFontSize: 4.6,
+       ingameFontSize: 36
+ ... (126 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L212-L213` → after: `L7486-L7492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7486-L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/265.js#L7486-L7492) · [Before (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/265.js#L212-L213)

```diff
-         logs: "worldCodeLogsInChat",
-         errors: "worldCodeErrorsInChat"
+         files: {
+           "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
+           "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
+         },
+         dependencies: [],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
```

#### 19. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L215-L219` → after: `L7494-L7667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R7494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L7494-L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/265.js#L7494-L7667) · [Before (L215-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/265.js#L215-L219)

```diff
-       OU = "init";
-     const pU = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
-       KU = "worldCodeCallbackActivity",
-       TU = "codeBlockRun"
-   }
+       qe = {
+         files: {
+           "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\ … [truncated]
+         },
+         dependencies: ["helpers"],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every  … [truncated]
+       },
+       ye = {
+         files: {
+           "chunk.ts": 'import { setTimeout } from "./timers"\n\n/**\n * Forces a chunk to be loaded.\n * @param x - The x coordinate of the chunk\n * @param y - The y coordinate of the chunk\n * @param z - The z coordinate of the chunk\n * @param onLoaded - The function to call w … [truncated]
+           "index.ts": 'import { handleTimers } from "./timers"\n\ntick = () => {\n\thandleTimers()\n}\n\nexport { setTimeout, setInterval, clearTimeout, clearInterval } from "./timers"\nexport type { TimeoutId, IntervalId } from "./timers"\nexport { forceLoadChunk } from "./chunk … [truncated]
+           "random.ts": "/**\n * Generates a random integer between min and max, inclusive.\n * @param min - The minimum value.\n * @param max - The maximum value.\n * @param includeMax - Whether to include the max value in the range. Defaults to false.\n * @returns A random integ … [truncated]
+           "timers.ts": 'import { PlayerId } from "@bloxd"\n\ndeclare const __brand: unique symbol\ntype Branded<T, B> = T & { [__brand]: B }\nexport type TimeoutId = Branded<number, "TimeoutId">\nexport type IntervalId = Branded<number, "IntervalId">\n\nlet nextTimeoutId: number  … [truncated]
+         },
+         dependencies: [],
+ ... (158 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/266.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/266.js` (363 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e)

#### 1. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L2)

```diff
- export const ids = [266];
+ export const ids = [266, 303];
```

#### 2. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L4-L6)

```diff
-   42267: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => cU
+   38644: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       EverythingMenu: () => Xh,
+       preloadAchievementsBody: () => Hh
```

#### 3. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L8-L28` → after: `L9-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L9-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L9-L35) · [Before (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L8-L28)

```diff
-     var nU = eU(70),
-       FU = eU(1406),
-       OU = eU.n(FU),
-       pU = eU(5701),
-       KU = eU(22),
-       TU = eU(3241),
-       wU = eU(5487),
-       qU = eU(2736),
-       uU = eU(15),
-       AU = eU(2648),
-       lU = eU(42275),
-       JU = eU(4093),
-       WU = eU(5618),
-       aU = eU(5037),
-       zU = eU(5019),
-       fU = eU(5010),
- ... (5 more removed lines; see GitHub link above)
+     var Me = Ne(64),
+       qe = Ne(80),
+       ye = Ne(1458),
+       Ye = Ne(1195),
+       te = Ne(4262),
+       le = Ne(99),
+       se = Ne(1535),
+       Qe = Ne(2640),
+       xe = Ne(6964),
+       Re = Ne(1900),
+       Le = Ne(23),
+       me = Ne(1381),
+       he = Ne(1389),
+       ue = Ne(1966),
+       He = Ne(449),
+       Xe = Ne(755),
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L31-L36` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L38) · [Before (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L31-L36)

```diff
-       for (let eU = UU.length - 1; eU >= 0; eU--) {
-         const nU = "string" === typeof(jU = UU[eU]) ? jU : "str" in jU && "string" === typeof jU.str ? jU.str : "";
-         if ("" !== nU.trim()) return nU
-       }
-       var jU;
-       return ""
+       return ze.has(ee) ? Qe.gameBridge.lookup("SF", null) : null
```

#### 5. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L40-L49` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L42-L44) · [Before (L40-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L40-L49)

```diff
-       let {
-         messages: jU,
-         reportedPlayers: eU
-       } = UU;
-       return (0, LU.jsx)(LU.Fragment, {
-         children: jU.map((UU => (0, LU.jsx)(NU, {
-           message: UU,
-           reportedPlayers: eU
-         }, UU.clientChatMsgId)))
-       })
+       if (!(0, Xe.B)(Le.d.get("clientEscMenuOptions")[ee])) return Le.d.get("clientEscMenuOptions")[ee];
+       const Pe = We(ee);
+       return null !== Pe ? Pe[ze.get(ee)] : je.k.getItem(ee)
```

#### 6. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L51-L240` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L46-L48) · [Before (L51-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L51-L240)

```diff
-     const NU = (0, nU.memo)((function(UU) {
-       var jU;
-       let {
-         message: eU,
-         reportedPlayers: FU
-       } = UU;
-       const cU = (0, nU.useRef)(null),
-         [NU] = (0, nU.useState)(DU.k),
-         {
-           author: XU
-         } = eU,
-         oU = null === XU || void 0 === XU ? void 0 : XU.id,
-         EU = null !== (jU = null === XU || void 0 === XU ? void 0 : XU.name) && void 0 !== jU ? jU : void 0,
-         BU = (0, qU.d)(EU),
-         ZU = null !== XU && void 0 !== XU && XU.profileEffect ? JU.f[XU.profileEffect] : void 0,
-         rU = null !== XU && !XU.local,
- ... (174 more removed lines; see GitHub link above)
+ 
+     function De(ee, Pe, Ne) {
+       return null !== Ne && ee >= Pe && Ne > ee
```

#### 7. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L248-L250` → after: `L52-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L52-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L52-L66) · [Before (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L248-L250)

```diff
-       const jU = UU.split("/"),
-         eU = [];
-       for (let nU = 1; nU < jU.length; nU++) eU.push(jU.slice(0, nU).join("/"));
+       let Pe, Ne = null;
+       const Me = {
+         own(Me) {
+           const qe = function(ee, Pe) {
+             if ((0, Xe.B)(je.k.getItem(ee))) return null;
+             const Ne = "vertical" === ze.get(ee) ? 1 : 0;
+             return (0, Fe.h)((0, xe.d)()[Ne], Pe[Ne], (0, Ve.c)(Pe)[Ne])
+           }(ee, Me);
+           return void 0 !== Pe && qe === Pe || (Ne = qe), Ne
+         },
+         toSave(ee, Ne, qe) {
+           const ye = Me.own(qe);
+           return Pe = De(ee, Ne, ye) ? ye : ee, Pe
+         }
+       };
```

#### 8. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L254-L255` → after: `L70-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L70-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L70-L74) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L254-L255)

```diff
-     function QU(UU) {
-       return UU.slice(UU.lastIndexOf("/") + 1)
+     function ve(ee, Pe, Ne) {
+       return Me => {
+         const qe = Pe.own(Ne);
+         return De(Me, ee, qe) ? `\u2066${`${qe}\xa0\u2192\xa0${Me}`}\u2069` : String(Me)
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L257-L525` → after: `L76-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L76-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L76-L92) · [Before (L257-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L257-L525)

```diff
-     var CU = eU(42609);
-     const mU = (0, nU.memo)((function(UU) {
-       var jU;
-       let {
-         files: eU,
-         activePath: FU,
-         canEdit: OU,
-         directoryLinked: pU,
-         pluginNames: KU,
-         activePluginName: TU,
-         activePluginFile: wU,
-         onSelect: qU,
-         onSelectPlugin: uU,
-         onCreate: AU,
-         onRename: lU,
-         onRenameFolder: JU,
- ... (253 more removed lines; see GitHub link above)
+ 
+     function pe(ee, Pe) {
+       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pe;
+       if ("useTouchControls" === ee) return void(0, Ke.d)(Pe);
+       ee in Le.d.get("clientEscMenuOptions") && Le.d.setClientEscMenuOptions({
+         [ee]: Pe
+       });
+       const Me = We(ee);
+       null !== Me && Qe.gameBridge.send("setChunkAddDistance", {
+         ...Me,
+         [ze.get(ee)]: Pe
+       }), je.k.setItem(ee, Ne)
+     }
+     var Ae = Ne(916),
+       ne = Ne(1993);
+     const Ue = /party\s*voice/i;
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L528-L536` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L95) · [Before (L528-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L528-L536)

```diff
-       return UU > 0 ? {
-         className: "Indented",
-         style: {
-           "--tree-depth": UU
-         }
-       } : {
-         className: void 0,
-         style: void 0
-       }
+       return Object.keys(ee).some((ee => ee.startsWith("__reactFiber$")))
```

#### 11. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L540-L552` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L100-L101) · [Before (L540-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L540-L552)

```diff
-       let {
-         depth: jU
-       } = UU;
-       return (0, IU.jsx)(IU.Fragment, {
-         children: Array.from({
-           length: jU
-         }, ((UU, jU) => (0, IU.jsx)("span", {
-           className: "FileTreeIndentGuide",
-           style: {
-             "--guide-level": jU
-           }
-         }, jU)))
-       })
+       var Pe;
+       return (null !== (Pe = ee.textContent) && void 0 !== Pe ? Pe : "").replace(/\s+/g, " ").trim()
```

#### 12. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L556-L603` → after: `L105-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L105-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L105-L113) · [Before (L556-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L556-L603)

```diff
-       let {
-         path: jU,
-         name: eU,
-         depth: nU,
-         collapsed: FU,
-         onToggle: OU,
-         canCreate: pU,
-         canRename: KU,
-         onCreate: TU,
-         onRename: wU
-       } = UU;
-       const qU = [];
-       pU && qU.push({
-         icon: "plus",
-         text: "codeEditor:newFile",
-         onPointerDown: () => {
- ... (32 more removed lines; see GitHub link above)
+       for (const Pe of function(ee) {
+           const Pe = new Set;
+           for (const Ne of ee.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) Pe.add(Ne);
+           for (const Ne of [ee, ...ee.querySelectorAll(Te)])
+             for (const ee of Ne.children) Pe.add(ee);
+           return [...Pe]
+         }(ee))
+         if (!Ee(Pe) || !Pe.matches(Te) && Ue.test(oe(Pe))) return Pe;
+       return null
```

#### 13. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L607-L626` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L117) · [Before (L607-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L607-L626)

```diff
-       let {
-         path: jU,
-         actions: eU
-       } = UU;
-       const FU = (0, nU.useRef)(null);
-       return 0 === eU.length ? null : (0, IU.jsxs)("div", {
-         ref: FU,
-         className: "FileTreeItemActions",
-         children: [(0, IU.jsx)("button", {
-           type: "button",
-           className: "FileTreeActionMenuButton",
-           "aria-label": `Actions for ${jU}`,
-           children: (0, IU.jsx)(BU.c, {
-             name: "ellipsis"
-           })
-         }), (0, IU.jsx)(yU.e, {
- ... (4 more removed lines; see GitHub link above)
+       return ee.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
```

#### 14. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L630-L653` → after: `L122-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L122-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L122-L125) · [Before (L630-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L630-L653)

```diff
-       let {
-         path: jU,
-         label: eU = jU,
-         depth: nU = 0,
-         isActive: FU,
-         canRename: OU,
-         onSelect: pU,
-         onRename: KU,
-         onDelete: TU,
-         canDelete: wU,
-         nested: qU
-       } = UU;
-       const uU = [];
-       OU && KU && uU.push({
-         icon: "pen",
-         text: "codeEditor:rename",
- ... (8 more removed lines; see GitHub link above)
+       const Pe = document.createTreeWalker(ee, NodeFilter.SHOW_TEXT, {
+         acceptNode: ee => {
+           var Pe, Ne;
+           return re.has(null !== (Pe = null === (Ne = ee.parentElement) || void 0 === Ne ? void 0 : Ne.tagName.toUpperCase()) && void 0 !== Pe ? Pe : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
```

#### 15. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L656-L685` → after: `L128-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L128-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L128-L136) · [Before (L656-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L656-L685)

```diff
-       const AU = kU(nU);
-       return (0, IU.jsxs)("div", {
-         className: DU()("FileTreeItem", AU.className, {
-           Active: FU,
-           Nested: qU
-         }),
-         style: AU.style,
-         children: [(0, IU.jsx)(sU, {
-           depth: nU
-         }), (0, IU.jsx)("button", {
-           type: "button",
-           className: "FileTreeItemName",
-           title: eU === jU ? void 0 : jU,
-           onClick: () => {
-             pU(jU)
-           },
- ... (14 more removed lines; see GitHub link above)
+       for (let ye = Pe.nextNode(); null !== ye; ye = Pe.nextNode()) {
+         var Ne;
+         const ee = (null !== (Ne = ye.textContent) && void 0 !== Ne ? Ne : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
+         if ("" !== ee) {
+           var Me, qe;
+           return (null !== (Me = null === (qe = ee.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === qe ? void 0 : qe[0]) && void 0 !== Me ? Me : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
+         }
+       }
+       return ""
```

#### 16. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L692-L697` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L140-L141) · [Before (L692-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L692-L697)

```diff
-       const eU = Object.keys(UU),
-         nU = Object.keys(jU);
-       if (eU.length !== nU.length) return !1;
-       for (const FU of eU)
-         if (!(FU in jU) || UU[FU] !== jU[FU]) return !1;
-       return !0
+       const Ne = Ge(Pe).slice(0, 40) || "blank";
+       return `${(Ge(ee.toLowerCase())||"none").slice(0,Math.max(23,Ae.ob-1-Ne.length))}:${Ne}`.slice(0, Ae.ob)
```

#### 17. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L700-L710` → after: `L172-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L172-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L172-L174) · [Before (L700-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L700-L710)

```diff
-     function ej(UU, jU) {
-       const eU = [],
-         nU = [],
-         FU = [];
-       for (const OU of Object.keys(jU)) OU in UU ? UU[OU] !== jU[OU] && FU.push(OU) : eU.push(OU);
-       for (const OU of Object.keys(UU)) OU in jU || nU.push(OU);
-       return eU.sort(), nU.sort(), FU.sort(), {
-         creates: eU,
-         deletes: nU,
-         updates: FU
-       }
+     function sP(ee) {
+       var Pe;
+       return (new TextEncoder).encode(null !== (Pe = JSON.stringify(ee)) && void 0 !== Pe ? Pe : "").length
```

#### 18. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L714-L716` → after: `L223-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L223-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L223-L260) · [Before (L714-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L714-L716)

```diff
-       var eU;
-       const nU = {
-           ...UU
+       const Ne = 10 ** Pe;
+       return Math.round(ee * Ne) / Ne
+     }
+ 
+     function KP(ee, Pe) {
+       return `${jP(ee,1)}x${jP(Pe,1)}`
+     }
+ 
+     function zP(ee, Pe, Ne, Me) {
+       return `${KP(ee,Pe)}+${jP(Ne,1)}+${jP(Me,1)}`
+     }
+ 
+     function WP() {
+       var ee, Pe;
+       const Ne = [`inner ${KP(window.innerWidth,window.innerHeight)}`, `screen ${KP(window.screen.width,window.screen.height)}`],
+         Me = window.visualViewport;
+ ... (22 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L718-L722` → after: `L262-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L262-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L262-L265) · [Before (L718-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L718-L722)

```diff
-         FU = (0, NU.e)(jU),
-         OU = (0, NU.e)(nU);
-       if (SU.f in nU && SU.i in nU) {
-         const UU = null !== FU && void 0 !== FU ? FU : SU.i,
-           eU = UU === SU.f ? SU.i : SU.f;
+         ye = (0, FP.peekVisitSessionId)();
+       null !== ye && (qe.visitSessionId = ye);
+       const Ye = (0, LP.e)().route.slice(0, Pe.routeLength);
+       "" !== Ye && (qe.route = Ye), qe.viewport = function() {
```

#### 20. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L724-L726` → after: `L267-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L267-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L267-L333) · [Before (L724-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L724-L726)

```diff
-         if (!(UU in nU)) nU[UU] = null !== (pU = jU[UU]) && void 0 !== pU ? pU : "";
-         return delete nU[eU], nU
-       }
+         return null !== (ee = kP) && void 0 !== ee ? ee : WP()
+       }().slice(0, Pe.stringLength);
+       const te = (0, hP.e)();
+       null !== te && (qe.replayRecordingId = te);
+       const le = mP.appBridge.appHello;
+       if (le) {
+         qe.app = {
+           platform: le.platform
+         };
+         const ee = [le.appVersion, "" === le.build ? "" : `(${le.build})`].filter(Boolean).join(" ");
+         "" !== ee && (qe.app.version = ee.slice(0, Pe.stringLength))
+       }
+       const se = (0, SP.n)();
+       null !== se.renderBackend && (qe.renderBackend = se.renderBackend.slice(0, Pe.stringLength));
+       const Qe = (0, HP.e)();
+       if (null !== Qe.gameNameWithVariation) {
+ ... (51 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L728` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L335) · [Before (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L728)

```diff
-       return FU && !(FU in nU) ? (OU || (nU[FU] = null !== (KU = jU[FU]) && void 0 !== KU ? KU : ""), nU) : (OU || FU || (nU[SU.f] = null !== (eU = nU[SU.f]) && void 0 !== eU ? eU : "", delete nU[SU.i]), nU)
+       return !0 === (null !== (ee = AP) && void 0 !== ee ? ee : nP) && !UP
```

#### 22. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L731-L747` → after: `L338-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L338-L342) · [Before (L731-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L731-L747)

```diff
-     function Fj(UU, jU) {
-       const eU = (0, NU.e)(jU),
-         nU = SU.f in jU && SU.i in jU;
-       return UU.filter((UU => !(0, NU.k)(UU) || (!!nU || eU !== UU)))
-     }
-     async function Oj(UU, jU, nU) {
-       const FU = UU.getLobbyFiles(),
-         OU = (0, oU.o)(nU, (0, NU.q)(FU, jU)),
-         pU = await UU.ensureJoined(jU),
-         TU = (0, cU.x)(pU.docKey);
-       if (pU.doc === OU) return;
-       for (let eU = 0; eU < 100; eU++) {
-         const eU = UU.getCollabSnapshot();
-         if (eU && (0, cU.x)(eU.docKey) === TU && UU.getActivePath() === jU) {
-           if (UU.replaceActiveDoc(TU, OU)) return;
-           await (0, dU.L)(40)
- ... (1 more removed lines; see GitHub link above)
+     function gP() {
+       for (const Pe of [...TP]) try {
+         Pe()
+       } catch (ee) {
+         console.warn("A player report listener threw", ee)
```

#### 23. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L779-L815` → after: `L345-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L345-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L345-L365) · [Before (L779-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L779-L815)

```diff
-     class pj {
-       constructor(UU) {
-         this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, t … [truncated]
-       }
-       async writeLobbyFiles(UU) {
-         const jU = {
-             ...this.bridge.getLobbyFiles()
-           },
-           eU = {
-             ...jU
-           };
-         for (const {
-             path: OU,
-             text: pU
-           }
-           of UU) eU[OU] = pU;
- ... (21 more removed lines; see GitHub link above)
+ 
+     function GP() {
+       return null !== wP || null !== AP || performance.now() < EP || (wP = (0, pP.k)(vP.D).catch((ee => (console.warn("The player reports flag couldn't be read", ee), null))).then((ee => {
+         wP = null;
+         const Pe = oP();
+         var Ne;
+         null === ee || ee.Ax ? (EP = performance.now() + 6e4, nP = null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.on) && void 0 !== Ne ? Ne : null) : AP = ee.on, oP() !== Pe && gP()
+       }))), oP()
+     }
+ 
+     function rP(ee) {
+       const {
+         maxAttachments: Pe,
+         contentTypes: Ne
+       } = function(ee) {
+         return ee ? {
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L817-L829` → after: `L367-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L367-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L367-L373) · [Before (L817-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L817-L829)

```diff
-         return !0
-       }
-       isLinked() {
-         return this.linked
-       }
-       async linkFolder() {
-         if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
-         const UU = await (0, PU.y)(this.bridge.getStorageKey());
-         return !!UU && (this.handle = UU, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(UU), !0)
-       }
-       async unlinkFolder() {
-         const UU = this.bridge.getStorageKey();
-         this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, PU.e)(UU), this.bridge.onUnlinked()
+       }(ee);
+       return {
+         maxFiles: Pe,
+         contentTypes: Ne,
+         maxFileBytes: 10485760,
+         minTextLength: 10,
+         maxTextLength: 1e3
```

#### 25. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L831-L834` → after: `L375-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L375-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L375-L404) · [Before (L831-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L831-L834)

```diff
-       async tryRestoreHandle() {
-         const UU = this.bridge.getStorageKey(),
-           jU = await (0, PU.w)(UU);
-         return !!jU && (!!await (0, PU.l)(jU, "readwrite") && (this.handle = jU, this.linked = !0, await (0, PU.G)(UU, jU), await this.scaffoldLocalTypes(jU), !0))
+     }
+ 
+     function BP() {
+       return rP(function() {
+         var ee;
+         const Pe = null === (ee = YP.userContextManager.peekCurrentUserContext()) || void 0 === ee ? void 0 : ee.signedInAccountId();
+         return void 0 === Pe || null === Pe
+       }())
+     }
+ 
+     function CP(ee, Pe) {
+       let {
+         kind: Ne,
+         category: Me,
+         severity: qe,
+         text: ye,
+ ... (14 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L836-L838` → after: `L406-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L406-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L406-L413) · [Before (L836-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L836-L838)

```diff
-       scaffoldLocalTypes(UU) {
-         let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
-         return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
+       return null
+     }
+     async function fP(ee, Pe) {
+       const Ne = new Set,
+         Me = new Set;
+       return await Promise.all(ee.map((async ee => {
+         const qe = Pe[ee.index];
+         void 0 === qe || Me.has(ee.index) || (Me.add(ee.index), await async function(ee, Pe) {
```

#### 27. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L840-L849` → after: `L415-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L415-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L415-L424) · [Before (L840-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L840-L849)

```diff
-             const nU = (await vU(jU)).map((UU => VU.d[UU])),
-               FU = nU.map((UU => {
-                 var jU;
-                 return `${UU.name}:${Object.keys(null!==(jU=null===UU||void 0===UU?void 0:UU.files)&&void 0!==jU?jU:{}).sort().join(",")}`
-               })).join("\0");
-             if (this.scaffoldedPluginNamesKey === FU) return;
-             const {
-               ensureLocalBloxdTypes: OU
-             } = await Promise.all([eU.e(123), eU.e(369), eU.e(375)]).then((() => eU(56135)));
-             await OU(UU, nU), this.scaffoldedPluginNamesKey = FU
+             const Ne = await fetch(ee.uploadUrl, {
+                 method: "PUT",
+                 headers: ee.headers,
+                 body: Pe,
+                 credentials: "omit",
+                 referrerPolicy: "no-referrer",
+                 signal: (0, qP.x)(NP.r + (0, NP.v)(Pe.size))
+               }),
+               Me = Ne.ok || 412 === Ne.status;
+             return Me || console.warn(`A player report attachment's upload was answered ${Ne.status}`), Me
```

#### 28. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L851-L883` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/266.js#L426) · [Before (L851-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/266.js#L851-L883)

```diff
-             console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", nU)
-           }
-         })), this.scaffoldingLocalTypes
-       }
-       async startWhenReady() {
-         this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
-       }
-       stopContinuousSync() {
-         this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
-       }
-       async onLobbyFilesChanged(UU) {
-         this.handle && await this.scaffoldLocalTypes(this.handle, UU), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(UU)
-       }
-       async onDocTextChanged(UU, jU) {
-         if (!this.handle) return;
-         const eU = [this.scaffoldLocalTypes(this.handle, {
- ... (17 more removed lines; see GitHub link above)
+             return console.warn("A player report attachment didn't upload", Ne instanceof Error ? Ne.name : ""), !1
```
