# Changed — Bundle Modifications Report (Part 074 / 077)

- **Updated at**: `2026-12-22T00:54 JST`
- **Part**: `74 / 77` (**423** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 073](part-073.md) · [Part 075 →](part-075.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (2369 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 1048. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21314-L21334` → after: `L21295-L21323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21295-L21323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21295-L21323) · [Before (L21314-L21334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21314-L21334)

```diff
-               timeRemaining: () => 1 / 0
-             },
-             qe = function(ee) {
-               var Pe;
-               let {
-                 timeoutMs: Ne
-               } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-               const qe = globalThis,
-                 ye = null !== (Pe = qe.nativeRequestIdleCallback) && void 0 !== Pe ? Pe : qe.requestIdleCallback,
-                 Ye = qe.cancelIdleCallback;
-               if ("function" === typeof ye && "function" === typeof Ye) {
-                 const Pe = void 0 === Ne ? ye.call(globalThis, ee) : ye.call(globalThis, ee, {
-                   timeout: Ne
-                 });
-                 return () => {
-                   Ye.call(globalThis, Pe)
- ... (5 more removed lines; see GitHub link above)
+             timeRemaining: () => 1 / 0
+           };
+ 
+           function OE() {
+             var EE;
+             const mE = globalThis,
+               XE = null !== (EE = mE.nativeRequestIdleCallback) && void 0 !== EE ? EE : mE.requestIdleCallback,
+               uE = mE.cancelIdleCallback;
+             return "function" === typeof XE && "function" === typeof uE ? {
+               request: XE,
+               cancel: uE
+             } : void 0
+           }
+ 
+           function pE() {
+             return void 0 !== OE()
+ ... (13 more added lines; see GitHub link above)
```

#### 1049. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21336` → after: `L21325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21325) · [Before (L21336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21336)

```diff
-                 clearTimeout(te)
+                 OE.call(globalThis, pE)
```

#### 1050. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21339` → after: `L21328-L21335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21328-L21335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21328-L21335) · [Before (L21339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21339)

```diff
-         }, , , , (ee, Pe, Ne) => {
+             const pE = setTimeout((() => {
+               EE(uE)
+             }), 100);
+             return () => {
+               clearTimeout(pE)
+             }
+           }
+         }, , , (EE, mE, XE) => {
```

#### 1051. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21342-L21343` → after: `L21339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21339) · [Before (L21342-L21343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21342-L21343)

```diff
-             e: () => Re,
-             h: () => se
+             f: () => qE
```

#### 1052. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21345-L21349` → after: `L21341-L21345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21341-L21345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21341-L21345) · [Before (L21345-L21349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21345-L21349)

```diff
-           var Me = Ne(957),
-             qe = Ne(961),
-             ye = Ne(99),
-             Ye = Ne(970),
-             te = Ne(818);
+           var uE = XE(974),
+             OE = XE(981),
+             pE = XE(129),
+             lE = XE(984),
+             UE = XE(817);
```

#### 1053. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21354` → after: `L21350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21350) · [Before (L21354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21354)

```diff
-             if ((0, Ye.d)()) return !1;
+             if ((0, lE.f)()) return !1;
```

#### 1054. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21357-L21358` → after: `L21353-L21354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21353-L21354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21353-L21354) · [Before (L21357-L21358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21357-L21358)

```diff
-             const se = null !== (ee = null !== (Pe = null === (Ne = (0, te.n)()) || void 0 === Ne ? void 0 : Ne.renderer) && void 0 !== Pe ? Pe : null === (qe = (0, te.z)()) || void 0 === qe ? void 0 : qe.renderer) && void 0 !== ee ? ee : "";
-             return Le((0, Me.j)(se).family)
+             const qE = null !== (EE = null !== (mE = null === (XE = (0, UE.j)()) || void 0 === XE ? void 0 : XE.renderer) && void 0 !== mE ? mE : null === (OE = (0, UE.t)()) || void 0 === OE ? void 0 : OE.renderer) && void 0 !== EE ? EE : "";
+             return LE((0, uE.k)(qE).family)
```

#### 1055. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21362` → after: `L21358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21358) · [Before (L21362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21362)

```diff
-             return !(0, Ye.d)() && xe(ee)
+             return !(0, lE.f)() && IE(EE)
```

#### 1056. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21379` → after: `L21375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21375) · [Before (L21379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21379)

```diff
-         }, , , , , (ee, Pe, Ne) => {
+         }, , , , , , , , , (EE, mE, XE) => {
```

#### 1057. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21381-L21383` → after: `L21377-L21378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21377-L21378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21377-L21378) · [Before (L21381-L21383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21381-L21383)

```diff
-             e: () => Xe,
-             h: () => le,
-             i: () => me,
+             c: () => oE,
+             f: () => DE,
```

#### 1058. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21385` → after: `L21380-L21381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21380-L21381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21380-L21381) · [Before (L21385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21385)

```diff
-             m: () => Qe,
+             k: () => IE,
+             o: () => CE,
```

#### 1059. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21387` → after: `L21383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21383) · [Before (L21387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21387)

```diff
-             t: () => He
+             s: () => PE
```

#### 1060. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21389-L21390` → after: `L21385-L21386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21385-L21386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21385-L21386) · [Before (L21389-L21390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21389-L21390)

```diff
-           var Me = Ne(99),
-             qe = Ne(818);
+           var uE = XE(129),
+             OE = XE(817);
```

#### 1061. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21395` → after: `L21391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21391) · [Before (L21395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21395)

```diff
-                 return "intel" === Pe ? `windows_intel_${Ne()}` : "nvidia" === Pe || "amd" === Pe ? `windows_${Pe}` : "other";
+                 return "intel" === mE ? `windows_intel_${XE()}` : "nvidia" === mE || "amd" === mE ? `windows_${mE}` : "other";
```

#### 1062. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21401` → after: `L21397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21397) · [Before (L21401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21401)

```diff
-                 return "qualcomm" === Pe || "arm" === Pe ? `android_${Pe}` : "android_other";
+                 return "qualcomm" === mE || "arm" === mE ? `android_${mE}` : "android_other";
```

#### 1063. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21501` → after: `L21497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21497) · [Before (L21501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21501)

```diff
-               const Pe = (0, qe.z)();
+               const mE = (0, OE.t)();
```

#### 1064. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21503` → after: `L21499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21499) · [Before (L21503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21503)

```diff
-             }(), null !== (ee = Le) && void 0 !== ee ? ee : "other"
+             }(), null !== (EE = LE) && void 0 !== EE ? EE : "other"
```

#### 1065. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21509` → after: `L21505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21505) · [Before (L21509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21509)

```diff
-               Ne = (0, qe.u)();
+               XE = (0, OE.p)();
```

#### 1066. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21511` → after: `L21507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21507) · [Before (L21511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21511)

```diff
-               const ee = null === Ne ? (0, qe.v)() : Ne;
+               const EE = null === XE ? (0, OE.q)() : XE;
```

#### 1067. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21530` → after: `L21526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21526) · [Before (L21530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21530)

```diff
-         }, , , , (ee, Pe, Ne) => {
+         }, , , , , , , (EE, mE, XE) => {
```

#### 1068. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21533-L21534` → after: `L21529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21529) · [Before (L21533-L21534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21533-L21534)

```diff
-             D: () => Se,
-             d: () => De,
+             b: () => iE,
```

#### 1069. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21538-L21539` → after: `L21533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21533) · [Before (L21538-L21539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21538-L21539)

```diff
-             m: () => Je,
-             o: () => Ve,
+             p: () => sE,
```

#### 1070. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21541` → after: `L21535-L21537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21535-L21537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21535-L21537) · [Before (L21541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21541)

```diff
-             w: () => We
+             u: () => hE,
+             w: () => QE,
+             z: () => RE
```

#### 1071. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21543-L21548` → after: `L21539-L21544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21539-L21544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21539-L21544) · [Before (L21543-L21548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21543-L21548)

```diff
-           var Me = Ne(900),
-             qe = Ne(99),
-             ye = Ne(818),
-             Ye = Ne(898),
-             te = Ne(37),
-             le = Ne(957);
+           var uE = XE(917),
+             OE = XE(129),
+             pE = XE(817),
+             lE = XE(911),
+             UE = XE(51),
+             DE = XE(974);
```

#### 1072. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21660-L21661` → after: `L21656-L21657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21656-L21657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21656-L21657) · [Before (L21660-L21661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21660-L21661)

```diff
-             if ((0, Ye.e)(Pe)) return "unknown";
-             if ((0, Ye.f)(Pe)) return "other";
+             if ((0, lE.d)(mE)) return "unknown";
+             if ((0, lE.g)(mE)) return "other";
```

#### 1073. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21664` → after: `L21660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21660) · [Before (L21664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21664)

```diff
-             if (/\b(mali|immortalis)\b/.test(ye)) return null !== (te = He(se, ye)) && void 0 !== te ? te : "other_arm";
+             if (/\b(mali|immortalis)\b/.test(pE)) return null !== (UE = PE(qE, pE)) && void 0 !== UE ? UE : "other_arm";
```

#### 1074. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21667` → after: `L21663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21663) · [Before (L21667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21667)

```diff
-             if (ue) return null !== (Xe = Qe[ue[1]]) && void 0 !== Xe ? Xe : "other_qualcomm";
+             if (AE) return null !== (oE = CE[AE[1]]) && void 0 !== oE ? oE : "other_qualcomm";
```

#### 1075. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21671-L21672` → after: `L21667-L21668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21667-L21668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21667-L21668) · [Before (L21671-L21672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21671-L21672)

```diff
-             const de = null !== (Ne = He(me, ye)) && void 0 !== Ne ? Ne : (0, qe.normaliseGpuVendor)(ee),
-               Ve = le.h.test(ye) ? void 0 : function(ee, Pe) {
+             const JE = null !== (XE = PE(ME, pE)) && void 0 !== XE ? XE : (0, OE.normaliseGpuVendor)(EE),
+               TE = DE.f.test(pE) ? void 0 : function(EE, mE) {
```

#### 1076. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21675` → after: `L21671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21671) · [Before (L21675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21675)

```diff
-                     return (0, le.j)(Pe).family;
+                     return (0, DE.k)(mE).family;
```

#### 1077. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21678` → after: `L21674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21674) · [Before (L21678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21678)

```diff
-                     const ee = (0, le.m)(Pe);
+                     const EE = (0, DE.o)(mE);
```

#### 1078. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21692` → after: `L21688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21688) · [Before (L21692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21692)

```diff
-             return null !== (Me = null !== Ve && void 0 !== Ve ? Ve : he[de]) && void 0 !== Me ? Me : "other"
+             return null !== (uE = null !== TE && void 0 !== TE ? TE : eE[JE]) && void 0 !== uE ? uE : "other"
```

#### 1079. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21699` → after: `L21695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21695) · [Before (L21699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21699)

```diff
-             return null !== (Ne = null !== (Me = null === (ye = ue[Ye]) || void 0 === ye ? void 0 : ye[te]) && void 0 !== Me ? Me : he[Ye]) && void 0 !== Ne ? Ne : "other"
+             return null !== (XE = null !== (uE = null === (pE = AE[lE]) || void 0 === pE ? void 0 : pE[UE]) && void 0 !== uE ? uE : eE[lE]) && void 0 !== XE ? XE : "other"
```

#### 1080. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21710` → after: `L21706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21706) · [Before (L21710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21710)

```diff
-             te.k.getItem(Fe) !== Ne && te.k.setItem(Fe, Ne)
+             UE.f.getItem(yE) !== XE && UE.f.setItem(yE, XE)
```

#### 1081. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21715-L21716` → after: `L21711-L21712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21711-L21712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21711-L21712) · [Before (L21715-L21716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21715-L21716)

```diff
-             const Pe = te.k.getItem(Fe);
-             return null !== (ee = Me.m.find((ee => ee === Pe && "_unloaded" !== ee))) && void 0 !== ee ? ee : null
+             const mE = UE.f.getItem(yE);
+             return null !== (EE = uE.n.find((EE => EE === mE && "_unloaded" !== EE))) && void 0 !== EE ? EE : null
```

#### 1082. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21720` → after: `L21716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21716) · [Before (L21720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21720)

```diff
-             const ee = (0, ye.n)();
+             const EE = (0, pE.j)();
```

#### 1083. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21731` → after: `L21727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21727) · [Before (L21731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21731)

```diff
-             return null !== (ee = Ke) && void 0 !== ee ? ee : ke()
+             return null !== (EE = jE) && void 0 !== EE ? EE : SE()
```

#### 1084. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21736-L21737` → after: `L21732-L21733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21732-L21733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21732-L21733) · [Before (L21736-L21737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21736-L21737)

```diff
-             const Pe = (0, ye.l)();
-             return null !== (ee = De()) && void 0 !== ee ? ee : null === Pe ? null : de(Pe.vendor, Pe.architecture)
+             const mE = (0, pE.g)();
+             return null !== (EE = iE()) && void 0 !== EE ? EE : null === mE ? null : JE(mE.vendor, mE.architecture)
```

#### 1085. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21741` → after: `L21737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21737) · [Before (L21741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21741)

```diff
-             const ee = (0, ye.n)();
+             const EE = (0, pE.j)();
```

#### 1086. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21743` → after: `L21739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21739) · [Before (L21743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21743)

```diff
-             const Pe = (0, ye.l)();
+             const mE = (0, pE.g)();
```

#### 1087. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21745` → after: `L21741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21741) · [Before (L21745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21745)

```diff
-             if ("" === Pe.architecture || (0, ye.h)()) {
+             if ("" === mE.architecture || (0, pE.d)()) {
```

#### 1088. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21747` → after: `L21743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21743) · [Before (L21747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21747)

```diff
-               return null !== ee && Ve(Pe.vendor, ee) ? ee : null
+               return null !== EE && TE(mE.vendor, EE) ? EE : null
```

#### 1089. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21755` → after: `L21751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21751) · [Before (L21755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21755)

```diff
-                 Ne = le.h.test(Pe),
+                 XE = DE.f.test(mE),
```

#### 1090. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21761-L21766` → after: `L21757-L21762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21757-L21762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21757-L21762) · [Before (L21761-L21766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21761-L21766)

```diff
-                     Ye = null !== (Pe = ye[1]) && void 0 !== Pe ? Pe : ye[0];
-                   return null !== (Ne = null === (Me = /^vulkan [\d.]+ \((.*)\)$/i.exec(Ye)) || void 0 === Me ? void 0 : Me[1]) && void 0 !== Ne ? Ne : Ye.replace(/^angle metal renderer:\s*/i, "")
-                 }(Pe.replace(le.h, "")).replace(/\s+(direct3d\d*|d3d\d+|opengl|vulkan|metal)\b.*$/i, ""),
-                 qe = (0, le.m)(Me),
-                 ye = `${void 0===qe?"":`:${qe}`}${Ne?":similar":""}`;
-               return `${Me.replace(/\(0x[0-9a-f]+\)/gi,"").replace(/\((r|tm)\)|[\xae\u2122]/gi,"").toLowerCase().replace(/[^a-z0-9.-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,64-ye.length)}${ye}`
+                     lE = null !== (mE = pE[1]) && void 0 !== mE ? mE : pE[0];
+                   return null !== (XE = null === (uE = /^vulkan [\d.]+ \((.*)\)$/i.exec(lE)) || void 0 === uE ? void 0 : uE[1]) && void 0 !== XE ? XE : lE.replace(/^angle metal renderer:\s*/i, "")
+                 }(mE.replace(DE.f, "")).replace(/\s+(direct3d\d*|d3d\d+|opengl|vulkan|metal)\b.*$/i, ""),
+                 OE = (0, DE.o)(uE),
+                 pE = `${void 0===OE?"":`:${OE}`}${XE?":similar":""}`;
+               return `${uE.replace(/\(0x[0-9a-f]+\)/gi,"").replace(/\((r|tm)\)|[\xae\u2122]/gi,"").toLowerCase().replace(/[^a-z0-9.-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,64-pE.length)}${pE}`
```

#### 1091. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21770` → after: `L21766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21766) · [Before (L21770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21770)

```diff
-               return `webgpu:${ee(Pe.vendor)}:${ee(Pe.architecture)}`.slice(0, 64)
+               return `webgpu:${EE(mE.vendor)}:${EE(mE.architecture)}`.slice(0, 64)
```

#### 1092. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21777` → after: `L21773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21773) · [Before (L21777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21777)

```diff
-             return Je(null !== (ee = null === (Pe = (0, ye.n)()) || void 0 === Pe ? void 0 : Pe.renderer) && void 0 !== ee ? ee : null, (0, ye.l)())
+             return sE(null !== (EE = null === (mE = (0, pE.j)()) || void 0 === mE ? void 0 : mE.renderer) && void 0 !== EE ? EE : null, (0, pE.g)())
```

#### 1093. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21779` → after: `L21775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21775) · [Before (L21779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21779)

```diff
-         }, , , , , , , , , (ee, Pe, Ne) => {
+         }, , , (EE, mE, XE) => {
```

#### 1094. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21782-L21784` → after: `L21778-L21780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21778-L21780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21778-L21780) · [Before (L21782-L21784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21782-L21784)

```diff
-             d: () => de,
-             g: () => Le,
-             j: () => Ve
+             f: () => JE,
+             j: () => LE,
+             l: () => TE
```

#### 1095. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21786-L21791` → after: `L21782-L21787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21782-L21787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21782-L21787) · [Before (L21786-L21791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21786-L21791)

```diff
-           var Me = Ne(988),
-             qe = Ne(1005),
-             ye = Ne(827),
-             Ye = Ne(99),
-             te = Ne(973),
-             le = Ne(991);
+           var uE = XE(1005),
+             OE = XE(1021),
+             pE = XE(831),
+             lE = XE(129),
+             UE = XE(992),
+             DE = XE(1009);
```

#### 1096. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21795` → after: `L21791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21791) · [Before (L21795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21795)

```diff
-               return Me.f.includes(Pe)
+               return uE.h.includes(mE)
```

#### 1097. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21800` → after: `L21796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21796) · [Before (L21800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21800)

```diff
-             xe = new le.c(qe.m, "iosLowMemMsaaFlagOnAt"),
+             IE = new DE.d(OE.t, "iosLowMemMsaaFlagOnAt"),
```

#### 1098. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21811` → after: `L21807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21807) · [Before (L21811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21811)

```diff
-               return Qe.has((0, Me.j)(ee, Pe, Ne))
+               return CE.has((0, uE.i)(EE, mE, XE))
```

#### 1099. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21826` → after: `L21822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21822) · [Before (L21826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21826)

```diff
-             return void 0 === he && (he = Le() && "msaa_off" === ye.e.ios_lowmem_msaa_v1), he
+             return void 0 === eE && (eE = LE() && "msaa_off" === pE.b.ios_lowmem_msaa_v1), eE
```

#### 1100. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21831` → after: `L21827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21827) · [Before (L21831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21831)

```diff
-             return !!Re && (null !== (ee = ue()) && void 0 !== ee ? ee : Xe() && xe.on())
+             return !!cE && (null !== (EE = AE()) && void 0 !== EE ? EE : oE() && IE.on())
```

#### 1101. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21837` → after: `L21833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21833) · [Before (L21837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21837)

```diff
-         }, , , (ee, Pe, Ne) => {
+         }, , , , , , , , (EE, mE, XE) => {
```

#### 1102. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21840` → after: `L21836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21836) · [Before (L21840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21840)

```diff
-             d: () => se,
+             e: () => qE,
```

#### 1103. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21843-L21845` → after: `L21839-L21841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21839-L21841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21839-L21841) · [Before (L21843-L21845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21843-L21845)

```diff
-           var Me = Ne(988),
-             qe = Ne(99),
-             ye = Ne(979);
+           var uE = XE(1005),
+             OE = XE(129),
+             pE = XE(1001);
```

#### 1104. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21849` → after: `L21845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21845) · [Before (L21849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21849)

```diff
-               ...(0, ye.i)(),
+               ...(0, pE.l)(),
```

#### 1105. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21857` → after: `L21853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21853) · [Before (L21857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21857)

```diff
-             return Math.min(ee.screenWidth, ee.screenHeight) >= Me.c ? ee.hardwareConcurrency >= le ? "ipad_m" : "ipad" : te.has((0, Me.j)(ee.screenWidth, ee.screenHeight, ee.devicePixelRatio)) ? "iphone_6gb" : "iphone"
+             return Math.min(EE.screenWidth, EE.screenHeight) >= uE.f ? EE.hardwareConcurrency >= DE ? "ipad_m" : "ipad" : UE.has((0, uE.i)(EE.screenWidth, EE.screenHeight, EE.devicePixelRatio)) ? "iphone_6gb" : "iphone"
```

#### 1106. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21863` → after: `L21859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21859) · [Before (L21863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21863)

```diff
-         }, , , , , , (ee, Pe, Ne) => {
+         }, , , , , , , , , (EE, mE, XE) => {
```

#### 1107. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21865-L21868` → after: `L21861-L21862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21861-L21862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21861-L21862) · [Before (L21865-L21868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21865-L21868)

```diff
-             c: () => ke,
-             g: () => De,
-             h: () => Je,
-             i: () => ye,
+             e: () => SE,
+             f: () => iE,
```

#### 1108. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21870-L21871` → after: `L21864-L21868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21864-L21868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21864-L21868) · [Before (L21870-L21871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21870-L21871)

```diff
-             m: () => ze,
-             o: () => We
+             l: () => pE,
+             p: () => RE,
+             r: () => zE,
+             u: () => QE,
+             v: () => eE
```

#### 1109. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21873-L21874` → after: `L21870-L21871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21870-L21871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21870-L21871) · [Before (L21873-L21874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21873-L21874)

```diff
-           var Me = Ne(99),
-             qe = Ne(876);
+           var uE = XE(129),
+             OE = XE(890);
```

#### 1110. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21891` → after: `L21888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21888) · [Before (L21891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21891)

```diff
-               topLevel: !(0, qe.c)()
+               topLevel: !(0, OE.i)()
```

#### 1111. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21940` → after: `L21937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21937) · [Before (L21940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21940)

```diff
-             return "windows" === ee ? Pe > 1 - se : "macos" !== ee || (Qe(Pe, 1) || Qe(Pe, 2))
+             return "windows" === EE ? mE > 1 - qE : "macos" !== EE || (CE(mE, 1) || CE(mE, 2))
```

#### 1112. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21960-L21961` → after: `L21957-L21959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21957-L21959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21957-L21959) · [Before (L21960-L21961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21960-L21961)

```diff
-           function he(ee, Pe) {
-             return Pe && ("windows" === ee || "macos" === ee || "chrome_os" === ee || "linux" === ee)
+           function eE() {
+             let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, uE.getOperatingSystem)();
+             return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, uE.isBlink)()) && ("windows" === EE || "macos" === EE || "chrome_os" === EE || "linux" === EE)
```

#### 1113. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21965` → after: `L21963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21963) · [Before (L21965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21965)

```diff
-             const Me = "windows" === Ne && ee.outerWidth < ee.availWidth ? me : 0,
+             const uE = "windows" === XE && EE.outerWidth < EE.availWidth ? ME : 0,
```

#### 1114. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21983` → after: `L21981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L21981) · [Before (L21983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L21983)

```diff
-             return void 0 === te || 0 !== le.length && !le.includes(te) ? null !== (qe = null !== (ye = le.find((ee => 1 === ee || Re(Ye / ee)))) && void 0 !== ye ? ye : le[0]) && void 0 !== qe ? qe : 1 : te
+             return void 0 === UE || 0 !== DE.length && !DE.includes(UE) ? null !== (OE = null !== (pE = DE.find((EE => 1 === EE || cE(lE / EE)))) && void 0 !== pE ? pE : DE[0]) && void 0 !== OE ? OE : 1 : UE
```

#### 1115. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22037` → after: `L22035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22035) · [Before (L22037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22037)

```diff
-             return null !== (ee = ke()) && void 0 !== ee ? ee : Pe.devicePixelRatio / He(Pe, Ye(), (0, Me.getOperatingSystem)(), (0, Me.isBlink)())
+             return null !== (EE = SE()) && void 0 !== EE ? EE : mE.devicePixelRatio / PE(mE, lE(), (0, uE.getOperatingSystem)(), (0, uE.isBlink)())
```

#### 1116. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22043` → after: `L22041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22041) · [Before (L22043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22043)

```diff
-             return void 0 !== Pe ? ee.devicePixelRatio / Pe : He(ee, Ye(), (0, Me.getOperatingSystem)(), (0, Me.isBlink)())
+             return void 0 !== mE ? EE.devicePixelRatio / mE : PE(EE, lE(), (0, uE.getOperatingSystem)(), (0, uE.isBlink)())
```

#### 1117. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22050` → after: `L22048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22048) · [Before (L22050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22050)

```diff
-         }, , , , , , , , , (ee, Pe, Ne) => {
+         }, , , , (EE, mE, XE) => {
```

#### 1118. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22055` → after: `L22052-L22053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22052-L22053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22052-L22053) · [Before (L22055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22055)

```diff
-             j: () => Ye
+             h: () => OE,
+             i: () => lE
```

#### 1119. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22073` → after: `L22071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22071) · [Before (L22073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22073)

```diff
-             return `${Math.min(ee,Pe)}x${Math.max(ee,Pe)}@${Ne}`
+             return `${Math.min(EE,mE)}x${Math.max(EE,mE)}@${XE}`
```

#### 1120. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22075` → after: `L22073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22073) · [Before (L22075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22075)

```diff
-         }, , , (ee, Pe, Ne) => {
+         }, , , , (EE, mE, XE) => {
```

#### 1121. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22077` → after: `L22075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22075) · [Before (L22077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22077)

```diff
-             c: () => ye
+             d: () => pE
```

#### 1122. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22079-L22080` → after: `L22077-L22078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22077-L22078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22077-L22078) · [Before (L22079-L22080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22079-L22080)

```diff
-           var Me = Ne(37),
-             qe = Ne(998);
+           var uE = XE(51),
+             OE = XE(1015);
```

#### 1123. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22087` → after: `L22085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22085) · [Before (L22087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22087)

```diff
-               return null !== (ee = this.answer) && void 0 !== ee ? ee : this.lastAnswerOn()
+               return null !== (EE = this.answer) && void 0 !== EE ? EE : this.lastAnswerOn()
```

#### 1124. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22091` → after: `L22089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22089) · [Before (L22091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22091)

```diff
-                 null !== ee && (this.answer = ee, ee ? Me.k.setItem(this.storageKey, Date.now()) : Me.k.removeItem(this.storageKey))
+                 null !== EE && (this.answer = EE, EE ? uE.f.setItem(this.storageKey, Date.now()) : uE.f.removeItem(this.storageKey))
```

#### 1125. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22095` → after: `L22093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22093) · [Before (L22095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22095)

```diff
-               return (0, qe.d)(Me.k.getItem(this.storageKey), 864e5)
+               return (0, OE.c)(uE.f.getItem(this.storageKey), 864e5)
```

#### 1126. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22098` → after: `L22096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22096) · [Before (L22098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22098)

```diff
-         }, , , , , , , (ee, Pe, Ne) => {
+         }, , , , , , (EE, mE, XE) => {
```

#### 1127. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22103` → after: `L22101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22101) · [Before (L22103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22103)

```diff
-             d: () => Me
+             c: () => uE
```

#### 1128. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22105` → after: `L22103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22103) · [Before (L22105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22105)

```diff
-         }, , , , , , , (ee, Pe, Ne) => {
+         }, , , , , , (EE, mE, XE) => {
```

#### 1129. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22109-L22110` → after: `L22107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22107) · [Before (L22109-L22110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22109-L22110)

```diff
-             E: () => He,
-             F: () => Me,
+             H: () => bE,
```

#### 1130. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22114-L22118` → after: `L22111-L22118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22111-L22118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22111-L22118) · [Before (L22114-L22118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22114-L22118)

```diff
-             R: () => Fe,
-             T: () => de,
-             V: () => le,
-             W: () => Le,
-             c: () => Ye,
+             Q: () => uE,
+             U: () => oE,
+             X: () => ME,
+             Y: () => eE,
+             Z: () => yE,
+             _: () => JE,
+             b: () => zE,
+             bb: () => DE,
```

#### 1131. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22120` → after: `L22120-L22121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22120-L22121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22120-L22121) · [Before (L22120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22120)

```diff
-             f: () => Ze,
+             db: () => LE,
+             h: () => hE,
```

#### 1132. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22122` → after: `L22123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22123) · [Before (L22122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22122)

```diff
-             j: () => te,
+             l: () => QE,
```

#### 1133. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22126` → after: `L22127-L22128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22127-L22128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22127-L22128) · [Before (L22126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22126)

```diff
-             r: () => ze,
+             s: () => UE,
+             t: () => OE,
```

#### 1134. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22128` → after: `L22130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22130) · [Before (L22128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22128)

```diff
-             w: () => ue,
+             x: () => qE,
```

#### 1135. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22155-L22156` → after: `L22157-L22162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22157-L22162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22157-L22162) · [Before (L22155-L22156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22155-L22156)

```diff
-             ze = "lobby_promo_v1"
-         }, , (ee, Pe, Ne) => {
+             zE = "ambient_particles_v1",
+             QE = "gem_pack_subs_v1",
+             SE = "glass_crouch_tip_v1",
+             iE = "lobby_promo_v1",
+             sE = "hyper_rank_weekly_sale"
+         }, , , (EE, mE, XE) => {
```

#### 1136. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22158` → after: `L22164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22164) · [Before (L22158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22158)

```diff
-             e: () => qe
+             d: () => OE
```

#### 1137. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22160` → after: `L22166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22166) · [Before (L22160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22160)

```diff
-           var Me = Ne(1012);
+           var uE = XE(1033);
```

#### 1138. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22165` → after: `L22171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22171) · [Before (L22165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22165)

```diff
-         }, , , , , (ee, Pe, Ne) => {
+         }, , , , , , , , , (EE, mE, XE) => {
```

#### 1139. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22176` → after: `L22182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22182) · [Before (L22176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22176)

```diff
-             e: () => Me
+             h: () => uE
```

#### 1140. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22178` → after: `L22184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22184) · [Before (L22178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22178)

```diff
-         }, , (ee, Pe, Ne) => {
+         }, , , , , , , (EE, mE, XE) => {
```

#### 1141. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22180-L22183` → after: `L22186-L22189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22186-L22189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22186-L22189) · [Before (L22180-L22183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22180-L22183)

```diff
-             b: () => He,
-             f: () => me,
-             j: () => he,
-             n: () => Xe
+             d: () => PE,
+             g: () => ME,
+             i: () => eE,
+             j: () => oE
```

#### 1142. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22185-L22187` → after: `L22191-L22193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22191-L22193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22191-L22193) · [Before (L22185-L22187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22185-L22187)

```diff
-           var Me = Ne(920),
-             qe = Ne(99),
-             ye = Ne(37);
+           var uE = XE(843),
+             OE = XE(129),
+             pE = XE(51);
```

#### 1143. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22191` → after: `L22197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22197) · [Before (L22191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22191)

```diff
-             se = `const kept = []\ntry {\n\twhile (kept.length < ${Me.v}) {\n\t\tkept.push(new WebAssembly.Memory({ initial: 1 }))\n\t}\n} catch {}\npostMessage(kept.length)\nclose()`;
+             qE = `const kept = []\ntry {\n\twhile (kept.length < ${uE.x}) {\n\t\tkept.push(new WebAssembly.Memory({ initial: 1 }))\n\t}\n} catch {}\npostMessage(kept.length)\nclose()`;
```

#### 1144. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22211` → after: `L22217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22217) · [Before (L22211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22211)

```diff
-                   xe = null, ee.terminate(), URL.revokeObjectURL(Ne), Re = Me, Me > 0 && (Le = ue(), ye.k.setItem(le, [Me, ...Le].slice(0, 2))), Pe()
+                   IE = null, EE.terminate(), URL.revokeObjectURL(XE), cE = uE, uE > 0 && (LE = AE(), pE.f.setItem(DE, [uE, ...LE].slice(0, 2))), mE()
```

#### 1145. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22214` → after: `L22220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22220) · [Before (L22214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22214)

```diff
-                   null === (Pe = xe) || void 0 === Pe || Pe("number" === typeof ee.data ? Math.min(ee.data, Me.v) : 0)
+                   null === (mE = IE) || void 0 === mE || mE("number" === typeof EE.data ? Math.min(EE.data, uE.x) : 0)
```

#### 1146. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22228` → after: `L22234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22234) · [Before (L22228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22228)

```diff
-             const ee = ye.k.getItem(le);
+             const EE = pE.f.getItem(DE);
```

#### 1147. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22244` → after: `L22250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22250) · [Before (L22244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22244)

```diff
-         }, , , , , , , (ee, Pe, Ne) => {
+         }, , , , , , (EE, mE, XE) => {
```

#### 1148. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22246-L22247` → after: `L22252-L22253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22252-L22253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22252-L22253) · [Before (L22246-L22247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22246-L22247)

```diff
-             c: () => qe,
-             g: () => ye
+             e: () => OE,
+             i: () => pE
```

#### 1149. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22249` → after: `L22255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22255) · [Before (L22249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22249)

```diff
-           var Me = Ne(37);
+           var uE = XE(51);
```

#### 1150. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22253` → after: `L22259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22259) · [Before (L22253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22253)

```diff
-             return null === Me.k.getItem(qe) || null === Me.k.getItem("pixelScale")
+             return null === uE.f.getItem(OE) || null === uE.f.getItem("pixelScale")
```

#### 1151. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22255` → after: `L22261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22261) · [Before (L22255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22255)

```diff
-         }, , , (ee, Pe, Ne) => {
+         }, , (EE, mE, XE) => {
```

#### 1152. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22259-L22262` → after: `L22264-L22269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22264-L22269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22264-L22269) · [Before (L22259-L22262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22259-L22262)

```diff
-             D: () => Ae,
-             F: () => Je,
-             c: () => Ke,
-             d: () => xe,
+             E: () => RE,
+             H: () => bE,
+             L: () => zE,
+             P: () => fE,
+             R: () => sE,
+             b: () => jE,
```

#### 1153. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22267-L22268` → after: `L22273-L22274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22273-L22274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22273-L22274) · [Before (L22267-L22268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22267-L22268)

```diff
-             n: () => we,
-             q: () => he,
+             k: () => HE,
+             o: () => iE,
```

#### 1154. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22270-L22271` → after: `L22276-L22277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22276-L22277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22276-L22277) · [Before (L22270-L22271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22270-L22271)

```diff
-             u: () => ne,
-             x: () => ve
+             v: () => eE,
+             y: () => hE
```

#### 1155. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22273-L22279` → after: `L22279-L22285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22279-L22285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22279-L22285) · [Before (L22273-L22279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22273-L22279)

```diff
-           var Me, qe = Ne(449),
-             ye = Ne(1035),
-             Ye = Ne(459),
-             te = Ne(99),
-             le = Ne(1033),
-             se = Ne(37),
-             Qe = Ne(806);
+           var uE, OE = XE(452),
+             pE = XE(1056),
+             lE = XE(460),
+             UE = XE(129),
+             DE = XE(1052),
+             qE = XE(51),
+             CE = XE(803);
```

#### 1156. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22285` → after: `L22291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22291) · [Before (L22285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22285)

```diff
-             return `${(0,te.getBrowserName)()} ${String((0,te.getBrowserVersion)()).split(".")[0]}`
+             return `${(0,UE.getBrowserName)()} ${String((0,UE.getBrowserVersion)()).split(".")[0]}`
```

#### 1157. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22289` → after: `L22295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22295) · [Before (L22289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22289)

```diff
-             let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : se.k.getItem(qe.lc);
+             let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qE.f.getItem(OE.Tc);
```

#### 1158. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22296` → after: `L22302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22302) · [Before (L22296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22296)

```diff
-                 }, se.k.setItem(qe.lc, Pe)), Date.now() - Pe.at < ye.i) return Pe
+                 }, qE.f.setItem(OE.Tc, mE)), Date.now() - mE.at < pE.f) return mE
```

#### 1159. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22298` → after: `L22304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22304) · [Before (L22298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22298)

```diff
-             return se.k.removeItem(qe.lc), He(["hidden", "visible"]), null
+             return qE.f.removeItem(OE.Tc), PE(["hidden", "visible"]), null
```

#### 1160. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22303-L22304` → after: `L22309-L22310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22309-L22310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22309-L22310) · [Before (L22303-L22304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22303-L22304)

```diff
-             const qe = null !== (Ne = se.k.getItem(Re)) && void 0 !== Ne ? Ne : {};
-             se.k.setItem(Re, {
+             const OE = null !== (XE = qE.f.getItem(cE)) && void 0 !== XE ? XE : {};
+             qE.f.setItem(cE, {
```

#### 1161. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22306` → after: `L22312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22312) · [Before (L22306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22306)

```diff
-               [ee]: (null !== (Me = qe[ee]) && void 0 !== Me ? Me : 0) + Pe
+               [EE]: (null !== (uE = OE[EE]) && void 0 !== uE ? uE : 0) + mE
```

#### 1162. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22312` → after: `L22318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22318) · [Before (L22312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22312)

```diff
-             const Ne = null !== (Pe = se.k.getItem(Re)) && void 0 !== Pe ? Pe : {},
+             const XE = null !== (mE = qE.f.getItem(cE)) && void 0 !== mE ? mE : {},
```

#### 1163. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22315` → after: `L22321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22321) · [Before (L22315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22315)

```diff
-             return Object.keys(Me).length > 0 && (0 === Object.keys(Ne).length ? se.k.removeItem(Re) : se.k.setItem(Re, Ne)), Me
+             return Object.keys(uE).length > 0 && (0 === Object.keys(XE).length ? qE.f.removeItem(cE) : qE.f.setItem(cE, XE)), uE
```

#### 1164. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22320` → after: `L22326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22326) · [Before (L22320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22320)

```diff
-             return null !== (Pe = ee.holdStep) && void 0 !== Pe ? Pe : 1
+             return null !== (mE = EE.holdStep) && void 0 !== mE ? mE : 1
```

#### 1165. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22324` → after: `L22330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22330) · [Before (L22324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22324)

```diff
-             return "ios" === (0, te.getOperatingSystem)() ? Pe - ee.at < ye.i : Pe - ee.at < ye.k[Xe(ee) - 1]
+             return "ios" === (0, UE.getOperatingSystem)() ? mE - EE.at < pE.f : mE - EE.at < pE.i[oE(EE) - 1]
```

#### 1166. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22326` → after: `L22332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22332) · [Before (L22326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22326)

```diff
-           const Ve = se.k.getItem(qe.lc),
+           const TE = qE.f.getItem(OE.Tc),
```

#### 1167. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22328` → after: `L22334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22334) · [Before (L22328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22328)

```diff
-             Se = null === Fe ? "none" : null !== (Me = Fe.firstPage) && void 0 !== Me ? Me : "visible";
+             bE = null === yE ? "none" : null !== (uE = yE.firstPage) && void 0 !== uE ? uE : "visible";
```

#### 1168. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22333` → after: `L22339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22339) · [Before (L22333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22333)

```diff
-             const Ne = (0, le.h)(),
+             const XE = (0, DE.i)(),
```

#### 1169. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22341` → after: `L22347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22347) · [Before (L22341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22341)

```diff
-             const Me = se.k.setItem(qe.lc, function(ee, Pe, Ne) {
+             const uE = qE.f.setItem(OE.Tc, function(EE, mE, XE) {
```

#### 1170. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22345` → after: `L22351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22351) · [Before (L22345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22345)

```diff
-               const se = null !== ee && Ne - ee.at < Ye.i ? (null !== (Me = ee.losses) && void 0 !== Me ? Me : 1) + 1 : 1,
+               const qE = null !== EE && XE - EE.at < lE.f ? (null !== (uE = EE.losses) && void 0 !== uE ? uE : 1) + 1 : 1,
```

#### 1171. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22348` → after: `L22354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22354) · [Before (L22348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22348)

```diff
-                 Re = te ? ye.k.length : xe ? Qe : Math.min(Qe + 1, ye.k.length);
+                 cE = UE ? pE.i.length : IE ? CE : Math.min(CE + 1, pE.i.length);
```

#### 1172. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22352` → after: `L22358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22358) · [Before (L22352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22352)

```diff
-                 firstPage: null === ee ? Pe : null !== (qe = ee.firstPage) && void 0 !== qe ? qe : "visible",
+                 firstPage: null === EE ? mE : null !== (OE = EE.firstPage) && void 0 !== OE ? OE : "visible",
```

#### 1173. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22389` → after: `L22395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22395) · [Before (L22389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22389)

```diff
-             return `${ee.vendor}/${ee.architecture}`
+             return `${EE.vendor}/${EE.architecture}`
```

#### 1174. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22393` → after: `L22399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22399) · [Before (L22393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22393)

```diff
-             const ee = se.k.getItem(Qe.R);
+             const EE = qE.f.getItem(CE.O);
```

#### 1175. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22398` → after: `L22404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22404) · [Before (L22398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22398)

```diff
-             const qe = ze.reloaded(Pe, Ne) && "visible" === Ze((0, le.l)());
+             const OE = zE.reloaded(mE, XE) && "visible" === HE((0, DE.j)());
```

#### 1176. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22402` → after: `L22408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22408) · [Before (L22402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22402)

```diff
-               Pe.includes(Ne) || se.k.setItem(Qe.R, {
+               mE.includes(XE) || qE.f.setItem(CE.O, {
```

#### 1177. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22419` → after: `L22425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22425) · [Before (L22419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22419)

```diff
-             return null === ee ? null : de(ee, Date.now()) ? ee : null
+             return null === EE ? null : JE(EE, Date.now()) ? EE : null
```

#### 1178. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22425` → after: `L22431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22431) · [Before (L22425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22425)

```diff
-             return null !== Pe && ("ios" !== (0, te.getOperatingSystem)() || (null !== (ee = Pe.losses) && void 0 !== ee ? ee : 1) > 1)
+             return null !== mE && ("ios" !== (0, UE.getOperatingSystem)() || (null !== (EE = mE.losses) && void 0 !== EE ? EE : 1) > 1)
```

#### 1179. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22432` → after: `L22438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22438) · [Before (L22432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22432)

```diff
-               return [Pe, null !== (Ne = ee[Pe]) && void 0 !== Ne ? Ne : null]
+               return [mE, null !== (XE = EE[mE]) && void 0 !== XE ? XE : null]
```

#### 1180. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22443-L22444` → after: `L22449-L22450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22449-L22450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22449-L22450) · [Before (L22443-L22444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22443-L22444)

```diff
-               now: se.k.getItem(qe.lc),
-               unreported: se.k.getItem(Re)
+               now: qE.f.getItem(OE.Tc),
+               unreported: qE.f.getItem(cE)
```

#### 1181. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22447` → after: `L22453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22453) · [Before (L22447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22447)

```diff
-         }, , , , , , , , , (ee, Pe, Ne) => {
+         }, , , , (EE, mE, XE) => {
```

#### 1182. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22450-L22452` → after: `L22456-L22458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22456-L22458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22456-L22458) · [Before (L22450-L22452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22450-L22452)

```diff
-             h: () => te,
-             l: () => se,
-             o: () => Ye
+             i: () => UE,
+             j: () => qE,
+             n: () => lE
```

#### 1183. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22475` → after: `L22481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22481) · [Before (L22475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22475)

```diff
-         }, , (ee, Pe, Ne) => {
+         }, , , , (EE, mE, XE) => {
```

#### 1184. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22477` → after: `L22483-L22484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22483-L22484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22483-L22484) · [Before (L22477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22477)

```diff
-             e: () => Ye,
+             c: () => lE,
+             f: () => DE,
```

#### 1185. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22479-L22480` → after: `L22486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22486) · [Before (L22479-L22480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22479-L22480)

```diff
-             k: () => se,
-             o: () => xe,
+             m: () => IE,
```

#### 1186. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22484-L22485` → after: `L22490-L22491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22490-L22491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22490-L22491) · [Before (L22484-L22485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22484-L22485)

```diff
-           var Me = Ne(913),
-             qe = Ne(459);
+           var uE = XE(930),
+             OE = XE(460);
```

#### 1187. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22493-L22495` → after: `L22499-L22501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22499-L22501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22499-L22501) · [Before (L22493-L22495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22493-L22495)

```diff
-           const le = 28 * qe.i,
-             se = [qe.i, 7 * qe.i, le];
-           Me.t.filter((ee => "not_ios" !== ee && "_unloaded" !== ee));
+           const DE = 28 * OE.f,
+             qE = [OE.f, 7 * OE.f, DE];
+           uE.w.filter((EE => "not_ios" !== EE && "_unloaded" !== EE));
```

#### 1188. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22502` → after: `L22508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22508) · [Before (L22502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22502)

```diff
-             return `${ee} ${Pe}`
+             return `${EE} ${mE}`
```

#### 1189. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22504` → after: `L22510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22510) · [Before (L22504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22504)

```diff
-         }, , , , , , , , (ee, Pe, Ne) => {
+         }, , , , , , , (EE, mE, XE) => {
```

#### 1190. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22506-L22507` → after: `L22512-L22513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22512-L22513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22512-L22513) · [Before (L22506-L22507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22506-L22507)

```diff
-             e: () => Re,
-             h: () => xe
+             d: () => cE,
+             g: () => IE
```

#### 1191. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22509-L22515` → after: `L22515-L22521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22515-L22521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22515-L22521) · [Before (L22509-L22515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22509-L22515)

```diff
-           var Me = Ne(141),
-             qe = Ne(1035),
-             ye = Ne(449),
-             Ye = Ne(973),
-             te = Ne(37),
-             le = Ne(1024),
-             se = Ne(1048);
+           var uE = XE(170),
+             OE = XE(1056),
+             pE = XE(452),
+             lE = XE(992),
+             UE = XE(51),
+             DE = XE(1048),
+             qE = XE(1065);
```

#### 1192. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22525` → after: `L22531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22531) · [Before (L22525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22525)

```diff
-             const Pe = (0, le.q)();
+             const mE = (0, DE.v)();
```

#### 1193. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22542-L22544` → after: `L22548-L22550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22548-L22550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22548-L22550) · [Before (L22542-L22544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22542-L22544)

```diff
-             const Ne = (0, Me.e)(ee, (0, qe.o)(Pe, (0, le.e)())),
-               Ye = (0, le.q)();
-             return !(void 0 === Ne || null !== Ye && Ye.at >= Ne.at) && (null === Ye || !0 === Ye.causeSent || void 0 === Ye.reason && void 0 === Ye.message || (0, se.e)({
+             const XE = (0, uE.e)(EE, (0, OE.m)(mE, (0, DE.h)())),
+               lE = (0, DE.v)();
+             return !(void 0 === XE || null !== lE && lE.at >= XE.at) && (null === lE || !0 === lE.causeSent || void 0 === lE.reason && void 0 === lE.message || (0, qE.c)({
```

#### 1194. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22549` → after: `L22555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22555) · [Before (L22549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22549)

```diff
-             }), te.k.setItem(ye.lc, Ne), !0)
+             }), UE.f.setItem(pE.Tc, XE), !0)
```

#### 1195. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22551` → after: `L22557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22557) · [Before (L22551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22551)

```diff
-         }, , , , , (ee, Pe, Ne) => {
+         }, , (EE, mE, XE) => {
```

#### 1196. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22553-L22556` → after: `L22559-L22562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22559-L22562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22559-L22562) · [Before (L22553-L22556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22553-L22556)

```diff
-             e: () => le,
-             i: () => se,
-             k: () => xe,
-             l: () => Re
+             c: () => DE,
+             g: () => qE,
+             h: () => IE,
+             i: () => cE
```

#### 1197. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22558-L22561` → after: `L22564-L22567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22564-L22567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22564-L22567) · [Before (L22558-L22561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22558-L22561)

```diff
-           var Me = Ne(449),
-             qe = Ne(1035),
-             ye = Ne(37),
-             Ye = Ne(1024);
+           var uE = XE(452),
+             OE = XE(1056),
+             pE = XE(51),
+             lE = XE(1048);
```

#### 1198. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22565-L22566` → after: `L22571-L22572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22571-L22572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22571-L22572) · [Before (L22565-L22566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22565-L22566)

```diff
-             const Pe = ye.k.getItem(te);
-             ("number" !== typeof(null === Pe || void 0 === Pe ? void 0 : Pe.at) || Pe.browser !== ee.browser || Pe.at <= ee.at) && ye.k.setItem(te, ee)
+             const mE = pE.f.getItem(UE);
+             ("number" !== typeof(null === mE || void 0 === mE ? void 0 : mE.at) || mE.browser !== EE.browser || mE.at <= EE.at) && pE.f.setItem(UE, EE)
```

#### 1199. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22572` → after: `L22578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22578) · [Before (L22572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22572)

```diff
-               browser: (0, Ye.e)(),
+               browser: (0, lE.h)(),
```

#### 1200. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22578` → after: `L22584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22584) · [Before (L22578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22578)

```diff
-               return ye.k.getItem(te)
+               return pE.f.getItem(UE)
```

#### 1201. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22589` → after: `L22595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22595) · [Before (L22589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22589)

```diff
-             const ee = (0, Ye.q)(),
+             const EE = (0, lE.v)(),
```

#### 1202. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22591` → after: `L22597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22597) · [Before (L22591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22591)

```diff
-             null !== Pe && ye.k.setItem(Me.lc, {
+             null !== mE && pE.f.setItem(uE.Tc, {
```

#### 1203. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22596` → after: `L22602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22602) · [Before (L22596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22596)

```diff
-               const ee = ye.k.getItem(te);
+               const EE = pE.f.getItem(UE);
```

#### 1204. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22598` → after: `L22604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22604) · [Before (L22598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22598)

```diff
-               ye.k.removeItem(te);
+               pE.f.removeItem(UE);
```

#### 1205. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22600-L22601` → after: `L22606-L22607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22606-L22607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22606-L22607) · [Before (L22600-L22601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22600-L22601)

```diff
-               if ("object" !== typeof ee || Pe.browser !== (0, Ye.e)() || "number" !== typeof Pe.at) return null;
-               return Date.now() - Pe.at < qe.i ? Pe : null
+               if ("object" !== typeof EE || mE.browser !== (0, lE.h)() || "number" !== typeof mE.at) return null;
+               return Date.now() - mE.at < OE.f ? mE : null
```

#### 1206. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22617` → after: `L22623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22623) · [Before (L22617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22617)

```diff
-         }, , , (ee, Pe, Ne) => {
+         }, , , , , , , , , (EE, mE, XE) => {
```

#### 1207. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22620-L22622` → after: `L22626-L22628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22626-L22628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22626-L22628) · [Before (L22620-L22622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22620-L22622)

```diff
-             d: () => Qe,
-             g: () => Re,
-             j: () => Le
+             e: () => CE,
+             f: () => cE,
+             g: () => LE
```

#### 1208. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22624` → after: `L22630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22630) · [Before (L22624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22624)

```diff
-           var Me = Ne(37);
+           var uE = XE(51);
```

#### 1209. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22643` → after: `L22649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22649) · [Before (L22643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22643)

```diff
-               offReason: null !== Ne && void 0 !== Ne ? Ne : "none"
+               offReason: null !== XE && void 0 !== XE ? XE : "none"
```

#### 1210. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22645` → after: `L22651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22651) · [Before (L22645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22645)

```diff
-             Me.k.setItem(qe, ye)
+             uE.f.setItem(OE, pE)
```

#### 1211. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22649` → after: `L22655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22655) · [Before (L22649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22649)

```diff
-             Me.k.removeItem(qe)
+             uE.f.removeItem(OE)
```

#### 1212. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22661` → after: `L22667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22667) · [Before (L22661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22661)

```diff
-             const Ne = Me.k.getItem(qe);
+             const XE = uE.f.getItem(OE);
```

#### 1213. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22670-L22671` → after: `L22676-L22677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22676-L22677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22676-L22677) · [Before (L22670-L22671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22670-L22671)

```diff
-             const Qe = "string" === typeof le && se.test(le) ? le : "other";
-             return `${Re(Pe-Ye)}:${te}:${Qe}`
+             const CE = "string" === typeof DE && qE.test(DE) ? DE : "other";
+             return `${cE(mE-lE)}:${UE}:${CE}`
```

#### 1214. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22673` → after: `L22679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22679) · [Before (L22673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22673)

```diff
-         }, , (ee, Pe, Ne) => {
+         }, , , , , , , (EE, mE, XE) => {
```

#### 1215. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22676` → after: `L22682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22682) · [Before (L22676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22676)

```diff
-             d: () => Fe,
+             f: () => yE,
```

#### 1216. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22678-L22679` → after: `L22684-L22685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22684-L22685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22684-L22685) · [Before (L22678-L22679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22678-L22679)

```diff
-             h: () => Ve,
-             j: () => Ze
+             k: () => TE,
+             o: () => HE
```

#### 1217. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22681-L22687` → after: `L22687-L22688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22687-L22688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22687-L22688) · [Before (L22681-L22687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22681-L22687)

```diff
-           var Me = Ne(449),
-             qe = Ne(841),
-             ye = Ne(1060),
-             Ye = Ne(827),
-             te = Ne(99),
-             le = Ne(1068),
-             se = Ne(1074),
+           var uE = XE(452),
+             OE = XE(835),
```

#### 1218. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22689-L22691` → after: `L22690-L22694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22690-L22694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22690-L22694) · [Before (L22689-L22691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22689-L22691)

```diff
-             xe = Ne(1082),
-             Re = Ne(37),
-             Le = Ne(806),
+             lE = XE(831),
+             UE = XE(129),
+             DE = XE(1091),
+             qE = XE(1099),
+             CE = XE(1118),
```

#### 1219. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22693-L22696` → after: `L22696-L22702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22696-L22702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22696-L22702) · [Before (L22693-L22696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22693-L22696)

```diff
-             he = Ne(1096),
-             ue = Ne(1108);
-           (0, Qe.l)((0, se.k)() ? "guard" : (0, se.l)() ? "packsOnly" : null);
-           const He = !0 === Re.k.getItem(he.e);
+             cE = XE(51),
+             LE = XE(803),
+             ME = XE(1132),
+             eE = XE(1128),
+             AE = XE(1138);
+           (0, CE.j)((0, qE.k)() ? "guard" : (0, qE.o)() ? "packsOnly" : null);
+           const PE = !0 === cE.f.getItem(eE.d);
```

#### 1220. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22701-L22705` → after: `L22707-L22711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22707-L22711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22707-L22711) · [Before (L22701-L22705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22701-L22705)

```diff
-           const de = !me.d && Xe(Ye.e.webgl_holdback_v1, He) && !0 !== Re.k.getItem(Le.D),
-             Ve = Me.hc && !de,
-             Fe = Me.hc && !Ve,
-             Se = Xe(Ye.e.intel_gen9_lite_v1, He),
-             Ze = Xe(Ye.e.win_old_chromium_webgl_v1, He, "old_chromium_webgl2") && (0, ue.e)(),
+           const JE = !ME.b && oE(lE.b.webgl_holdback_v1, PE) && !0 !== cE.f.getItem(LE.z),
+             TE = uE.Pc && !JE,
+             yE = uE.Pc && !TE,
+             bE = oE(lE.b.intel_gen9_lite_v1, PE),
+             HE = oE(lE.b.win_old_chromium_webgl_v1, PE, "old_chromium_webgl2") && (0, AE.c)(),
```

#### 1221. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22712` → after: `L22718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22718) · [Before (L22712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22712)

```diff
-                 if ((0, se.g)(ee, Pe, Ne, Me)) return !0;
+                 if ((0, qE.f)(EE, mE, XE, uE)) return !0;
```

#### 1222. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22714-L22716` → after: `L22720-L22722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22720-L22722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22720-L22722) · [Before (L22714-L22716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22714-L22716)

```diff
-                 const qe = (0, ye.h)(Pe);
-                 return !(null !== qe && qe >= le.c) || qe >= je
-               }((0, te.getOperatingSystem)(), navigator.userAgent, (0, se.p)(), xe.n)
+                 const OE = (0, pE.f)(mE);
+                 return !(null !== OE && OE >= DE.b) || OE >= hE
+               }((0, UE.getOperatingSystem)(), navigator.userAgent, (0, qE.q)(), IE.i)
```

#### 1223. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22726-L22727` → after: `L22732-L22733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22732-L22733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22732-L22733) · [Before (L22726-L22727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22726-L22727)

```diff
-               const Pe = ze.find((Pe => Object.hasOwn(qe.Ib[Pe].bucketWeights, ee)));
-               return Ye.e[null !== Pe && void 0 !== Pe ? Pe : "gpu_class_webgl_v1"]
+               const mE = zE.find((mE => Object.hasOwn(OE.Qb[mE].bucketWeights, EE)));
+               return lE.b[null !== mE && void 0 !== mE ? mE : "gpu_class_webgl_v1"]
```

#### 1224. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22730` → after: `L22736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22736) · [Before (L22730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22730)

```diff
-         }, , , , , , , (ee, Pe, Ne) => {
+         }, , , , , , , , (EE, mE, XE) => {
```

#### 1225. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22732-L22733` → after: `L22738-L22739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22738-L22739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22738-L22739) · [Before (L22732-L22733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22732-L22733)

```diff
-             e: () => xe,
-             h: () => Re
+             b: () => IE,
+             f: () => cE
```

#### 1226. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22737-L22739` → after: `L22743-L22745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22743-L22745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22743-L22745) · [Before (L22737-L22739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22737-L22739)

```diff
-             ye = new RegExp(`^${qe}$`);
-           new RegExp(`^(?:(?:ios_app_)?${qe}|webview|(?:${Me.join("|")})(?:_${qe})?)$`);
-           var Ye = Ne(108),
+             pE = new RegExp(`^${OE}$`);
+           new RegExp(`^(?:(?:ios_app_)?${OE}|webview|(?:${uE.join("|")})(?:_${OE})?)$`);
+           var lE = XE(133),
```

#### 1227. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22751` → after: `L22757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22757) · [Before (L22751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22751)

```diff
-               if (ye.test(ee)) return `ios_app_${ee}`;
+               if (pE.test(EE)) return `ios_app_${EE}`;
```

#### 1228. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22759-L22760` → after: `L22765-L22766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22765-L22766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22765-L22766) · [Before (L22759-L22760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22759-L22760)

```diff
-               const Me = null !== (Ne = null === Pe || void 0 === Pe ? void 0 : Pe.split(".")[0]) && void 0 !== Ne ? Ne : "";
-               return ye.test(Me) ? `${ee}_${Me}` : ee
+               const uE = null !== (XE = null === mE || void 0 === mE ? void 0 : mE.split(".")[0]) && void 0 !== XE ? XE : "";
+               return pE.test(uE) ? `${EE}_${uE}` : EE
```

#### 1229. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22764` → after: `L22770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22770) · [Before (L22764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22764)

```diff
-             return ye.test(qe) ? qe : null
+             return pE.test(OE) ? OE : null
```

#### 1230. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22773` → after: `L22779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22779) · [Before (L22773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22773)

```diff
-         }, , , , , , , , (ee, Pe, Ne) => {
+         }, , (EE, mE, XE) => {
```

#### 1231. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22779` → after: `L22785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22785) · [Before (L22779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22779)

```diff
-             c: () => qe,
+             b: () => OE,
```

#### 1232. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22781` → after: `L22787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22787) · [Before (L22781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22781)

```diff
-             f: () => ye
+             e: () => pE
```

#### 1233. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22787` → after: `L22793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22793) · [Before (L22787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22787)

```diff
-             const Ye = null !== (Pe = null !== (Ne = Me(ee)) && void 0 !== Ne ? Ne : null === (ye = /\bVersion\/(\d+)/.exec(ee)) || void 0 === ye ? void 0 : ye[1]) && void 0 !== Pe ? Pe : null,
+             const lE = null !== (mE = null !== (XE = uE(EE)) && void 0 !== XE ? XE : null === (pE = /\bVersion\/(\d+)/.exec(EE)) || void 0 === pE ? void 0 : pE[1]) && void 0 !== mE ? mE : null,
```

#### 1234. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22791` → after: `L22797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22797) · [Before (L22791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22791)

```diff
-         }, , , , , , (ee, Pe, Ne) => {
+         }, , , , , , , , (EE, mE, XE) => {
```

#### 1235. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22793` → after: `L22799-L22800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22799-L22800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22799-L22800) · [Before (L22793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22793)

```diff
-             e: () => le,
+             c: () => DE,
+             d: () => CE,
```

#### 1236. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22795-L22796` → after: `L22802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22802) · [Before (L22795-L22796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22795-L22796)

```diff
-             g: () => se,
-             h: () => Re,
+             i: () => cE,
```

#### 1237. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22798-L22800` → after: `L22804-L22806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22804-L22806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22804-L22806) · [Before (L22798-L22800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22798-L22800)

```diff
-             l: () => he,
-             m: () => me,
-             p: () => xe
+             o: () => eE,
+             p: () => ME,
+             q: () => IE
```

#### 1238. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22802-L22805` → after: `L22808-L22811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22808-L22811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22808-L22811) · [Before (L22802-L22805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22802-L22805)

```diff
-           var Me = Ne(827),
-             qe = Ne(99),
-             ye = Ne(1068),
-             Ye = Ne(1082);
+           var uE = XE(831),
+             OE = XE(129),
+             pE = XE(1091),
+             lE = XE(1101);
```

#### 1239. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22812` → after: `L22818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22818) · [Before (L22812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22812)

```diff
-               const Pe = (0, Ye.c)(ee);
+               const mE = (0, lE.b)(EE);
```

#### 1240. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22815` → after: `L22821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22821) · [Before (L22815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22815)

```diff
-             const qe = (0, ye.f)(Pe);
+             const OE = (0, pE.e)(mE);
```

#### 1241. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22820` → after: `L22826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22826) · [Before (L22820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22820)

```diff
-             return "ios" === ee && Pe && (0, Ye.c)(Ne) === le
+             return "ios" === EE && mE && (0, lE.b)(XE) === DE
```

#### 1242. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22833` → after: `L22839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22839) · [Before (L22833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22833)

```diff
-               return Re() && (ee = (0, qe.getOperatingSystem)(), Pe = navigator.userAgent, Ne = xe(), ye = Ye.n, te = Me.e.ios26_app_webgpu_hold_v1, se(ee, Pe, Ne, ye) || "webgl_hold" === te && Qe(ee, Ne, ye))
+               return cE() && (EE = (0, OE.getOperatingSystem)(), mE = navigator.userAgent, XE = IE(), pE = lE.i, UE = uE.b.ios26_app_webgpu_hold_v1, qE(EE, mE, XE, pE) || "webgl_hold" === UE && CE(EE, XE, pE))
```

#### 1243. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22842` → after: `L22848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22848) · [Before (L22842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22842)

```diff
-               return Re() && Qe((0, qe.getOperatingSystem)(), xe(), Ye.n)
+               return cE() && CE((0, OE.getOperatingSystem)(), IE(), lE.i)
```

#### 1244. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22849` → after: `L22855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22855) · [Before (L22849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22849)

```diff
-             return "webgpu_packs_paused" === Me.e.ios26_app_webgpu_hold_v1 && me()
+             return "webgpu_packs_paused" === uE.b.ios26_app_webgpu_hold_v1 && ME()
```

#### 1245. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22851` → after: `L22857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22857) · [Before (L22851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22851)

```diff
-         }, , , , , , , , (ee, Pe, Ne) => {
+         }, , (EE, mE, XE) => {
```

#### 1246. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22853-L22855` → after: `L22859-L22863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22859-L22863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22859-L22863) · [Before (L22853-L22855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22853-L22855)

```diff
-             c: () => Xe,
-             e: () => Fe,
-             g: () => Se,
+             b: () => oE,
+             d: () => yE,
+             f: () => bE,
+             h: () => eE,
+             i: () => PE,
```

#### 1247. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22857-L22859` → after: `L22865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22865) · [Before (L22857-L22859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22857-L22859)

```diff
-             n: () => He,
-             r: () => ke,
-             u: () => De
+             l: () => iE
```

#### 1248. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22861-L22867` → after: `L22867-L22873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22867-L22873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22867-L22873) · [Before (L22861-L22867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22861-L22867)

```diff
-           var Me = Ne(916),
-             qe = Ne(920),
-             ye = Ne(1084),
-             Ye = Ne(99),
-             te = Ne(846),
-             le = Ne(114),
-             se = Ne(37);
+           var uE = XE(937),
+             OE = XE(843),
+             pE = XE(1109),
+             lE = XE(129),
+             UE = XE(848),
+             DE = XE(140),
+             qE = XE(51);
```

#### 1249. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22876-L22877` → after: `L22882-L22883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22882-L22883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22882-L22883) · [Before (L22876-L22877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22876-L22877)

```diff
-             } = null !== ee && void 0 !== ee ? ee : {};
-             return "string" === typeof Pe && Me.B.test(Pe) && Number.isSafeInteger(Ne) && Ne > 0
+             } = null !== EE && void 0 !== EE ? EE : {};
+             return "string" === typeof mE && uE.v.test(mE) && Number.isSafeInteger(XE) && XE > 0
```

#### 1250. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22886` → after: `L22892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22892) · [Before (L22886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22886)

```diff
-                 return le.currentUrl.removeSearchParam(Qe), le.currentUrl.removeSearchParam(xe), (0, Ye.isMobileApp)() && Le(ee) ? (se.n.setItem(Re, ee), ee) : (console.warn("Ignoring a mobile app install the analytics server would reject, or passed outside the apps", ee), null)
+                 return DE.currentUrl.removeSearchParam(CE), DE.currentUrl.removeSearchParam(IE), (0, lE.isMobileApp)() && LE(EE) ? (qE.j.setItem(cE, EE), EE) : (console.warn("Ignoring a mobile app install the analytics server would reject, or passed outside the apps", EE), null)
```

#### 1251. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22888-L22889` → after: `L22894-L22895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22894-L22895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22894-L22895) · [Before (L22888-L22889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22888-L22889)

```diff
-               const ee = se.n.getItem(Re);
-               return (0, Ye.isMobileApp)() && Le(ee) ? ee : null
+               const EE = qE.j.getItem(cE);
+               return (0, lE.isMobileApp)() && LE(EE) ? EE : null
```

#### 1252. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22894-L22895` → after: `L22900-L22901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22900-L22901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22900-L22901) · [Before (L22894-L22895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22894-L22895)

```diff
-               const ee = se.n.getItem(Pe);
-               return te.siteUsed === Ne && "string" === typeof ee && Me.test(ee) ? ee : null
+               const EE = qE.j.getItem(mE);
+               return UE.siteUsed === XE && "string" === typeof EE && uE.test(EE) ? EE : null
```

#### 1253. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22898` → after: `L22904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22904) · [Before (L22898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22898)

```diff
-             return le.currentUrl.removeSearchParam(ee), te.siteUsed === Ne && Me.test(ye) ? (se.n.setItem(Pe, ye), ye) : (se.n.removeItem(Pe), console.warn(`Ignoring ${qe} that analytics would refuse, or passed outside ${Ne}`, ye), null)
+             return DE.currentUrl.removeSearchParam(EE), UE.siteUsed === XE && uE.test(pE) ? (qE.j.setItem(mE, pE), pE) : (qE.j.removeItem(mE), console.warn(`Ignoring ${OE} that analytics would refuse, or passed outside ${XE}`, pE), null)
```

#### 1254. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22913` → after: `L22919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22919) · [Before (L22913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22913)

```diff
-             } = null !== ee && void 0 !== ee ? ee : {}, te = ee => "string" === typeof ee && qe.l.test(ee) ? ee : "", le = {
+             } = null !== EE && void 0 !== EE ? EE : {}, UE = EE => "string" === typeof EE && OE.h.test(EE) ? EE : "", DE = {
```

#### 1255. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22917` → after: `L22923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22923) · [Before (L22917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22917)

```diff
-             return "string" === typeof Ye && (0, ye.k)(Me.V, Ye) && (le.playServices = Ye), "" === le.maker && "" === le.model && void 0 === le.playServices ? null : le
+             return "string" === typeof lE && (0, pE.i)(uE.N, lE) && (DE.playServices = lE), "" === DE.maker && "" === DE.model && void 0 === DE.playServices ? null : DE
```

#### 1256. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22922` → after: `L22928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22928) · [Before (L22922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22922)

```diff
-               if (null === Pe && null === Ne && null === Me) return "mobileAndroid" === te.siteUsed ? Ve(se.n.getItem(de)) : null;
+               if (null === mE && null === XE && null === uE) return "mobileAndroid" === UE.siteUsed ? TE(qE.j.getItem(JE)) : null;
```

#### 1257. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22929` → after: `L22935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22935) · [Before (L22929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22929)

```diff
-               return null === qe ? (se.n.removeItem(de), console.warn("Ignoring a device passed outside the Android app, or none analytics would take", {
+               return null === OE ? (qE.j.removeItem(JE), console.warn("Ignoring a device passed outside the Android app, or none analytics would take", {
```

#### 1258. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22933` → after: `L22939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22939) · [Before (L22933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22933)

```diff
-               }), null) : (se.n.setItem(de, qe), qe)
+               }), null) : (qE.j.setItem(JE, OE), OE)
```

#### 1259. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22935` → after: `L22941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22941) · [Before (L22935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22935)

```diff
-             Se = me ? ue("installReferrer", "mobileAppInstallReferrer", "mobileAndroid", Me.M, "an install referrer") : null,
+             bE = ME ? AE("installReferrer", "mobileAppInstallReferrer", "mobileAndroid", uE.E, "an install referrer") : null,
```

#### 1260. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22946` → after: `L22952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22952) · [Before (L22946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22946)

```diff
-             return null === ee ? null : (0, ye.k)(Ze, ee) ? ee : (console.warn("Ignoring an unknown renderer gone reason from the app", ee), null)
+             return null === EE ? null : (0, pE.i)(HE, EE) ? EE : (console.warn("Ignoring an unknown renderer gone reason from the app", EE), null)
```

#### 1261. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22953` → after: `L22959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22959) · [Before (L22953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22953)

```diff
-             return (0, ye.k)(je, Ne) ? {
+             return (0, pE.i)(hE, XE) ? {
```

#### 1262. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22968` → after: `L22974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22974) · [Before (L22968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22968)

```diff
-         }, , (ee, Pe, Ne) => {
+         }, , , , , , , , (EE, mE, XE) => {
```

#### 1263. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22970` → after: `L22976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22976) · [Before (L22970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22970)

```diff
-             c: () => te,
+             e: () => UE,
```

#### 1264. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22972-L22973` → after: `L22978-L22979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22978-L22979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22978-L22979) · [Before (L22972-L22973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22972-L22973)

```diff
-             k: () => ye,
-             o: () => Ye
+             i: () => pE,
+             k: () => lE
```

#### 1265. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22975` → after: `L22981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22981) · [Before (L22975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22975)

```diff
-           var Me = Ne(913);
+           var uE = XE(930);
```

#### 1266. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22986` → after: `L22992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22992) · [Before (L22986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22986)

```diff
-             return ee.filter((ee => ee !== Me.i))
+             return EE.filter((EE => EE !== uE.k))
```

#### 1267. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22993` → after: `L22999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L22999) · [Before (L22993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22993)

```diff
-               this.errors.push(`${this.where}${ee}`)
+               this.errors.push(`${this.where}${EE}`)
```

#### 1268. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22996` → after: `L23002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23002) · [Before (L22996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L22996)

```diff
-               for (const Pe of Object.keys(this.fields)) ee.includes(Pe) || this.fail(`unknown field ${JSON.stringify(Pe)}`)
+               for (const mE of Object.keys(this.fields)) EE.includes(mE) || this.fail(`unknown field ${JSON.stringify(mE)}`)
```

#### 1269. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23003-L23004` → after: `L23009-L23010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23009-L23010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23009-L23010) · [Before (L23003-L23004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23003-L23004)

```diff
-               const qe = null !== (Me = this.fields[ee]) && void 0 !== Me ? Me : Ne;
-               return "string" === typeof qe && Pe.test(qe) ? qe : (this.fail(`${ee} must be a string matching ${String(Pe)}`), "")
+               const OE = null !== (uE = this.fields[EE]) && void 0 !== uE ? uE : XE;
+               return "string" === typeof OE && mE.test(OE) ? OE : (this.fail(`${EE} must be a string matching ${String(mE)}`), "")
```

#### 1270. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23008` → after: `L23014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23014) · [Before (L23008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23008)

```diff
-               const ye = null !== (qe = this.fields[ee]) && void 0 !== qe ? qe : Me;
+               const pE = null !== (OE = this.fields[EE]) && void 0 !== OE ? OE : uE;
```

#### 1271. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23011` → after: `L23017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23017) · [Before (L23011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23011)

```diff
-               }(ye, Pe, Ne) ? ye : (this.fail(`${ee} must be a whole number from ${Pe} to ${Ne}`), Pe)
+               }(pE, mE, XE) ? pE : (this.fail(`${EE} must be a whole number from ${mE} to ${XE}`), mE)
```

#### 1272. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23015` → after: `L23021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23021) · [Before (L23015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23015)

```diff
-               return null === (null !== (Me = this.fields[ee]) && void 0 !== Me ? Me : null) ? null : this.whole(ee, Pe, Ne)
+               return null === (null !== (uE = this.fields[EE]) && void 0 !== uE ? uE : null) ? null : this.whole(EE, mE, XE)
```

#### 1273. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23020` → after: `L23026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23026) · [Before (L23020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23020)

```diff
-               void 0 !== Pe && this.fail(`${ee} must be true or false`)
+               void 0 !== mE && this.fail(`${EE} must be true or false`)
```

#### 1274. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23025` → after: `L23031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23031) · [Before (L23025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23025)

```diff
-               return ye(Pe, Me) ? Me : ((Ne || void 0 !== Me && null !== Me) && this.fail(`${ee} must be one of ${Pe.join(", ")}`), null)
+               return pE(mE, uE) ? uE : ((XE || void 0 !== uE && null !== uE) && this.fail(`${EE} must be one of ${mE.join(", ")}`), null)
```

#### 1275. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23034-L23035` → after: `L23040-L23041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23040-L23041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23040-L23041) · [Before (L23034-L23035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23034-L23035)

```diff
-                 const qe = Pe instanceof RegExp ? `strings matching ${String(Pe)}` : `values from ${Pe.join(", ")}`;
-                 this.fail(`${ee} must be a list of ${Me} to ${Ne} distinct ${qe}`)
+                 const OE = mE instanceof RegExp ? `strings matching ${String(mE)}` : `values from ${mE.join(", ")}`;
+                 this.fail(`${EE} must be a list of ${uE} to ${XE} distinct ${OE}`)
```

#### 1276. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23051` → after: `L23057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23057) · [Before (L23051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23051)

```diff
-               this.fail(`${ee} must be {min?, max?}, numbers with min no more than max`)
+               this.fail(`${EE} must be {min?, max?}, numbers with min no more than max`)
```

#### 1277. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23056-L23057` → after: `L23062-L23063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23062-L23063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23062-L23063) · [Before (L23056-L23057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23056-L23057)

```diff
-               const Me = null !== (Pe = this.fields[ee]) && void 0 !== Pe ? Pe : Ne ? null : {};
-               return qe(Me) || this.fail(`${ee} must be an object`), new te(qe(Me) ? Me : {}, `${this.where}${ee}.`, this.errors)
+               const uE = null !== (mE = this.fields[EE]) && void 0 !== mE ? mE : XE ? null : {};
+               return OE(uE) || this.fail(`${EE} must be an object`), new UE(OE(uE) ? uE : {}, `${this.where}${EE}.`, this.errors)
```

#### 1278. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23061` → after: `L23067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23067) · [Before (L23061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23061)

```diff
-               return !Array.isArray(Me) || Me.length < Pe || Me.length > Ne || !Me.every(qe) ? (this.fail(`${ee} must be a list of ${Pe} to ${Ne} objects`), []) : Me.map(((Pe, Ne) => new te(Pe, `${this.where}${ee}[${Ne}].`, this.errors)))
+               return !Array.isArray(uE) || uE.length < mE || uE.length > XE || !uE.every(OE) ? (this.fail(`${EE} must be a list of ${mE} to ${XE} objects`), []) : uE.map(((mE, XE) => new UE(mE, `${this.where}${EE}[${XE}].`, this.errors)))
```

#### 1279. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23064` → after: `L23070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23070) · [Before (L23064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23064)

```diff
-         }, , , , , (ee, Pe, Ne) => {
+         }, , , , , , , , , (EE, mE, XE) => {
```

#### 1280. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23066` → after: `L23072-L23073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23072-L23073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23072-L23073) · [Before (L23066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23066)

```diff
-             e: () => He,
+             d: () => PE,
+             f: () => oE,
```

#### 1281. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23068-L23069` → after: `L23075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23075) · [Before (L23068-L23069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23068-L23069)

```diff
-             j: () => de,
-             l: () => ue
+             j: () => AE
```

#### 1282. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23071-L23075` → after: `L23077-L23081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23077-L23081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23077-L23081) · [Before (L23071-L23075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23071-L23075)

```diff
-           var Me = Ne(449),
-             qe = Ne(1091),
-             ye = Ne(37),
-             Ye = Ne(1096),
-             te = Ne(1051);
+           var uE = XE(452),
+             OE = XE(1120),
+             pE = XE(51),
+             lE = XE(1128),
+             UE = XE(1074);
```

#### 1283. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23082` → after: `L23088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23088) · [Before (L23082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23082)

```diff
-             return ee ? (qe = Pe, xe.includes(qe) ? Pe : Ne ? Me ? "bothNoticeDue" : "packNoticeDue" : Me ? "webGpuNoticeDue" : null) : null;
+             return EE ? (OE = mE, IE.includes(OE) ? mE : XE ? uE ? "bothNoticeDue" : "packNoticeDue" : uE ? "webGpuNoticeDue" : null) : null;
```

#### 1284. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23089` → after: `L23095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23095) · [Before (L23089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23089)

```diff
-             return "packsOnly" === ee ? se : le
+             return "packsOnly" === EE ? qE : DE
```

#### 1285. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23096-L23099` → after: `L23102-L23105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23102-L23105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23102-L23105) · [Before (L23096-L23099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23096-L23099)

```diff
-                 Ne = ye.k.getItem(Pe),
-                 le = "guard" === ee && (!0 === ye.k.getItem(Me.jc) || !0 === ye.k.getItem(Ye.e)),
-                 se = !(!0 === ye.k.getItem(Qe)) && !0 === ye.k.getItem(qe.d);
-               Le = Re(null !== ee, Ne, se, le), null !== Le && Le !== Ne && ("guard" === ee && (ye.k.removeItem(Me.jc), (0, te.c)(), ye.k.removeItem(Ye.e)), ye.k.setItem(Pe, Le))
+                 XE = pE.f.getItem(mE),
+                 DE = "guard" === EE && (!0 === pE.f.getItem(uE.Sc) || !0 === pE.f.getItem(lE.d)),
+                 qE = !(!0 === pE.f.getItem(CE)) && !0 === pE.f.getItem(OE.d);
+               LE = cE(null !== EE, XE, qE, DE), null !== LE && LE !== XE && ("guard" === EE && (pE.f.removeItem(uE.Sc), (0, UE.c)(), pE.f.removeItem(lE.d)), pE.f.setItem(mE, LE))
```

#### 1286. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23115` → after: `L23121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23121) · [Before (L23115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23115)

```diff
-             null !== ee && ("webGpu" !== ee && ye.k.setItem(Qe, !0), Le = "paused", ye.k.setItem(he(me), Le))
+             null !== EE && ("webGpu" !== EE && pE.f.setItem(CE, !0), LE = "paused", pE.f.setItem(eE(ME), LE))
```

#### 1287. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23121` → after: `L23127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23127) · [Before (L23121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23121)

```diff
-             l: () => Ye
+             j: () => lE
```

#### 1288. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23123` → after: `L23129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23129) · [Before (L23123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23123)

```diff
-           var Me = Ne(37);
+           var uE = XE(51);
```

#### 1289. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23128` → after: `L23134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23134) · [Before (L23128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23128)

```diff
-             null === ee ? Me.k.removeItem(qe) : Me.k.setItem(qe, "none" !== ee), "builtIn" === ee ? Me.k.setItem(ye, !0) : Me.k.removeItem(ye)
+             null === EE ? uE.f.removeItem(OE) : uE.f.setItem(OE, "none" !== EE), "builtIn" === EE ? uE.f.setItem(pE, !0) : uE.f.removeItem(pE)
```

#### 1290. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23132` → after: `L23138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23138) · [Before (L23132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23132)

```diff
-             return !0 === Me.k.getItem(ye)
+             return !0 === uE.f.getItem(pE)
```

#### 1291. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23134` → after: `L23140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23140) · [Before (L23134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23134)

```diff
-         }, , , , , (ee, Pe, Ne) => {
+         }, , , , , , , , (EE, mE, XE) => {
```

#### 1292. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23136` → after: `L23142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23142) · [Before (L23136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23136)

```diff
-             e: () => Me
+             d: () => uE
```

#### 1293. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23139` → after: `L23145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23145) · [Before (L23139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23139)

```diff
-         }, , , , , (ee, Pe, Ne) => {
+         }, , , , (EE, mE, XE) => {
```

#### 1294. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23141` → after: `L23147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23147) · [Before (L23141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23141)

```diff
-             d: () => qe
+             b: () => OE
```

#### 1295. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23143-L23144` → after: `L23149-L23150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23149-L23150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23149-L23150) · [Before (L23143-L23144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23143-L23144)

```diff
-           var Me = Ne(1012);
-           const qe = "undefined" !== typeof navigator && (ye = navigator.userAgent, (0, Me.e)(ye));
+           var uE = XE(1033);
+           const OE = "undefined" !== typeof navigator && (pE = navigator.userAgent, (0, uE.h)(pE));
```

#### 1296. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23146` → after: `L23152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23152) · [Before (L23146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23146)

```diff
-         }, , , , , , , (ee, Pe, Ne) => {
+         }, , , , , , (EE, mE, XE) => {
```

#### 1297. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23148` → after: `L23154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23154) · [Before (L23148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23148)

```diff
-             e: () => te
+             c: () => UE
```

#### 1298. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23150` → after: `L23156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23156) · [Before (L23150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23150)

```diff
-           var Me = Ne(99);
+           var uE = XE(129);
```

#### 1299. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23173-L23174` → after: `L23179-L23180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23179-L23180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23179-L23180) · [Before (L23173-L23174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23173-L23174)

```diff
-                 const Ne = null !== (ee = navigator.userAgentData) && void 0 !== ee ? ee : null;
-                 return ye((0, Me.pageOperatingSystem)(), null !== (Pe = navigator.userAgent) && void 0 !== Pe ? Pe : "", Ne)
+                 const XE = null !== (EE = navigator.userAgentData) && void 0 !== EE ? EE : null;
+                 return pE((0, uE.pageOperatingSystem)(), null !== (mE = navigator.userAgent) && void 0 !== mE ? mE : "", XE)
```

#### 1300. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23180` → after: `L23186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23186) · [Before (L23180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23180)

```diff
-         }, , , , (ee, Pe, Ne) => {
+         }, , , , , , , (EE, mE, XE) => {
```

#### 1301. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23182` → after: `L23188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23188) · [Before (L23182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23182)

```diff
-             c: () => Me
+             d: () => uE
```

#### 1302. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23189` → after: `L23195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23195) · [Before (L23189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23189)

```diff
-         }, , (ee, Pe, Ne) => {
+         }, , , , , , (EE, mE, XE) => {
```

#### 1303. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23191-L23194` → after: `L23197-L23200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23197-L23200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23197-L23200) · [Before (L23191-L23194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23191-L23194)

```diff
-             d: () => Ye,
-             h: () => Me,
-             k: () => ye,
-             o: () => qe
+             e: () => lE,
+             g: () => uE,
+             j: () => pE,
+             m: () => OE
```

#### 1304. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23200` → after: `L23206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23206) · [Before (L23200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23200)

```diff
-         }, , , , , , , (ee, Pe, Ne) => {
+         }, , (EE, mE, XE) => {
```

#### 1305. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23204-L23205` → after: `L23210-L23211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23210-L23211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23210-L23211) · [Before (L23204-L23205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23204-L23205)

```diff
-           var Me = Ne(37),
-             qe = Ne(1128);
+           var uE = XE(51),
+             OE = XE(1159);
```

#### 1306. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23212-L23213` → after: `L23218-L23219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23218-L23219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23218-L23219) · [Before (L23212-L23213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23212-L23213)

```diff
-                 const ee = Me.k.getItem(this.options.storageKey);
-                 this.options.isCohort(ee) ? this.decided = ee : (this.decided = this.decideAtBoot(), this.final = qe.h.then((ee => {
+                 const EE = uE.f.getItem(this.options.storageKey);
+                 this.options.isCohort(EE) ? this.decided = EE : (this.decided = this.decideAtBoot(), this.final = OE.l.then((EE => {
```

#### 1307. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23223` → after: `L23229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23229) · [Before (L23223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23223)

```diff
-               const ee = this.options.decide(qe.v),
+               const EE = this.options.decide(OE.u),
```

#### 1308. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23225` → after: `L23231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23231) · [Before (L23225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23225)

```diff
-               return null === Pe || this.storageKeeps(ee) ? ee : Pe
+               return null === mE || this.storageKeeps(EE) ? EE : mE
```

#### 1309. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23230-L23231` → after: `L23236-L23237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23236-L23237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23236-L23237) · [Before (L23230-L23231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23230-L23231)

```diff
-                 qe = Me.k.setItem(this.options.storageKey, Pe);
-               this.decided = qe || null === Ne ? Pe : Ne
+                 OE = uE.f.setItem(this.options.storageKey, mE);
+               this.decided = OE || null === XE ? mE : XE
```

#### 1310. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23234-L23235` → after: `L23240-L23241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23240-L23241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23240-L23241) · [Before (L23234-L23235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23234-L23235)

```diff
-               const Pe = Me.k.setItem(this.options.storageKey, ee);
-               return Me.k.removeItem(this.options.storageKey), Pe
+               const mE = uE.f.setItem(this.options.storageKey, EE);
+               return uE.f.removeItem(this.options.storageKey), mE
```

#### 1311. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23238` → after: `L23244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23244) · [Before (L23238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23238)

```diff
-         }, , , , , , , (ee, Pe, Ne) => {
+         }, , , , , , (EE, mE, XE) => {
```

#### 1312. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23242` → after: `L23247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23247) · [Before (L23242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23242)

```diff
-             f: () => ze,
+             e: () => hE,
```

#### 1313. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23245-L23246` → after: `L23250-L23252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23250-L23252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23250-L23252) · [Before (L23245-L23246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23245-L23246)

```diff
-             o: () => Ae,
-             r: () => ne,
+             m: () => QE,
+             n: () => fE,
+             q: () => KE,
```

#### 1314. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23248-L23250` → after: `L23254-L23256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23254-L23256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23254-L23256) · [Before (L23248-L23250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23248-L23250)

```diff
-             v: () => Te,
-             w: () => ve,
-             y: () => Be
+             u: () => NE,
+             x: () => RE,
+             z: () => nE
```

#### 1315. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23252-L23257` → after: `L23258-L23263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23258-L23263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23258-L23263) · [Before (L23252-L23257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23252-L23257)

```diff
-           var Me = Ne(1141),
-             qe = Ne(1133),
-             ye = Ne(853),
-             Ye = Ne(860),
-             te = Ne(37),
-             le = Ne(1136);
+           var uE = XE(1173),
+             OE = XE(1163),
+             pE = XE(857),
+             lE = XE(872),
+             UE = XE(51),
+             DE = XE(1168);
```

#### 1316. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23259-L23260` → after: `L23265-L23266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23265-L23266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23265-L23266) · [Before (L23259-L23260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23259-L23260)

```diff
-           var Qe = Ne(99),
-             xe = Ne(876);
+           var CE = XE(129),
+             IE = XE(890);
```

#### 1317. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23276-L23277` → after: `L23282-L23283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23282-L23283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23282-L23283) · [Before (L23276-L23277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23276-L23277)

```diff
-             const Pe = te.e.getItem(ee);
-             return (0, te.q)(Pe) ? Pe : null
+             const mE = UE.d.getItem(EE);
+             return (0, UE.o)(mE) ? mE : null
```

#### 1318. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23281-L23282` → after: `L23287-L23288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23287-L23288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23287-L23288) · [Before (L23281-L23282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23281-L23282)

```diff
-             const ee = te.k.getItem(me);
-             return "string" === typeof ee ? ee : null
+             const EE = UE.f.getItem(ME);
+             return "string" === typeof EE ? EE : null
```

#### 1319. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23295` → after: `L23301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23301) · [Before (L23295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23295)

```diff
-             return null !== (ee = null !== (Pe = Se(Re, He)) && void 0 !== Pe ? Pe : Se(Le, Xe)) && void 0 !== ee ? ee : function() {
+             return null !== (EE = null !== (mE = bE(cE, PE)) && void 0 !== mE ? mE : bE(LE, oE)) && void 0 !== EE ? EE : function() {
```

#### 1320. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23297` → after: `L23303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23303) · [Before (L23297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23297)

```diff
-                 Pe = te.k.getItem(He);
+                 mE = UE.f.getItem(PE);
```

#### 1321. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23300` → after: `L23306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23306) · [Before (L23300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23300)

```diff
-                 recoveredGuestId: "string" === typeof Pe ? Pe : null
+                 recoveredGuestId: "string" === typeof mE ? mE : null
```

#### 1322. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23307` → after: `L23313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23313) · [Before (L23307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23307)

```diff
-             return null !== (ee = null === (Pe = Ze()) || void 0 === Pe ? void 0 : Pe.token) && void 0 !== ee ? ee : null
+             return null !== (EE = null === (mE = HE()) || void 0 === mE ? void 0 : mE.token) && void 0 !== EE ? EE : null
```

#### 1323. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23311` → after: `L23317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23317) · [Before (L23311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23311)

```diff
-             return (0, Me.f)((0, qe.d)(), (0, qe.d)(), (0, qe.d)())
+             return (0, uE.h)((0, OE.f)(), (0, OE.f)(), (0, OE.f)())
```

#### 1324. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23316` → after: `L23322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23322) · [Before (L23316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23316)

```diff
-             return null !== (Pe = null === (Ne = (0, Me.c)(ee)) || void 0 === Ne ? void 0 : Ne.x) && void 0 !== Pe ? Pe : null
+             return null !== (mE = null === (XE = (0, uE.b)(EE)) || void 0 === XE ? void 0 : XE.x) && void 0 !== mE ? mE : null
```

#### 1325. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23323` → after: `L23329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23329) · [Before (L23323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23323)

```diff
-             const Ne = null !== (ee = he) && void 0 !== ee ? ee : Ke();
+             const XE = null !== (EE = eE) && void 0 !== EE ? EE : jE();
```

#### 1326. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23329` → after: `L23335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23335) · [Before (L23329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23329)

```diff
-             te.e.setItem(ee, Ne.token, Me), null !== Ne.recoveredGuestId ? te.e.setItem(Pe, Ne.recoveredGuestId, Me) : null !== Ve(Pe) && te.e.removeItem(Pe, Me)
+             UE.d.setItem(EE, XE.token, uE), null !== XE.recoveredGuestId ? UE.d.setItem(mE, XE.recoveredGuestId, uE) : null !== TE(mE) && UE.d.removeItem(mE, uE)
```

#### 1327. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23333` → after: `L23339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23339) · [Before (L23333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23333)

```diff
-             te.k.setItem(me, ee.token), null !== ee.recoveredGuestId ? te.k.setItem(He, ee.recoveredGuestId) : te.k.removeItem(He)
+             UE.f.setItem(ME, EE.token), null !== EE.recoveredGuestId ? UE.f.setItem(PE, EE.recoveredGuestId) : UE.f.removeItem(PE)
```

#### 1328. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23342-L23345` → after: `L23348-L23351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23348-L23351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23348-L23351) · [Before (L23342-L23345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23342-L23345)

```diff
-             ke(Re, He, Me), (0, xe.c)() ? Ve(Re) === ee ? function() {
-               null !== Ve(Le) && te.e.removeItem(Le, de);
-               null !== Ve(Xe) && te.e.removeItem(Xe, de);
-               null !== Fe() && (te.k.removeItem(me), te.k.removeItem(He))
+             SE(cE, PE, uE), (0, IE.i)() ? TE(cE) === EE ? function() {
+               null !== TE(LE) && UE.d.removeItem(LE, JE);
+               null !== TE(oE) && UE.d.removeItem(oE, JE);
+               null !== yE() && (UE.f.removeItem(ME), UE.f.removeItem(PE))
```

#### 1329. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23358` → after: `L23364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23364) · [Before (L23358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23358)

```diff
-               accountId: null !== (Pe = ze(ee)) && void 0 !== Pe ? Pe : void 0
+               accountId: null !== (mE = zE(EE)) && void 0 !== mE ? mE : void 0
```

#### 1330. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23364-L23365` → after: `L23370-L23371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23370-L23371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23370-L23371) · [Before (L23364-L23365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23364-L23365)

```diff
-             const Me = null !== (Pe = null === (Ne = Ze()) || void 0 === Ne ? void 0 : Ne.recoveredGuestId) && void 0 !== Pe ? Pe : null;
-             return null !== Me && ze(ee) === Me ? Me : null
+             const uE = null !== (mE = null === (XE = HE()) || void 0 === XE ? void 0 : XE.recoveredGuestId) && void 0 !== mE ? mE : null;
+             return null !== uE && zE(EE) === uE ? uE : null
```

#### 1331. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23369` → after: `L23375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23375) · [Before (L23369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23369)

```diff
-             return ue(null), te.e.removeItem(Re), te.e.removeItem(He), te.e.removeItem(Le, de), te.e.removeItem(Xe, de), te.k.removeItem(me), te.k.removeItem(He), Ee.keep(null)
+             return AE(null), UE.d.removeItem(cE), UE.d.removeItem(PE), UE.d.removeItem(LE, JE), UE.d.removeItem(oE, JE), UE.f.removeItem(ME), UE.f.removeItem(PE), xE.keep(null)
```

#### 1332. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23372` → after: `L23378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23378) · [Before (L23372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23372)

```diff
-             we = Ue ? (0, ye.c)() : null,
+             WE = gE ? (0, pE.e)() : null,
```

#### 1333. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23421` → after: `L23427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23427) · [Before (L23421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23421)

```diff
-                     Ne || (Pe = new le.d(3500, (() => {
+                     XE || (mE = new DE.b(3500, (() => {
```

#### 1334. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23431` → after: `L23437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23437) · [Before (L23431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23431)

```diff
-                 this.read || te.k.setItem(se, ee)
+                 this.read || UE.f.setItem(qE, EE)
```

#### 1335. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23440` → after: `L23446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23446) · [Before (L23440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23440)

```diff
-                   unread: te.k.getItem(se) === Pe
+                   unread: UE.f.getItem(qE) === mE
```

#### 1336. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23461` → after: `L23467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23467) · [Before (L23461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23461)

```diff
-                     await Pe.request("guestBackup.store", null !== ee && void 0 !== ee ? ee : {
+                     await mE.request("guestBackup.store", null !== EE && void 0 !== EE ? EE : {
```

#### 1337. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23464` → after: `L23470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23470) · [Before (L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23464)

```diff
-                     }), this.held = ee, null !== ee && ee.accountId === te.k.getItem(se) && te.k.removeItem(se)
+                     }), this.held = EE, null !== EE && EE.accountId === UE.f.getItem(qE) && UE.f.removeItem(qE)
```

#### 1338. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23473` → after: `L23479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23479) · [Before (L23473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23473)

```diff
-                 return void 0 === Pe || null === ee || null === Pe ? Pe === ee : Pe.token === ee.token && Pe.fromRecovery === ee.fromRecovery && Pe.accountId === ee.accountId
+                 return void 0 === mE || null === EE || null === mE ? mE === EE : mE.token === EE.token && mE.fromRecovery === EE.fromRecovery && mE.accountId === EE.accountId
```

#### 1339. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23484` → after: `L23490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23490) · [Before (L23484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23484)

```diff
-                 return null !== Ne && (null !== Me && Me.accountId !== Ne.accountId ? (this.conflicting = Ne, console.warn("The app's guest token backup holds another account's token than the page's guest, which it keeps"), !1) : (te.k.removeItem(se), null === Me && (this.page.re … [truncated]
+                 return null !== XE && (null !== uE && uE.accountId !== XE.accountId ? (this.conflicting = XE, console.warn("The app's guest token backup holds another account's token than the page's guest, which it keeps"), !1) : (UE.f.removeItem(qE), null === uE && (this.page.re … [truncated]
```

#### 1340. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23488` → after: `L23494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23494) · [Before (L23488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23488)

```diff
-                 return this.repliesWithHello || this.listsGuestBackup() || null !== ee && (0, Ye.i)(ee, "storeAccount")
+                 return this.repliesWithHello || this.listsGuestBackup() || null !== EE && (0, lE.g)(EE, "storeAccount")
```

#### 1341. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23491` → after: `L23497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23497) · [Before (L23491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23491)

```diff
-                 return null !== this.appHello && (0, Ye.i)(this.appHello, "guestBackup")
+                 return null !== this.appHello && (0, lE.g)(this.appHello, "guestBackup")
```

#### 1342. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23496` → after: `L23502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23502) · [Before (L23496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23496)

```diff
-             }((async () => (await Promise.resolve().then((() => Ne(2351)))).appBridge), {
+             }((async () => (await Promise.resolve().then((() => XE(2322)))).appBridge), {
```

#### 1343. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23509` → after: `L23515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23515) · [Before (L23509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23509)

```diff
-             }, we, Ue && null === we && (0, ye.g)(), Ue ? (0, ye.h)() : void 0),
+             }, WE, gE && null === WE && (0, pE.g)(), gE ? (0, pE.j)() : void 0),
```

#### 1344. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23519` → after: `L23525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23525) · [Before (L23519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23519)

```diff
-             return await oe, null !== (ee = je()) && void 0 !== ee ? ee : Ge(We())
+             return await FE, null !== (EE = hE()) && void 0 !== EE ? EE : GE(QE())
```

#### 1345. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23529` → after: `L23535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23535) · [Before (L23529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23529)

```diff
-         }, , , , , (ee, Pe, Ne) => {
+         }, , , , (EE, mE, XE) => {
```

#### 1346. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23531` → after: `L23537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23537) · [Before (L23531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23531)

```diff
-             d: () => Me
+             f: () => uE
```

#### 1347. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23537` → after: `L23543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23543) · [Before (L23537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23537)

```diff
-         }, , , (ee, Pe, Ne) => {
+         }, , , , , (EE, mE, XE) => {
```

#### 1348. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23539-L23542` → after: `L23545-L23548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23545-L23548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23545-L23548) · [Before (L23539-L23542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23539-L23542)

```diff
-             d: () => ye,
-             h: () => qe,
-             k: () => Me,
-             m: () => Ye
+             b: () => pE,
+             f: () => OE,
+             g: () => uE,
+             j: () => lE
```

#### 1349. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23556` → after: `L23562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23562) · [Before (L23556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23556)

```diff
-                 this.tR()
+                 this.KI()
```

#### 1350. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23590-L23592` → after: `L23596-L23598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23596-L23598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23596-L23598) · [Before (L23590-L23592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23590-L23592)

```diff
-             c: () => te,
-             d: () => qe,
-             f: () => Ye
+             b: () => UE,
+             f: () => OE,
+             h: () => lE
```

#### 1351. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23624-L23627` → after: `L23631-L23632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23631-L23632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23631-L23632) · [Before (L23624-L23627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23624-L23627)

```diff
-             g: () => te,
-             j: () => Se,
-             m: () => xe,
-             o: () => Fe,
+             i: () => bE,
+             l: () => IE,
```

#### 1352. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23629` → after: `L23634-L23635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23634-L23635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23634-L23635) · [Before (L23629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23629)

```diff
-             q: () => Ze
+             q: () => jE,
+             t: () => HE
```

#### 1353. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23631` → after: `L23637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23637) · [Before (L23631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23631)

```diff
-           var Me = Ne(1159);
+           var uE = XE(1184);
```

#### 1354. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23682` → after: `L23688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23688) · [Before (L23682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23682)

```diff
-               ue = document.documentElement.clientWidth, se = Re(), (0, Me.p)(de), window.addEventListener("focusout", Ve)
+               AE = document.documentElement.clientWidth, qE = cE(), (0, uE.r)(JE), window.addEventListener("focusout", TE)
```

#### 1355. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23689` → after: `L23695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23695) · [Before (L23689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23689)

```diff
-             return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fe()) && null !== (Pe = ee.cameraFOVPortrait) && void 0 !== Pe ? Pe : ee.cameraFOV
+             return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yE()) && null !== (mE = EE.cameraFOVPortrait) && void 0 !== mE ? mE : EE.cameraFOV
```

#### 1356. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23706` → after: `L23712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23712) · [Before (L23706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23706)

```diff
-         }, , , , , , , , , (ee, Pe, Ne) => {
+         }, , (EE, mE, XE) => {
```

#### 1357. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23708` → after: `L23714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23714) · [Before (L23708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23708)

```diff
-             d: () => Xe,
+             e: () => yE,
```

#### 1358. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23713` → after: `L23717-L23719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23717-L23719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23717-L23719) · [Before (L23713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23713)

```diff
-             p: () => Ve
+             p: () => oE,
+             q: () => hE,
+             r: () => HE
```

#### 1359. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23715-L23717` → after: `L23721-L23724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23721-L23724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23721-L23724) · [Before (L23715-L23717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23715-L23717)

```diff
-           var Me = Ne(64),
-             qe = Ne(80),
-             ye = Ne(1163);
+           var uE = XE(86),
+             OE = XE(105),
+             pE = XE(1190),
+             lE = XE(1194);
```

#### 1360. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23742` → after: `L23751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23751) · [Before (L23742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23742)

```diff
-             if (null !== le && (clearTimeout(le), le = null), xe) return void(Re = !0);
+             if (eE++, null !== qE && (clearTimeout(qE), qE = null), cE) return void(LE = !0);
```

#### 1361. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23757` → after: `L23766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23766) · [Before (L23757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23757)

```diff
-             const Pe = "function" === typeof window.matchMedia ? (0, ye.k)("(orientation: portrait)", ee) : null;
+             const mE = "function" === typeof window.matchMedia ? (0, lE.i)("(orientation: portrait)", EE) : null;
```

#### 1362. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23764-L23765` → after: `L23773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23773) · [Before (L23764-L23765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23764-L23765)

```diff
-             let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-             const [Ne, qe] = (0, Me.useState)((() => de(ee))), ye = (0, Me.useRef)(ee);
+             const [mE, XE] = (0, uE.useState)((() => bE(EE))), lE = (0, uE.useRef)(null === ME ? null : eE), UE = (0, uE.useRef)(EE);
```

#### 1363. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23768-L23773` → after: `L23776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23776) · [Before (L23768-L23773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23768-L23773)

```diff
-             Ye.current = Ne;
-             const le = (0, Me.useRef)(null);
-             return (0, Me.useLayoutEffect)((() => {
-               var ee;
-               null === (ee = le.current) || void 0 === ee || ee.call(le)
-             }), Pe), (0, Me.useEffect)((() => {
+             return qE.current = mE, (0, uE.useEffect)((() => {
```

#### 1364. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23775-L23778` → after: `L23778-L23790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23778-L23790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23778-L23790) · [Before (L23775-L23778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23775-L23778)

```diff
-                 const ee = de(ye.current);
-                 ee !== Ye.current && (Ye.current = ee, qe(ee))
-               };
-               return 0 === te.size && (se = de(me), Qe = 0, Le = Ve(He)), te.add(ee), le.current = ee, ee(), () => {
+                   const EE = bE(UE.current);
+                   EE !== qE.current && (qE.current = EE, XE(EE))
+                 },
+                 mE = null === ME;
+               return mE && (CE = bE(PE), IE = 0, ME = HE(TE)), DE.add(EE), mE || lE.current !== eE ? EE() : function(EE) {
+                 if (null !== AE) return void AE.add(EE);
+                 const mE = new Set([EE]);
+                 AE = mE, (0, pE.f)().then((() => {
+                   AE = null, (0, OE.unstable_batchedUpdates)((() => {
+                     for (const EE of mE) EE()
+                   }))
+                 }))
+               }(EE), () => {
```

#### 1365. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23780` → after: `L23792-L23794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23792-L23794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23792-L23794) · [Before (L23780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23780)

```diff
-                 (le.current = null, te.delete(ee), 0 === te.size) && (null === (Pe = Le) || void 0 === Pe || Pe(), Le = null)
+                 null === (mE = AE) || void 0 === mE || mE.delete(EE), DE.delete(EE), queueMicrotask((() => {
+                   0 === DE.size && null !== ME && (ME(), ME = null)
+                 }))
```

#### 1366. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23786-L23788` → after: `L23825-L23827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23825-L23827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23825-L23827) · [Before (L23786-L23788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23786-L23788)

```diff
-             e: () => qe,
-             i: () => Ye,
-             k: () => ye
+             b: () => OE,
+             f: () => lE,
+             i: () => pE
```

#### 1367. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23790` → after: `L23829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23829) · [Before (L23790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23790)

```diff
-           var Me = Ne(64);
+           var uE = XE(86);
```

#### 1368. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23810` → after: `L23849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23849) · [Before (L23810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23810)

```diff
-         }, , , , (ee, Pe, Ne) => {
+         }, , , , , , , , , (EE, mE, XE) => {
```

#### 1369. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23816-L23818` → after: `L23857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23857) · [Before (L23816-L23818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23816-L23818)

```diff
-             m: () => se,
-             p: () => Le,
-             q: () => ue
+             m: () => AE
```

#### 1370. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23820-L23822` → after: `L23859-L23861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23859-L23861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23859-L23861) · [Before (L23820-L23822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23820-L23822)

```diff
-           var Me = Ne(1150),
-             qe = Ne(827),
-             ye = Ne(37);
+           var uE = XE(1182),
+             OE = XE(831),
+             pE = XE(51);
```

#### 1371. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23828` → after: `L23867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23867) · [Before (L23828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23828)

```diff
-             return "wide" === qe.e.portrait_fov_v1 ? Ye : Me.d
+             return "wide" === OE.b.portrait_fov_v1 ? lE : uE.b
```

#### 1372. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23832` → after: `L23871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23871) · [Before (L23832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23832)

```diff
-             return null !== ye.k.getItem("cameraFOV")
+             return null !== pE.f.getItem("cameraFOV")
```

#### 1373. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23836` → after: `L23875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23875) · [Before (L23836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23836)

```diff
-             return null !== ye.k.getItem("cameraFOVPortrait")
+             return null !== pE.f.getItem("cameraFOVPortrait")
```

#### 1374. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23840-L23841` → after: `L23879-L23880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23879-L23880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23879-L23880) · [Before (L23840-L23841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23840-L23841)

```diff
-             const ee = ye.k.getItem("cameraFOV");
-             return null !== ee && !0 !== ye.k.getItem(te) ? ee : se()
+             const EE = pE.f.getItem("cameraFOV");
+             return null !== EE && !0 !== pE.f.getItem(UE) ? EE : qE()
```

#### 1375. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23845-L23846` → after: `L23884-L23885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23884-L23885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23884-L23885) · [Before (L23845-L23846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23845-L23846)

```diff
-             const ee = ye.k.getItem(le);
-             return "eligible" === ee || "saved" === ee ? ee : Qe() || xe() ? "saved" : "eligible"
+             const EE = pE.f.getItem(DE);
+             return "eligible" === EE || "saved" === EE ? EE : CE() || IE() ? "saved" : "eligible"
```

#### 1376. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23855` → after: `L23894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23894) · [Before (L23855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23855)

```diff
-             return null !== (ee = ye.k.getItem("cameraFOVPortrait")) && void 0 !== ee ? ee : Re()
+             return null !== (EE = pE.f.getItem("cameraFOVPortrait")) && void 0 !== EE ? EE : cE()
```

#### 1377. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23860` → after: `L23899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23899) · [Before (L23860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23860)

```diff
-             (qe || ee.cameraFOVPortrait !== Pe.cameraFOVPortrait) && ye.k.setItem(le, Me);
+             (OE || EE.cameraFOVPortrait !== mE.cameraFOVPortrait) && pE.f.setItem(DE, uE);
```

#### 1378. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23862` → after: `L23901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23901) · [Before (L23862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23862)

```diff
-             Ye && !Ne && ye.k.setItem(te, !0), (ee.cameraFOVPortrait !== Pe.cameraFOVPortrait || Ye) && (ee.cameraFOVPortrait === Re() ? ye.k.removeItem("cameraFOVPortrait") : ye.k.setItem("cameraFOVPortrait", ee.cameraFOVPortrait))
+             lE && !XE && pE.f.setItem(UE, !0), (EE.cameraFOVPortrait !== mE.cameraFOVPortrait || lE) && (EE.cameraFOVPortrait === cE() ? pE.f.removeItem("cameraFOVPortrait") : pE.f.setItem("cameraFOVPortrait", EE.cameraFOVPortrait))
```

#### 1379. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23864` → after: `L23903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23903) · [Before (L23864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23864)

```diff
-         }, , , , , (ee, Pe, Ne) => {
+         }, , (EE, mE, XE) => {
```

#### 1380. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23867` → after: `L23906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23906) · [Before (L23867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23867)

```diff
-             e: () => Ye
+             g: () => lE
```

#### 1381. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23869` → after: `L23908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23908) · [Before (L23869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23869)

```diff
-           var Me = Ne(37);
+           var uE = XE(51);
```

#### 1382. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23873` → after: `L23912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23912) · [Before (L23873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23873)

```diff
-             return Me.k.getItem(qe)
+             return uE.f.getItem(OE)
```

#### 1383. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23877` → after: `L23916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23916) · [Before (L23877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23877)

```diff
-             null === ee ? Me.k.removeItem(qe) : Me.k.setItem(qe, ee)
+             null === EE ? uE.f.removeItem(OE) : uE.f.setItem(OE, EE)
```

#### 1384. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23879` → after: `L23918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23918) · [Before (L23879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23879)

```diff
-         }, , , , , , , , , (ee, Pe, Ne) => {
+         }, , , , , , (EE, mE, XE) => {
```

#### 1385. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23881` → after: `L23920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23920) · [Before (L23881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23881)

```diff
-             c: () => xe
+             d: () => IE
```

#### 1386. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23886` → after: `L23925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23925) · [Before (L23886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23886)

```diff
-             Ye = `${Me}, ${qe}`,
+             lE = `${uE}, ${OE}`,
```

#### 1387. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23928-L23929` → after: `L23967-L23968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23967-L23968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23967-L23968) · [Before (L23928-L23929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23928-L23929)

```diff
-             e: () => We,
-             h: () => je
+             c: () => QE,
+             g: () => hE
```

#### 1388. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23931-L23935` → after: `L23970-L23974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23970-L23974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23970-L23974) · [Before (L23931-L23935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23931-L23935)

```diff
-           var Me = Ne(1199),
-             qe = Ne(1195),
-             ye = Ne(99),
-             Ye = Ne(29),
-             te = Ne(37);
+           var uE = XE(1225),
+             OE = XE(1222),
+             pE = XE(129),
+             lE = XE(33),
+             UE = XE(51);
```

#### 1389. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23960` → after: `L23999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L23999) · [Before (L23960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L23960)

```diff
-             de("error", [null !== (Pe = ee.error) && void 0 !== Pe ? Pe : ee.message])
+             JE("error", [null !== (mE = EE.error) && void 0 !== mE ? mE : EE.message])
```

#### 1390. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24003` → after: `L24042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24042) · [Before (L24003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24003)

```diff
-             if (null !== ee.type) return (0, qe.c)(ee) ? (Le = !0, !0 !== te.k.getItem(Qe) && te.k.setItem(Qe, !0), ue = !0, void(Ke() && Se())) : void((ee.type !== Me.d.ANONYMOUS || Le) && (Le = !1, ue && (ue = !1, te.k.removeItem(Qe)), Re && Ze()))
+             if (null !== EE.type) return (0, OE.e)(EE) ? (LE = !0, !0 !== UE.f.getItem(CE) && UE.f.setItem(CE, !0), AE = !0, void(jE() && bE())) : void((EE.type !== uE.b.ANONYMOUS || LE) && (LE = !1, AE && (AE = !1, UE.f.removeItem(CE)), cE && HE()))
```

#### 1391. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24007` → after: `L24046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24046) · [Before (L24007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24007)

```diff
-             ue = !0 === te.k.getItem(Qe), ue && Ke() && (Se(), setTimeout((() => {
+             AE = !0 === UE.f.getItem(CE), AE && jE() && (bE(), setTimeout((() => {
```

#### 1392. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24009` → after: `L24048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24048) · [Before (L24009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24009)

```diff
-             }), xe)), Ye.l.subscribe("userContextUpdated", ze)
+             }), IE)), lE.n.subscribe("userContextUpdated", zE)
```

#### 1393. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24011` → after: `L24050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24050) · [Before (L24011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24011)

```diff
-         }, , , , , , , (ee, Pe, Ne) => {
+         }, , , , (EE, mE, XE) => {
```

#### 1394. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24013-L24014` → after: `L24052-L24053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24052-L24053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24052-L24053) · [Before (L24013-L24014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24013-L24014)

```diff
-             b: () => Me,
-             c: () => qe
+             c: () => uE,
+             e: () => OE
```

#### 1395. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24021` → after: `L24060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24060) · [Before (L24021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24021)

```diff
-         }, , , , (ee, Pe, Ne) => {
+         }, , , (EE, mE, XE) => {
```

#### 1396. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24023` → after: `L24062-L24063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24062-L24063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24062-L24063) · [Before (L24023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24023)

```diff
-             d: () => Me,
+             b: () => uE,
+             e: () => DE,
```

#### 1397. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24026-L24028` → after: `L24066-L24067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24066-L24067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24066-L24067) · [Before (L24026-L24028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24026-L24028)

```diff
-             l: () => Ye,
-             p: () => qe,
-             s: () => ye
+             o: () => OE,
+             q: () => pE
```

#### 1398. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24054-L24056` → after: `L24093-L24095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24093-L24095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24093-L24095) · [Before (L24054-L24056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24054-L24056)

```diff
-             d: () => Le,
-             h: () => le,
-             l: () => Re
+             c: () => LE,
+             e: () => DE,
+             i: () => cE
```

#### 1399. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24058-L24060` → after: `L24097-L24099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24097-L24099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24097-L24099) · [Before (L24058-L24060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24058-L24060)

```diff
-           var Me, qe = Ne(1210),
-             ye = Ne(1218),
-             Ye = Ne(1227);
+           var uE, OE = XE(1236),
+             pE = XE(1242),
+             lE = XE(1244);
```

#### 1400. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24066-L24067` → after: `L24105-L24106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24105-L24106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24105-L24106) · [Before (L24066-L24067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24066-L24067)

```diff
-             const ee = (0, Ye.q)(),
-               Pe = (0, Ye.Q)(3e5).filter(te),
+             const EE = (0, lE.s)(),
+               mE = (0, lE.O)(3e5).filter(UE),
```

#### 1401. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24075` → after: `L24114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24114) · [Before (L24075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24075)

```diff
-                 return ee.toLowerCase().startsWith(qe.c) ? null : null !== (Pe = null === (Ne = /^\/play\/([^/]+)/i.exec(ee)) || void 0 === Ne ? void 0 : Ne[1]) && void 0 !== Pe ? Pe : null
+                 return EE.toLowerCase().startsWith(OE.b) ? null : null !== (mE = null === (XE = /^\/play\/([^/]+)/i.exec(EE)) || void 0 === XE ? void 0 : XE[1]) && void 0 !== mE ? mE : null
```

#### 1402. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24078` → after: `L24117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24117) · [Before (L24078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24078)

```diff
-             const se = `/game/${le}`;
+             const qE = `/game/${DE}`;
```

#### 1403. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24086` → after: `L24125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24125) · [Before (L24086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24086)

```diff
-           let se = null !== (Me = null === le || void 0 === le ? void 0 : le.from) && void 0 !== Me ? Me : null;
+           let qE = null !== (uE = null === DE || void 0 === DE ? void 0 : DE.from) && void 0 !== uE ? uE : null;
```

#### 1404. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24091` → after: `L24130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24130) · [Before (L24091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24091)

```diff
-             return null !== (ee = (0, ye.e)()) && void 0 !== ee ? ee : 0
+             return null !== (EE = (0, pE.e)()) && void 0 !== EE ? EE : 0
```

#### 1405. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24108` → after: `L24147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24147) · [Before (L24108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24108)

```diff
-                 return `${ee.client}_${ee.visible?"visible":"hidden"}_${Math.round((Ne-ee.at)/1e3)}sago_age${Pe}s`
+                 return `${EE.client}_${EE.visible?"visible":"hidden"}_${Math.round((XE-EE.at)/1e3)}sago_age${mE}s`
```

#### 1406. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24110` → after: `L24149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24149) · [Before (L24110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24110)

```diff
-               navigation: null !== (Pe = (0, Ye.A)()) && void 0 !== Pe ? Pe : "unknown"
+               navigation: null !== (mE = (0, lE.C)()) && void 0 !== mE ? mE : "unknown"
```

#### 1407. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24115` → after: `L24154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24154) · [Before (L24115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24115)

```diff
-             c: () => le,
+             b: () => DE,
```

#### 1408. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24117` → after: `L24156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24156) · [Before (L24117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24117)

```diff
-             g: () => xe,
+             i: () => IE,
```

#### 1409. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24119` → after: `L24158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24158) · [Before (L24119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24119)

```diff
-             k: () => se
+             m: () => qE
```

#### 1410. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24121` → after: `L24160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24160) · [Before (L24121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24121)

```diff
-           var Me = Ne(437),
+           var uE = XE(441),
```

#### 1411. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24123-L24125` → after: `L24162-L24164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24162-L24164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24162-L24164) · [Before (L24123-L24125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24123-L24125)

```diff
-             ye = Ne(445),
-             Ye = Ne(120),
-             te = Ne(755);
+             pE = XE(449),
+             lE = XE(146),
+             UE = XE(756);
```

#### 1412. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24134-L24136` → after: `L24173-L24175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24173-L24175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24173-L24175) · [Before (L24134-L24136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24134-L24136)

```diff
-                 le = null !== (Ne = ye) && void 0 !== Ne ? Ne : ee.lobbyName,
-                 se = void 0 === le ? void 0 : null !== (Me = qe.get(Ye.m)) && void 0 !== Me ? Me : void 0,
-                 Qe = null !== te && void 0 !== te ? te : ee.directJoinVmUrl;
+                 DE = null !== (XE = pE) && void 0 !== XE ? XE : EE.lobbyName,
+                 qE = void 0 === DE ? void 0 : null !== (uE = OE.get(lE.m)) && void 0 !== uE ? uE : void 0,
+                 CE = null !== UE && void 0 !== UE ? UE : EE.directJoinVmUrl;
```

#### 1413. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24145-L24146` → after: `L24184-L24185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24184-L24185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24184-L24185) · [Before (L24145-L24146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24145-L24146)

```diff
-               if ((0, te.B)(ee.directJoinVmUrl)) return ee;
-               const Pe = (0, Me.U)(ee.directJoinVmUrl);
+               if ((0, UE.H)(EE.directJoinVmUrl)) return EE;
+               const mE = (0, uE.M)(EE.directJoinVmUrl);
```

#### 1414. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24150-L24151` → after: `L24189-L24190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24189-L24190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24189-L24190) · [Before (L24150-L24151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24150-L24151)

```diff
-               if ((0, te.B)(ee.gameNameWithVariation)) return ee;
-               return ee.gameNameWithVariation = (0, Ye.l)(ee.gameNameWithVariation), ee
+               if ((0, UE.H)(EE.gameNameWithVariation)) return EE;
+               return EE.gameNameWithVariation = (0, lE.k)(EE.gameNameWithVariation), EE
```

#### 1415. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24160` → after: `L24199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24199) · [Before (L24160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24160)

```diff
-             return (0, Me.i)(null !== ee && void 0 !== ee ? ee : "") !== qe.e.STANDARD
+             return (0, uE.m)(null !== EE && void 0 !== EE ? EE : "") !== OE.e.STANDARD
```

#### 1416. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24183` → after: `L24222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24222) · [Before (L24183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24183)

```diff
-         }, , , , , , , , (ee, Pe, Ne) => {
+         }, , , , , , (EE, mE, XE) => {
```

#### 1417. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24187` → after: `L24226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24226) · [Before (L24187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24187)

```diff
-             return "number" === typeof Pe ? Pe : null
+             return "number" === typeof mE ? mE : null
```

#### 1418. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24192` → after: `L24231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24231) · [Before (L24192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24192)

```diff
-             return null === Ne || "PUSH" !== Pe || window.history.state.key === ee.key ? Ne : Ne + 1
+             return null === XE || "PUSH" !== mE || window.history.state.key === EE.key ? XE : XE + 1
```

#### 1419. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24196` → after: `L24235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24235) · [Before (L24196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24196)

```diff
-             h: () => qe
+             i: () => OE
```

#### 1420. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24198` → after: `L24237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24237) · [Before (L24198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24198)

```diff
-         }, , , , , , , , , (ee, Pe, Ne) => {
+         }, , (EE, mE, XE) => {
```

#### 1421. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24203-L24204` → after: `L24241-L24243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24241-L24243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24241-L24243) · [Before (L24203-L24204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24203-L24204)

```diff
-             F: () => sP,
-             G: () => de,
+             E: () => Dm,
+             H: () => Am,
+             I: () => qm,
```

#### 1422. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24206-L24207` → after: `L24245-L24247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24245-L24247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24245-L24247) · [Before (L24206-L24207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24206-L24207)

```diff
-             N: () => tP,
-             Q: () => ge,
+             L: () => cm,
+             M: () => Um,
+             O: () => wE,
```

#### 1423. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24213-L24219` → after: `L24251-L24256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24251-L24256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24251-L24256) · [Before (L24213-L24219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24213-L24219)

```diff
-             ab: () => pe,
-             d: () => he,
-             db: () => ne,
-             e: () => Oe,
-             eb: () => PP,
-             hb: () => eP,
-             i: () => Te,
+             bb: () => tE,
+             e: () => eE,
+             fb: () => fE,
+             h: () => ZE,
+             jb: () => BE,
+             k: () => NE,
```

#### 1424. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24223` → after: `L24259-L24260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24259-L24260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24259-L24260) · [Before (L24223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24223)

```diff
-             p: () => Ie,
+             mb: () => mm,
+             ob: () => Em,
```

#### 1425. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24226-L24227` → after: `L24266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24266) · [Before (L24226-L24227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24226-L24227)

```diff
-             v: () => mP,
-             x: () => we
+             w: () => Mm
```

#### 1426. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24229-L24235` → after: `L24268-L24274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24268-L24274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24268-L24274) · [Before (L24229-L24235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24229-L24235)

```diff
-           var Me = Ne(459),
-             qe = Ne(760),
-             ye = Ne(1133),
-             Ye = Ne(846),
-             te = Ne(37),
-             le = Ne(1235),
-             se = Ne(1244);
+           var uE = XE(460),
+             OE = XE(765),
+             pE = XE(1163),
+             lE = XE(848),
+             UE = XE(51),
+             DE = XE(1246),
+             qE = XE(1263);
```

#### 1427. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24245` → after: `L24284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24284) · [Before (L24245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24245)

```diff
-             de = (0, ye.d)();
+             JE = (0, pE.f)();
```

#### 1428. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24340` → after: `L24379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24379) · [Before (L24340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24340)

```diff
-                 De = "reload" === ie() ? Pe : {
+                 iE = "reload" === rE() ? mE : {
```

#### 1429. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24424` → after: `L24463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24463) · [Before (L24424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24424)

```diff
-             return te.n.removeItem(Qe), ee
+             return UE.j.removeItem(CE), EE
```

#### 1430. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24430` → after: `L24469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24469) · [Before (L24430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24430)

```diff
-             return te.k.removeItem(Re), ee
+             return UE.f.removeItem(cE), EE
```

#### 1431. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24435` → after: `L24474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24474) · [Before (L24435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24435)

```diff
-             const ee = te.k.getItem(Re);
+             const EE = UE.f.getItem(cE);
```

#### 1432. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24443` → after: `L24482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24482) · [Before (L24443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24443)

```diff
-             }(ee) ? ee : null
+             }(EE) ? EE : null
```

#### 1433. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24451` → after: `L24490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24490) · [Before (L24451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24451)

```diff
-             return null === ee || "string" === typeof ee && (0, Me.yc)(ee)
+             return null === EE || "string" === typeof EE && (0, uE.mc)(EE)
```

#### 1434. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24455-L24456` → after: `L24494-L24495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24494-L24495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24494-L24495) · [Before (L24455-L24456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24455-L24456)

```diff
-             const ee = te.n.getItem(Qe);
-             return YP(ee) ? ee : null
+             const EE = UE.j.getItem(CE);
+             return lm(EE) ? EE : null
```

#### 1435. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24465-L24466` → after: `L24504-L24505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24504-L24505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24504-L24505) · [Before (L24465-L24466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24465-L24466)

```diff
-             const ee = te.n.getItem(xe);
-             return Array.isArray(ee) ? ee : []
+             const EE = UE.j.getItem(IE);
+             return Array.isArray(EE) ? EE : []
```

#### 1436. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24470` → after: `L24509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24509) · [Before (L24470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24470)

```diff
-             te.n.setItem(xe, [...tP(), ee].slice(-me))
+             UE.j.setItem(IE, [...Um(), EE].slice(-ME))
```

#### 1437. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24490` → after: `L24529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24529) · [Before (L24490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24490)

```diff
-             null === (ee = We) || void 0 === ee || ee.close(), We = null, te.n.removeItem(Qe), te.k.removeItem(Re)
+             null === (EE = QE) || void 0 === EE || EE.close(), QE = null, UE.j.removeItem(CE), UE.f.removeItem(cE)
```

#### 1438. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24509-L24510` → after: `L24548-L24549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24548-L24549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24548-L24549) · [Before (L24509-L24510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24509-L24510)

```diff
-                 release: String(qe.b),
-                 build: (0, se.f)()
+                 release: String(OE.d),
+                 build: (0, qE.d)()
```

#### 1439. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24512` → after: `L24551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24551) · [Before (L24512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24512)

```diff
-             if (te.n.setItem(Qe, Ne)) {
+             if (UE.j.setItem(CE, XE)) {
```

#### 1440. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24515` → after: `L24554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24554) · [Before (L24515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24515)

```diff
-                 ee.hiddenAt = Ne.visible ? null : null !== (Me = ee.hiddenAt) && void 0 !== Me ? Me : Ne.beatAt;
+                 EE.hiddenAt = XE.visible ? null : null !== (uE = EE.hiddenAt) && void 0 !== uE ? uE : XE.beatAt;
```

#### 1441. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24521` → after: `L24560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24560) · [Before (L24521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24521)

```diff
-                 te.k.setItem(Re, qe) || (ee.appCopy = !1, te.k.removeItem(Re))
+                 UE.f.setItem(cE, OE) || (EE.appCopy = !1, UE.f.removeItem(cE))
```

#### 1442. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24571-L24574` → after: `L24610-L24613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24610-L24613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24610-L24613) · [Before (L24571-L24574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24571-L24574)

```diff
-               deviceMemory: null !== (ee = navigator.deviceMemory) && void 0 !== ee ? ee : null,
-               cores: null !== (Pe = navigator.hardwareConcurrency) && void 0 !== Pe ? Pe : null,
-               jsHeapMiB: Ne ? XP(Ne.yV) : null,
-               jsHeapLimitMiB: Ne ? XP(Ne.YV) : null
+               deviceMemory: null !== (EE = navigator.deviceMemory) && void 0 !== EE ? EE : null,
+               cores: null !== (mE = navigator.hardwareConcurrency) && void 0 !== mE ? mE : null,
+               jsHeapMiB: XE ? om(XE.Uy) : null,
+               jsHeapLimitMiB: XE ? om(XE.Iy) : null
```

#### 1443. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24595` → after: `L24634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24634) · [Before (L24595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24595)

```diff
-         }, , , , , , , , (ee, Pe, Ne) => {
+         }, , (EE, mE, XE) => {
```

#### 1444. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24607-L24609` → after: `L24646-L24649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24646-L24649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24646-L24649) · [Before (L24607-L24609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24607-L24609)

```diff
-           var Me = Ne(1133),
-             qe = Ne(1238),
-             ye = Ne(37);
+           var uE = XE(1163),
+             OE = XE(1250),
+             pE = XE(51),
+             lE = XE(1255);
```

#### 1445. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24630-L24631` → after: `L24670-L24671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24670-L24671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24670-L24671) · [Before (L24630-L24631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24630-L24631)

```diff
-             let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ye.n;
-             const Pe = (0, qe.b)(ee, se),
+             let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pE.j;
+             const mE = (0, OE.c)(EE, CE),
```

#### 1446. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24633-L24634` → after: `L24673-L24674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24673-L24674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24673-L24674) · [Before (L24633-L24634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24633-L24634)

```diff
-               Ye = Ne ? Pe : (0, Me.d)();
-             (0, qe.k)(ee, se, Ye);
+               lE = XE ? mE : (0, uE.f)();
+             (0, OE.g)(EE, CE, lE);
```

#### 1447. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24646-L24648` → after: `L24686-L24688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24686-L24688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24686-L24688) · [Before (L24646-L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24646-L24648)

```diff
-             let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ye.n;
-             const Pe = (0, qe.b)(ee, se);
-             return null !== Pe && (0, qe.d)(ee, se) ? Pe : null
+             let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pE.j;
+             const mE = (0, OE.c)(EE, CE);
+             return null !== mE && (0, OE.d)(EE, CE) ? mE : null
```

#### 1448. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24652-L24653` → after: `L24692-L24693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24692-L24693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24692-L24693) · [Before (L24652-L24653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24652-L24653)

```diff
-             let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ye.n;
-             de(), (0, qe.g)(Pe, se);
+             let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pE.j;
+             TE(), (0, OE.f)(mE, CE);
```

#### 1449. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24655` → after: `L24695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24695) · [Before (L24655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24655)

```diff
-               ee() ? (0, qe.d)(Pe, se) ? (0, qe.g)(Pe, se) : he(Pe) : Qe === Ne && de()
+               EE() ? (0, OE.d)(mE, CE) ? (0, OE.f)(mE, CE) : AE(mE) : IE === XE && TE()
```

#### 1450. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24687-L24691` → after: `L24727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24727) · [Before (L24687-L24691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24687-L24691)

```diff
-             for (const Me of ["pointermove", "touchmove"]) window.addEventListener(Me, ee, {
-               capture: !0,
-               passive: !0
-             });
-             document.addEventListener("visibilitychange", (() => {
+             (0, lE.b)("pointermove", EE), (0, lE.b)("touchmove", EE), document.addEventListener("visibilitychange", (() => {
```

#### 1451. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24697` → after: `L24733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24733) · [Before (L24697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24697)

```diff
-         }, , , (ee, Pe, Ne) => {
+         }, , , , (EE, mE, XE) => {
```

#### 1452. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24699` → after: `L24735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24735) · [Before (L24699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24699)

```diff
-             b: () => qe,
+             c: () => OE,
```

#### 1453. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24701-L24702` → after: `L24737-L24738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24737-L24738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24737-L24738) · [Before (L24701-L24702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24701-L24702)

```diff
-             g: () => Ye,
-             k: () => te
+             f: () => lE,
+             g: () => UE
```

#### 1454. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24704` → after: `L24740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24740) · [Before (L24704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24704)

```diff
-           var Me = Ne(459);
+           var uE = XE(460);
```

#### 1455. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24708` → after: `L24744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24744) · [Before (L24708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24708)

```diff
-             return "string" === typeof Ne && (0, Me.yc)(Ne) ? Ne : null
+             return "string" === typeof XE && (0, uE.mc)(XE) ? XE : null
```

#### 1456. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24723` → after: `L24759-L24804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24759-L24804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24759-L24804) · [Before (L24723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24723)

```diff
-         }, , , , , , (ee, Pe, Ne) => {
+         }, , , , , (EE, mE, XE) => {
+           XE.d(mE, {
+             b: () => UE
+           });
+           const uE = {
+               capture: !0,
+               passive: !0
+             },
+             OE = new Map;
+ 
+           function pE(EE) {
+             "function" === typeof reportError ? reportError(EE) : setTimeout((() => {
+               throw EE
+             }))
+           }
+ 
+ ... (30 more added lines; see GitHub link above)
```

#### 1457. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24726` → after: `L24807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24807) · [Before (L24726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24726)

```diff
-             return null !== (ee = "wnn0nb") ? ee : ""
+             return null !== (EE = "6mv4m") ? EE : ""
```

#### 1458. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24737` → after: `L24818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24818) · [Before (L24737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24737)

```diff
-             f: () => Me
+             d: () => uE
```

#### 1459. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24739` → after: `L24820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24820) · [Before (L24739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24739)

```diff
-         }, , , (ee, Pe, Ne) => {
+         }, , (EE, mE, XE) => {
```

#### 1460. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24741` → after: `L24822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24822) · [Before (L24741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24741)

```diff
-             c: () => Se,
+             A: () => NE,
```

#### 1461. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24744-L24746` → after: `L24826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24826) · [Before (L24744-L24746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24744-L24746)

```diff
-             j: () => oe,
-             k: () => Ee,
-             n: () => Ae,
+             l: () => WE,
```

#### 1462. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24748-L24749` → after: `L24828-L24830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24828-L24830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24828-L24830) · [Before (L24748-L24749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24748-L24749)

```diff
-             t: () => Ue,
-             u: () => Ge
+             r: () => sE,
+             v: () => RE,
+             w: () => BE
```

#### 1463. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24751-L24766` → after: `L24832-L24845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24832-L24845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24832-L24845) · [Before (L24751-L24766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24751-L24766)

```diff
-           var Me = Ne(1363),
-             qe = Ne(124),
-             ye = Ne(1304),
-             Ye = Ne(1310),
-             te = Ne(1315),
-             le = Ne(1327),
-             se = Ne(1329),
-             Qe = Ne(1332),
-             xe = Ne(1354),
-             Re = Ne(846),
-             Le = Ne(127),
-             me = Ne(755),
-             he = Ne(449),
-             ue = Ne(767),
-             He = Ne(1249),
-             Xe = Ne(1261),
+           var uE = XE(1381),
+             OE = XE(148),
+             pE = XE(1312),
+             lE = XE(1320),
+             UE = XE(1325),
+             DE = XE(1342),
+             qE = XE(1351),
+             CE = XE(1353),
+             IE = XE(1377),
+             cE = XE(848),
+             LE = XE(157),
+             ME = XE(756),
+             eE = XE(452),
+             AE = XE(769),
```

#### 1464. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24768-L24769` → after: `L24847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24847) · [Before (L24768-L24769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24768-L24769)

```diff
-             Ve = Ne(1289),
-             Fe = Ne(1296);
+             oE = XE(1295);
```

#### 1465. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24794` → after: `L24872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24872) · [Before (L24794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24794)

```diff
-             (0, Le.j)() || (0, Re.isDiscordClient)() && ((0, Le.f)() ? (console.log("Discord: in discord preprod, loading preprod"), ee = "preprod") : (console.log("Discord: in discord prod, loading bloxd.io"), ee = "bloxd.io"));
+             (0, LE.l)() || (0, cE.isDiscordClient)() && ((0, LE.d)() ? (console.log("Discord: in discord preprod, loading preprod"), EE = "preprod") : (console.log("Discord: in discord prod, loading bloxd.io"), EE = "bloxd.io"));
```

#### 1466. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24796-L24800` → after: `L24874-L24878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24874-L24878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24874-L24878) · [Before (L24796-L24800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24796-L24800)

```diff
-               crazyGamesNinetyNineNightsBundle: ye.e,
-               coolmathgames: Ye.e,
-               preprod: te.e,
-               staging: le.d,
-               "bloxd.io": se.b
+               crazyGamesNinetyNineNightsBundle: pE.d,
+               coolmathgames: lE.c,
+               preprod: UE.d,
+               staging: DE.c,
+               "bloxd.io": qE.e
```

#### 1467. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24806-L24807` → after: `L24884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24884) · [Before (L24806-L24807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24806-L24807)

```diff
-               } if (console.log(`Aggregator is ${ee}`), "bloxd.io" === ee && de.e) return (0, Fe.g)(se.b, (0, Ve.e)(), Se);
-             if ("bloxd.io" === ee && Xe.l) return ve = !0,
+               } if (console.log(`Aggregator is ${EE}`), "bloxd.io" === EE && oE.k) return SE = !0,
```

#### 1468. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24814` → after: `L24891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24891) · [Before (L24814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24814)

```diff
-                   ye = ee => !Me.has(ee) && !(0, me.B)(qe.d[ee]) && (Me.add(ee), !0),
+                   pE = EE => !uE.has(EE) && !(0, ME.H)(OE.c[EE]) && (uE.add(EE), !0),
```

#### 1469. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24832-L24833` → after: `L24909-L24910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24909-L24910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24909-L24910) · [Before (L24832-L24833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24832-L24833)

```diff
-               }(se.b);
-             if ("bloxd.io" === ee && He.c) {
+               }(qE.e);
+             if ("bloxd.io" === EE && PE.e) {
```

#### 1470. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24842` → after: `L24919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R24919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L24919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/main.js#L24919) · [Before (L24842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/main.js#L24842)

```diff
-                   return 0 !== Pe ? qe : 0 === Ne ? [...qe, Ze] : [...qe, ...null !== (Me = je[Ne]) && void 0 !== Me ? Me : []]
+                   return 0 !== mE ? OE : 0 === XE ? [...OE, TE] : [...OE, ...null !== (uE = yE[XE]) && void 0 !== uE ? uE : []]
```
